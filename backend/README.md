# Study Space API · Cloudflare Worker

This Worker is a private-key proxy between the public GitHub Pages frontend and DeepSeek. Never put provider keys in `config.js`, HTML, browser storage, or Git.

## 1. Create the Worker

1. Create a Cloudflare account and open **Workers & Pages**.
2. Create a Worker named `study-space-api`.
3. Paste the contents of `worker.js` into the Worker editor and deploy.
4. Open the Worker **Settings → Variables and Secrets** and add these as encrypted secrets:
   - `DEEPSEEK_API_KEY`: your API key from the DeepSeek platform.
   - `STUDY_ACCESS_CODE`: create a long, unique password for your private learning space.
5. Add a plain-text variable `ALLOWED_ORIGIN` with value `https://czh15105902521-a11y.github.io`.
6. Save and deploy again.

## 2. Connect the frontend

Copy the Worker URL (for example `https://study-space-api.<your-subdomain>.workers.dev`) into `apiUrl` in the root `config.js`. Commit the change. GitHub Actions will publish the frontend.

## 3. Test

Open `https://study-space-api.<your-subdomain>.workers.dev/health`. It should return `{"ok":true,"service":"study-space-api"}`.

Then open Study Space → 学习助教. The first message asks for the access code. The code is held in session storage for the current browser tab session.

## Security notes

- The DeepSeek API key and access code belong only in Cloudflare encrypted secrets.
- The browser sends chat text to your Worker; the Worker sends it to DeepSeek.
- The Worker checks the exact GitHub Pages origin, requires a private access code, limits message count, body size, and output tokens.
- CORS is not authentication by itself. The access code is required too.
- Do not share the access code publicly. Rotate it if exposed.
- This first personal-use version does not yet include user accounts, persistent chat history, document RAG, or robust per-user rate limiting. Add Cloudflare Turnstile and rate limiting before opening it to the public.
