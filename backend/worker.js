const corsHeaders = (origin, allowedOrigin) => ({
  "Access-Control-Allow-Origin": origin === allowedOrigin ? origin : "null",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Study-Access",
  "Access-Control-Max-Age": "86400",
  "Vary": "Origin"
});

function json(data, status, headers) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", ...headers } });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowedOrigin = env.ALLOWED_ORIGIN || "https://czh15105902521-a11y.github.io";
    const cors = corsHeaders(origin, allowedOrigin);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    const url = new URL(request.url);
    if (url.pathname === "/health" && request.method === "GET") return json({ ok: true, service: "study-space-api" }, 200, cors);
    if (url.pathname !== "/chat" || request.method !== "POST") return json({ error: "Not found" }, 404, cors);
    if (origin !== allowedOrigin) return json({ error: "Origin not allowed" }, 403, cors);
    if (!env.DEEPSEEK_API_KEY || !env.STUDY_ACCESS_CODE) return json({ error: "服务端尚未配置密钥或访问口令。" }, 503, cors);
    if (request.headers.get("X-Study-Access") !== env.STUDY_ACCESS_CODE) return json({ error: "访问口令不正确。" }, 401, cors);
    let raw;
    try { raw = await request.text(); } catch { return json({ error: "无法读取请求内容。" }, 400, cors); }
    if (raw.length > 50000) return json({ error: "请求内容过长，请缩短对话后重试。" }, 413, cors);
    let body;
    try { body = JSON.parse(raw); } catch { return json({ error: "请求格式无效。" }, 400, cors); }
    if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 13) return json({ error: "对话消息数量无效。" }, 400, cors);
    let messages;
    try {
      messages = body.messages.map(m => {
        if (!m || !["system", "user", "assistant"].includes(m.role) || typeof m.content !== "string") throw new Error("invalid_message");
        return { role: m.role, content: m.content.slice(0, 12000) };
      });
    } catch { return json({ error: "对话消息格式无效。" }, 400, cors); }
    try {
      const upstream = await fetch("https://api.deepseek.com/chat/completions", {
        signal: AbortSignal.timeout(30000),
        method: "POST",
        headers: { "Authorization": "Bearer " + env.DEEPSEEK_API_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ model: "deepseek-flash", messages, stream: false, max_tokens: 1200, thinking: { type: "disabled" }, safety_check: { level: "high" } })
      });
      const data = await upstream.json().catch(() => ({}));
      if (!upstream.ok) return json({ error: data.error?.message || "DeepSeek API 请求失败。" }, upstream.status === 429 ? 429 : 502, cors);
      const reply = data.choices?.[0]?.message?.content;
      if (typeof reply !== "string" || !reply.trim()) return json({ error: "模型没有返回文本内容。" }, 502, cors);
      return json({ reply }, 200, cors);
    } catch (error) {
      return json({ error: "连接 DeepSeek 服务失败，请稍后重试。" }, 502, cors);
    }
  }
};
