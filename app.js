(() => {
  "use strict";
  const KEY = "study-space-v1";
  const seed = {
    profile: { name: "My Study Space", focus: "历史学与 AI 工具", dailyMinutes: 45, style: "结构化讲解 + 案例 + 练习" },
    courses: [
      {
        id: "history-method", title: "历史学研究方法", category: "专业基础", level: "入门 → 进阶",
        description: "从史料辨析、史学理论到研究设计，建立完整的历史研究方法框架。",
        goal: "能够独立判断史料价值，提出可研究的问题，并完成一份规范的研究设计。",
        progress: 35, created: "2026-12-10", color: "blue",
        modules: [
          { title: "第一单元 · 历史认识与史料", lessons: [
            { title: "历史学研究的对象与问题意识", minutes: 18, summary: "认识历史学的研究对象，区分历史事实、历史解释与历史叙事。", concepts: ["历史事实", "历史解释", "问题意识"], content: "历史学并不是对过去发生之事的简单罗列，而是基于证据，对过去的人类活动进行有问题意识的解释。研究从问题开始：一个好的问题通常具有明确的时空范围、可获得的史料基础和可以展开讨论的解释空间。", exercise: "试着把“研究唐代社会”改写为一个时间、对象和问题都更明确的研究问题。" },
            { title: "史料的类型、层次与价值", minutes: 22, summary: "理解文献史料、实物史料、口述史料及其互证关系。", concepts: ["一手史料", "二手研究", "史料互证"], content: "史料是历史认识的基础。按载体可分为文字、实物、图像、口述等类型；按与研究对象的关系，可区分同时代记录与后世追述。史料价值不是固定属性，而取决于研究问题、形成情境、保存过程和可验证程度。", exercise: "选择一个历史事件，列出两种不同类型的史料，并说明它们各自可能存在的偏向。" },
            { title: "史料批判：外部与内部考证", minutes: 25, summary: "从作者、年代、版本、语境和叙述立场检验史料可信度。", concepts: ["外部批判", "内部批判", "文本语境"], content: "外部批判关注史料本身：作者、年代、版本、真伪、传抄与保存。内部批判关注史料内容：作者是否亲历、叙述是否符合时代语境、动机如何影响表达、不同材料能否互相印证。批判史料不是简单否定，而是限定它能够支持什么结论。", exercise: "找一段史料，分别写出三个外部批判问题和三个内部批判问题。" }
          ]},
          { title: "第二单元 · 史学理论与研究设计", lessons: [
            { title: " historiography：史学史与史学范式", minutes: 20, summary: "理解不同史学范式如何塑造研究对象与解释路径。", concepts: ["史学史", "范式", "解释框架"], content: "史学范式会影响研究者选择什么作为重要问题、采用哪些材料、如何解释变化。政治史、社会史、经济史、文化史等路径并非互相排斥，而是提供不同的观察尺度。", exercise: "用政治史与社会史两种路径，分别分析同一历史现象。" },
            { title: "研究问题、文献综述与方法", minutes: 24, summary: "把兴趣转化为可执行的研究计划。", concepts: ["研究问题", "文献综述", "方法论"], content: "研究设计通常包括问题提出、学术史梳理、材料来源、研究方法、章节结构与预期贡献。文献综述不是文献摘要的堆积，而是梳理已有研究的议题、证据、分歧和空白。", exercise: "为一个感兴趣的主题写出研究问题、三组关键词和初步材料清单。" }
          ]}
        ]
      },
      {
        id: "ai-literacy", title: "生成式 AI 与知识工作", category: "工具与方法", level: "入门",
        description: "理解大语言模型的工作方式，并把 AI 安全、有效地应用于阅读、研究与内容生产。",
        goal: "形成可靠的人机协作工作流，能验证输出、管理资料并清楚标注 AI 的作用。",
        progress: 20, created: "2026-12-12", color: "green",
        modules: [
          { title: "第一单元 · 基础认知", lessons: [
            { title: "大语言模型如何生成回答", minutes: 16, summary: "理解 token、上下文窗口、预测生成与模型局限。", concepts: ["Token", "上下文窗口", "概率生成"], content: "大语言模型将文本拆分为 token，并在上下文条件下预测下一个 token。它生成的是符合训练分布与当前上下文的内容，不等于直接检索真相。因此，流畅度不能作为正确性的证据。", exercise: "列举一个适合让模型协助的任务，以及一个必须由你独立核验的环节。" },
            { title: "提示词设计与任务拆解", minutes: 20, summary: "通过角色、目标、上下文、约束和验收标准提高输出质量。", concepts: ["任务拆解", "上下文", "验收标准"], content: "有效提示词的重点不是神奇话术，而是减少任务歧义。清楚说明目标、受众、已有材料、输出形式、禁止事项和判断质量的标准；复杂任务先拆步骤，再逐步检查中间产物。", exercise: "将一个宽泛请求改写成包含目标、背景、约束、格式与验收标准的任务说明。" }
          ]}
        ]
      }
    ],
    materials: [
      { id: "m1", name: "史料批判与历史认识 · 课堂笔记", type: "笔记", course: "history-method", date: "2026-12-10", content: "史料批判关注材料形成、保存、作者立场与叙述语境。外部批判核验年代、作者、版本与真伪；内部批判分析内容可信度、动机和时代语境。"},
      { id: "m2", name: "研究问题拆解清单", type: "模板", course: "history-method", date: "2026-12-11", content: "研究问题检查：时空范围是否明确？研究对象是否具体？是否有可获得的一手与二手材料？核心概念是否可以界定？是否存在值得讨论的解释空间？"},
      { id: "m3", name: "AI 协作的事实核验流程", type: "笔记", course: "ai-literacy", date: "2026-12-12", content: "把 AI 输出拆分为事实、推断和建议。事实要回到原始来源核验；推断要检查前提；建议要结合目标和约束判断。记录来源、日期和不确定性。"}
    ],
    flashcards: [
      { id: "f1", q: "什么是史料批判？", a: "研究者对史料的形成、来源、真伪、内容、语境与价值进行系统检验，以限定材料能够支持的历史认识。", course: "history-method", level: 0 },
      { id: "f2", q: "外部批判与内部批判有什么区别？", a: "外部批判核验史料本身的来源、年代、作者、版本与真伪；内部批判分析内容的可信度、作者立场、叙述动机与时代语境。", course: "history-method", level: 0 },
      { id: "f3", q: "为什么一手史料不等于绝对真实？", a: "一手史料虽与事件或时代直接相关，但仍受作者位置、记录目的、信息渠道、文本传承和保存条件影响，必须结合问题进行批判性使用。", course: "history-method", level: 0 },
      { id: "f4", q: "大语言模型通常如何生成文本？", a: "将输入拆成 token，在上下文条件下预测后续 token 并逐步生成。语言流畅不代表内容真实，关键事实仍需核验。", course: "ai-literacy", level: 0 },
      { id: "f5", q: "一个高质量任务提示需要交代什么？", a: "目标、背景材料、目标受众、约束条件、输出格式和验收标准；复杂任务还要拆分步骤并检查中间结果。", course: "ai-literacy", level: 0 }
    ],
    quizzes: [
      { id: "q1", title: "史料批判基础测验", course: "history-method", questions: [
        { q: "考察史料作者、年代、版本和真伪，属于哪一种批判？", options: ["内部批判", "外部批判", "比较研究", "计量分析"], answer: 1, explain: "外部批判首先确定材料是什么、从何而来以及是否可靠地保存和传递。"},
        { q: "关于一手史料，下列说法正确的是？", options: ["一手史料不可能有偏见", "一手史料无需考证", "一手史料也需要结合形成语境进行批判", "只有文字材料是一手史料"], answer: 2, explain: "一手史料并不等于绝对真实，其价值取决于研究问题和形成情境。"},
        { q: "内部批判最关注的是？", options: ["纸张尺寸", "作者立场与内容可信度", "文件存储格式", "图书馆分类号"], answer: 1, explain: "内部批判主要检验内容、叙述、动机和语境。"},
        { q: "史料互证的主要作用是？", options: ["用一份材料替代所有材料", "寻找不同材料之间的支持、矛盾与补充", "只选取支持自己观点的材料", "避免提出研究问题"], answer: 1, explain: "互证能够增强解释的可靠性，也能暴露材料之间的差异。"},
        { q: "研究问题从兴趣走向可研究，最重要的是？", options: ["尽量覆盖所有时代", "不限定研究对象", "明确范围并确认材料可得", "先写结论再找证据"], answer: 2, explain: "问题需要边界、可获得的材料与可以展开讨论的空间。"}
      ]}
    ],
    tasks: [
      { id: "t1", title: "整理本周历史学课程笔记", date: "2026-12-18", minutes: 30, done: false, course: "history-method" },
      { id: "t2", title: "完成史料批判基础测验", date: "2026-12-18", minutes: 20, done: false, course: "history-method" },
      { id: "t3", title: "复习 AI 协作核验流程", date: "2026-12-19", minutes: 15, done: false, course: "ai-literacy" },
      { id: "t4", title: "为研究主题整理关键词", date: "2026-12-20", minutes: 25, done: true, course: "history-method" }
    ],
    activity: [],
    prefs: { reminder: false, weeklyGoal: 5, theme: "light" }
  };

  let state = load();
  let currentView = "home";
  let currentCourse = state.courses[0]?.id || null;
  let currentLesson = { courseId: currentCourse, module: 0, lesson: 0 };
  let flashIndex = 0, flashRevealed = false, quizState = null;
  let toastTimer;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const esc = (v = "") => String(v).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  const today = () => new Date().toISOString().slice(0,10);
  const uid = () => "id-" + Math.random().toString(36).slice(2,10);
  function load() {
    try {
      const stored = localStorage.getItem(KEY);
      if (!stored) return structuredClone(seed);
      const parsed = JSON.parse(stored);
      return { ...structuredClone(seed), ...parsed, profile: { ...seed.profile, ...(parsed.profile || {}) }, prefs: { ...seed.prefs, ...(parsed.prefs || {}) } };
    } catch (e) { console.warn("Study Space storage fallback", e); return structuredClone(seed); }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); $("#memorySummary").textContent = state.profile.focus + " · 已记录 " + state.courses.length + " 门课程与 " + state.materials.length + " 份资料。"; }
    catch (e) { toast("本地存储空间不足，请导出数据备份。"); }
  }
  function toast(message) {
    const node = $("#toast"); node.textContent = message; node.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => node.classList.remove("show"), 2300);
  }
  function courseBy(id) { return state.courses.find(c => c.id === id); }
  function lessonCount(course) { return course.modules.reduce((n,m) => n + m.lessons.length,0); }
  function completedCount(course) { return course.modules.reduce((n,m) => n + m.lessons.filter(l => l.done).length,0); }
  function allLessons() { return state.courses.flatMap(c => c.modules.flatMap((m,mi) => m.lessons.map((l,li) => ({ ...l, courseId:c.id, courseTitle:c.title, moduleIndex:mi, lessonIndex:li })))); }
  function addActivity(title, detail) { state.activity.unshift({ id:uid(), title, detail, date:new Date().toLocaleString("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}) }); state.activity = state.activity.slice(0,12); save(); }
  const navNames = { home:"学习总览", courses:"我的课程", materials:"资料与知识库", whiteboard:"白板课堂", assistant:"学习助教", flashcards:"闪卡复习", quizzes:"练习与考试", planner:"学习计划", settings:"学习偏好" };
  function go(view) {
    currentView = view;
    $$(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === view));
    $("#crumb").textContent = navNames[view] || "学习空间";
    render();
    window.scrollTo({top:0,behavior:"smooth"});
  }
  function pageHead(kicker,title,sub,action="") {
    return '<div class="page-head"><div><div class="kicker">'+esc(kicker)+'</div><h1>'+esc(title)+'</h1><p class="subtitle">'+esc(sub)+'</p></div>'+action+'</div>';
  }
  function courseCard(c) {
    const total = lessonCount(c), done = completedCount(c), pct = total ? Math.round(done/total*100) : c.progress || 0;
    return '<article class="card course-card"><div class="course-top"><div class="course-symbol">'+(c.category==="工具与方法"?"✳":"▤")+'</div><span class="tag">'+esc(c.category)+'</span></div><h3>'+esc(c.title)+'</h3><p>'+esc(c.description)+'</p><div class="progress-line"><span style="width:'+pct+'%"></span></div><div class="course-foot"><span>'+done+'/'+total+' 节已完成</span><button class="btn small soft" data-course-open="'+esc(c.id)+'">继续学习 →</button></div></article>';
  }
  function renderHome() {
    const totalDone = state.courses.reduce((n,c)=>n+completedCount(c),0);
    const mins = state.tasks.filter(t=>t.done).reduce((n,t)=>n+(+t.minutes||0),0);
    const pending = state.tasks.filter(t=>!t.done).length;
    const due = state.tasks.filter(t=>!t.done).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,4);
    const activities = state.activity.slice(0,4);
    return pageHead("YOUR LEARNING DESK","把好奇心，变成持续的能力。","这里是你的个人学习工作台。规划课程、整理资料、练习与复盘，都从这里开始。",'<button class="btn primary" data-modal="course">＋ 创建学习课程</button>')+
      '<section class="hero"><div class="hero-inner"><div class="hero-kicker">A small step, every day</div><h2>今天，想弄懂什么？</h2><p>告诉我你希望掌握的主题，我会帮你把它拆解成学习目标、模块、课时和练习。课程结构会保存在你的学习空间里。</p><form class="composer" id="quickCourse"><input name="topic" placeholder="例如：系统学习中国古代史 / 学习 Python 数据分析…" required><button class="btn primary" type="submit">生成课程蓝图 ↗</button></form></div></section>'+
      '<div class="grid metrics"><div class="card metric"><div class="metric-label">正在学习的课程</div><div class="metric-value">'+state.courses.length+'</div><div class="metric-foot">持续积累，不必求快</div></div><div class="card metric"><div class="metric-label">已完成课时</div><div class="metric-value">'+totalDone+'</div><div class="metric-foot">每节课都是一次进步</div></div><div class="card metric"><div class="metric-label">待完成任务</div><div class="metric-value">'+pending+'</div><div class="metric-foot">从最重要的一件开始</div></div><div class="card metric"><div class="metric-label">累计计划学习</div><div class="metric-value">'+mins+'<span style="font-size:12px"> min</span></div><div class="metric-foot">按已完成任务估算</div></div></div>'+
      '<div class="grid two"><section><div class="section-title"><h2>继续你的课程</h2><button class="btn small ghost" data-go="courses">全部课程 →</button></div><div class="grid">'+state.courses.slice(0,3).map(courseCard).join("")+'</div><div class="section-title"><h2>最近学习动态</h2><span>学习记录</span></div><div class="feed-list">'+(activities.length?activities.map(a=>'<div class="feed-item"><div class="feed-icon">✦</div><div class="feed-body"><div class="feed-title">'+esc(a.title)+'</div><div class="feed-desc">'+esc(a.detail)+'</div><div class="feed-meta">'+esc(a.date)+'</div></div></div>').join(""):'<div class="empty"><div class="empty-icon">✧</div><strong>你的学习记录会出现在这里</strong><p>完成一次课程学习、添加一份资料或复习一组闪卡，开始留下自己的学习轨迹。</p></div>')+'</div></section>'+
      '<aside><div class="section-title"><h2>接下来要做</h2><button class="btn small ghost" data-go="planner">计划 →</button></div><div class="card" style="padding:14px">'+(due.length?due.map(t=>'<label style="display:flex;gap:10px;align-items:flex-start;padding:10px 2px;border-bottom:1px solid #eef1f3"><input type="checkbox" data-task-check="'+esc(t.id)+'" style="margin-top:4px"><span style="flex:1"><span style="display:block;font-size:11px;font-weight:650">'+esc(t.title)+'</span><span class="muted" style="font-size:10px">'+esc(t.date)+' · '+t.minutes+' 分钟</span></span></label>').join(""):'<div class="empty"><strong>今天的安排已清空</strong><p>可以奖励自己一个休息。</p></div>')+'</div><div class="section-title"><h2>快速进入</h2></div><div class="grid"><button class="btn" data-go="materials">▧　整理学习资料</button><button class="btn" data-go="flashcards">▣　开始闪卡复习</button><button class="btn" data-go="assistant">✳　问学习助教</button></div><div class="section-title"><h2>本周小目标</h2></div><div class="card" style="padding:15px"><div style="display:flex;justify-content:space-between;font-size:11px"><strong>完成 '+state.tasks.filter(t=>t.done).length+' 项任务</strong><span class="muted">'+state.prefs.weeklyGoal+' 项目标</span></div><div class="progress-line"><span style="width:'+Math.min(100,state.tasks.filter(t=>t.done).length/state.prefs.weeklyGoal*100)+'%"></span></div><span class="muted" style="font-size:10px">稳定比突击更重要。</span></div></aside></div>';
  }
  function renderCourses() {
    return pageHead("COURSE LIBRARY","我的课程","把一个大主题拆成模块、课时、练习和阶段测验。",'<button class="btn primary" data-modal="course">＋ 创建课程</button>')+
      (state.courses.length?'<div class="grid three">'+state.courses.map(courseCard).join("")+'</div>':'<div class="empty"><div class="empty-icon">▤</div><strong>还没有课程</strong><p>从你的兴趣或学习目标开始，创建第一门课程。</p><button class="btn primary" data-modal="course">创建课程</button></div>')+
      '<div class="section-title"><h2>课程如何运转</h2><span>Suggested learning loop</span></div><div class="grid three"><div class="card metric"><div class="metric-label">01 / 规划</div><div style="font-size:14px;font-weight:700;margin:8px 0">明确学习成果</div><div class="metric-foot">目标 → 模块 → 课时 → 练习</div></div><div class="card metric"><div class="metric-label">02 / 学习</div><div style="font-size:14px;font-weight:700;margin:8px 0">理解与主动回忆</div><div class="metric-foot">白板讲解 → 小练习 → 笔记</div></div><div class="card metric"><div class="metric-label">03 / 巩固</div><div style="font-size:14px;font-weight:700;margin:8px 0">检查与复习</div><div class="metric-foot">闪卡 → 测验 → 复盘计划</div></div></div>';
  }
  function renderMaterials() {
    const docs = state.materials;
    return pageHead("PERSONAL KNOWLEDGE BASE","资料与知识库","集中保存课堂笔记、文献摘录、学习文件与自己的解释。",'<button class="btn primary" data-modal="note">＋ 新建笔记</button>')+
      '<div class="grid two"><section><div class="card" style="padding:17px"><div class="section-title" style="margin:0 0 12px"><h2>导入学习资料</h2><span>本地资料库</span></div><div class="dropzone" id="dropzone"><div style="font-size:23px;margin-bottom:7px">⇧</div><strong>拖放文件到这里，或点击选择</strong><span>支持文档、PDF、图片及文本文件；只在本次浏览器会话中读取；文件本身不会上传服务器或自动保存到云端。</span><input type="file" id="materialPicker" hidden multiple></div><p class="muted" style="font-size:10px;margin:10px 2px 0">当前版本会记录文件名称和类型；文本/Markdown 可读取内容，PDF、Office 文件目前以资料索引方式登记。</p></div><div class="section-title"><h2>你的资料</h2><span>'+docs.length+' 项</span></div><div class="grid">'+(docs.length?docs.map(m=>'<div class="doc-row"><div class="doc-icon">'+(m.type==="文件"?"FILE":m.type==="笔记"?"NOTE":"DOC")+'</div><div class="doc-info"><div class="doc-name">'+esc(m.name)+'</div><div class="doc-meta">'+esc(m.type)+' · '+esc(courseBy(m.course)?.title||"未分类")+' · '+esc(m.date)+'</div></div><button class="btn small" data-material-open="'+esc(m.id)+'">查看</button><button class="btn small ghost danger" data-material-delete="'+esc(m.id)+'">×</button></div>').join(""):'<div class="empty"><strong>知识库还是空的</strong><p>从课程笔记、阅读摘录或一个想法开始。</p></div>')+'</div></section><aside><div class="card" style="padding:17px"><div class="section-title" style="margin:0 0 9px"><h2>知识整理建议</h2></div><div class="feed-list"><div class="feed-item"><div class="feed-icon">01</div><div class="feed-body"><div class="feed-title">记录来源</div><div class="feed-desc">写下作者、书名、页码、链接和阅读日期。</div></div></div><div class="feed-item"><div class="feed-icon">02</div><div class="feed-body"><div class="feed-title">用自己的话解释</div><div class="feed-desc">区分原文摘录、自己的理解和待验证观点。</div></div></div><div class="feed-item"><div class="feed-icon">03</div><div class="feed-body"><div class="feed-title">连接到课程</div><div class="feed-desc">让资料对应学习目标，方便复习时找回。</div></div></div></div></div></aside></div>';
  }
  function renderWhiteboard() {
    const c = courseBy(currentLesson.courseId) || state.courses[0];
    if (!c) return pageHead("LEARNING CANVAS","白板课堂","选择一门课程开始学习。")+'<div class="empty"><strong>还没有课程</strong><p>先创建一门课程，再进入白板课堂。</p><button class="btn primary" data-modal="course">创建课程</button></div>';
    currentLesson.courseId = c.id;
    const modules = c.modules || [];
    let mi = Math.min(currentLesson.module, Math.max(0,modules.length-1));
    let mod = modules[mi] || {lessons:[]};
    let li = Math.min(currentLesson.lesson, Math.max(0,mod.lessons.length-1));
    currentLesson.module=mi; currentLesson.lesson=li;
    const l = mod.lessons[li] || {title:"课程内容",summary:"暂无课程内容",content:"请为课程添加学习内容。",concepts:[],exercise:""};
    const lessonRows = modules.map((m,i)=>'<div class="lesson-unit">'+esc(m.title)+'</div>'+m.lessons.map((x,j)=>'<button class="lesson-row '+(i===mi&&j===li?"active":"")+'" data-lesson="'+i+':'+j+'">'+(x.done?"✓ ":"○ ")+esc(x.title)+'</button>').join("")).join("");
    return pageHead("LEARNING CANVAS","白板课堂","把知识拆成可理解的概念、例子和练习。当前课程："+c.title,'<button class="btn" data-go="courses">返回课程</button>')+
      '<div class="lesson-layout"><aside class="card lesson-list"><h3>课程目录</h3>'+lessonRows+'</aside><section class="card board"><div class="board-label">'+esc(c.title)+'　/　'+esc(mod.title)+'</div><h2>'+esc(l.title)+'</h2><p>'+esc(l.summary)+'</p><h3>核心讲解</h3><p>'+esc(l.content)+'</p><div class="board-callout"><strong>本节需要记住</strong><p>'+(l.concepts||[]).map(esc).join("　·　")+'</p></div><h3>试着想一想</h3><p>'+esc(l.exercise||"用自己的话解释本节的核心观点，并找一个实际例子。")+'</p><div class="lesson-actions"><span class="muted" style="font-size:10px">预计 '+(l.minutes||15)+' 分钟 · '+(l.done?"已完成":"进行中")+'</span><div style="display:flex;gap:7px"><button class="btn small" data-lesson-done="'+(!l.done)+'">'+(l.done?"标记未完成":"✓ 完成本节")+'</button><button class="btn small primary" data-next-lesson>下一节 →</button></div></div></section></div>';
  }
  function renderAssistant() {
    return pageHead("STUDY COMPANION","AI 学习助教","由 DeepSeek 驱动。围绕概念理解、课程学习与研究问题展开对话；发送内容会提交给配置好的 AI 服务。")+
      '<div class="grid two"><section class="card chat-panel"><div class="chat-messages" id="chatMessages"><div class="message agent">你好！我是你的 AI 学习助教。你可以让我解释概念、拆解研究问题、设计练习，或帮助复盘课程。\n\n请提出一个具体问题，我们开始学习。</div></div><form class="chat-compose" id="chatForm"><input name="message" placeholder="输入问题，例如：外部批判和内部批判怎么区分？" required><button class="btn primary" type="submit">发送 ↗</button></form></section><aside><div class="card" style="padding:16px"><h3 style="font-size:12px;margin:0 0 11px">可以这样问</h3>'+["用一个例子解释史料互证。","帮我把研究主题拆成三个可研究的问题。","请给我出三道关于内部批判的练习题。","帮我制定一份 7 天学习计划。"].map(q=>'<button class="btn" style="width:100%;justify-content:flex-start;margin:0 0 7px;text-align:left" data-prompt="'+esc(q)+'">'+esc(q)+'</button>').join("")+'</div><div class="card" style="padding:16px;margin-top:13px"><h3 style="font-size:12px;margin:0 0 7px">AI 服务状态</h3><p class="muted" id="aiStatus" style="font-size:11px;margin:0">'+(window.STUDY_SPACE_CONFIG?.apiUrl?"已配置 API 地址；首次对话时需要访问口令。":"尚未配置后端地址。完成 Cloudflare Worker 部署后即可启用。")+'</p><p class="muted" style="font-size:10px;margin:9px 0 0">为保护隐私，不会自动上传你的全部笔记或文件；仅发送当前对话及有限的课程概况。</p></div></aside></div>';
  }
  function renderFlashcards() {
    const cards = state.flashcards;
    if (!cards.length) return pageHead("ACTIVE RECALL","闪卡复习","先将知识写成问题，再通过主动回忆巩固。",'<button class="btn primary" data-modal="flashcard">＋ 添加闪卡</button>')+'<div class="empty"><strong>还没有闪卡</strong><p>把课程中的关键概念变成问答卡片。</p><button class="btn primary" data-modal="flashcard">添加闪卡</button></div>';
    flashIndex = (flashIndex + cards.length) % cards.length;
    const card = cards[flashIndex];
    return pageHead("ACTIVE RECALL","闪卡复习","先回忆，再翻面核对。完成后给自己一个熟练度评价。",'<button class="btn" data-modal="flashcard">＋ 添加闪卡</button>')+
      '<div style="max-width:760px;margin:20px auto"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><span class="muted" style="font-size:11px">'+(flashIndex+1)+' / '+cards.length+' 张</span><span class="tag">'+esc(courseBy(card.course)?.title||"通用")+'</span></div><div class="progress-line"><span style="width:'+((flashIndex+1)/cards.length*100)+'%"></span></div><div class="card flashcard" id="flashcard" tabindex="0"><div class="fc-label">'+(flashRevealed?"ANSWER":"QUESTION")+'</div><div class="fc-text">'+esc(flashRevealed?card.a:card.q)+'</div><div class="fc-hint">'+(flashRevealed?"记住了吗？选择掌握程度":"点击卡片或按钮，查看答案")+'</div></div><div style="display:flex;justify-content:center;gap:8px;margin:15px 0"><button class="btn" data-flash-prev>← 上一张</button><button class="btn primary" data-flash-flip>'+(flashRevealed?"隐藏答案":"翻开答案")+'</button><button class="btn" data-flash-next>下一张 →</button></div>'+(flashRevealed?'<div style="display:flex;justify-content:center;gap:8px"><button class="btn" data-flash-rate="0">还不熟悉</button><button class="btn soft" data-flash-rate="1">有点印象</button><button class="btn primary" data-flash-rate="2">已经掌握 ✓</button></div>':'')+'<p class="muted" style="text-align:center;font-size:10px;margin-top:17px">快捷策略：尽量在翻开答案前，用自己的话完整说一遍。</p></div>';
  }
  function renderQuizzes() {
    const quizzes = state.quizzes;
    return pageHead("CHECK YOURSELF","练习与考试","用检索练习检验理解，而不是只依赖反复阅读。",'<button class="btn primary" data-modal="quiz">＋ 创建测验</button>')+
      '<div class="grid two"><section><div class="section-title" style="margin-top:0"><h2>可用测验</h2><span>'+quizzes.length+' 套</span></div><div class="grid">'+quizzes.map(q=>'<div class="card" style="padding:16px"><div style="display:flex;justify-content:space-between;gap:8px"><span class="tag">'+esc(courseBy(q.course)?.title||"通用")+'</span><span class="muted" style="font-size:10px">'+q.questions.length+' 道题</span></div><h3 style="font-size:13px;margin:12px 0 4px">'+esc(q.title)+'</h3><p class="muted" style="font-size:10px;margin:0 0 13px">完成后查看答题结果与解析。</p><button class="btn primary small" data-quiz-start="'+esc(q.id)+'">开始测验 →</button></div>').join("")+'</div></section><aside><div class="card" style="padding:17px"><h3 style="font-size:12px;margin:0 0 8px">练习建议</h3><p class="muted" style="font-size:11px">先独立作答，再阅读解析。对于答错的问题，记下错误原因，并把它加入闪卡复习。</p><div class="divider"></div><div class="metric-label">测验中的关键动作</div><p style="font-size:11px">回忆 → 作答 → 反馈 → 解释错误 → 间隔复习</p></div></aside></div>';
  }
  function renderQuizRun() {
    if (!quizState) return renderQuizzes();
    const q = quizState.quiz, i = quizState.index, question = q.questions[i], chosen = quizState.answers[i];
    const finished = i >= q.questions.length;
    if (finished) {
      const score = q.questions.reduce((n,x,j)=>n+(quizState.answers[j]===x.answer?1:0),0);
      return pageHead("QUIZ RESULT","测验完成","这次练习的结果与解析。",'<button class="btn" data-quiz-exit>返回测验列表</button>')+
        '<div class="card" style="max-width:760px;margin:auto;padding:23px"><div class="metric-label">本次得分</div><div class="metric-value">'+score+' / '+q.questions.length+'</div><div class="progress-line"><span style="width:'+score/q.questions.length*100+'%"></span></div><p class="muted" style="font-size:11px">'+(score===q.questions.length?"全部正确，理解得很扎实。":score>=q.questions.length*.6?"不错，建议重点复盘错题。":"这正是发现知识盲点的机会，回到课程再学一遍。")+'</p>'+q.questions.map((x,j)=>'<div class="divider"></div><strong style="font-size:11px">'+(j+1)+'. '+esc(x.q)+'</strong><p class="muted" style="font-size:10px">你的答案：'+esc(x.options[quizState.answers[j]]??"未作答")+' · 正确答案：'+esc(x.options[x.answer])+'</p><div class="quiz-feedback">'+esc(x.explain)+'</div>').join("")+'<div class="modal-actions"><button class="btn primary" data-quiz-retry="'+esc(q.id)+'">重新测验</button></div></div>';
    }
    return pageHead("QUIZ IN PROGRESS",q.title,"第 "+(i+1)+" 题 / 共 "+q.questions.length+" 题")+
      '<div class="card" style="max-width:760px;margin:auto;padding:23px"><div class="progress-line"><span style="width:'+i/q.questions.length*100+'%"></span></div><div class="kicker" style="margin-top:17px">QUESTION '+(i+1)+'</div><h2 style="font-size:18px;line-height:1.55;margin:9px 0 16px">'+esc(question.q)+'</h2>'+question.options.map((o,j)=>'<button class="quiz-option '+(chosen!==undefined&&j===question.answer?"correct":chosen===j&&chosen!==question.answer?"wrong":"")+'" data-quiz-answer="'+j+'" '+(chosen!==undefined?"disabled":"")+'><b>'+String.fromCharCode(65+j)+'.</b><span>'+esc(o)+'</span></button>').join("")+(chosen!==undefined?'<div class="quiz-feedback"><strong>'+(chosen===question.answer?"回答正确。":"再记一下：正确答案是 "+question.options[question.answer]+"。")+'</strong><br>'+esc(question.explain)+'</div><div class="modal-actions"><button class="btn primary" data-quiz-next>'+(i===q.questions.length-1?"查看结果":"下一题 →")+'</button></div>':'<p class="muted" style="font-size:10px;margin-top:13px">选择一个最合适的答案。</p>')+'</div>';
  }
  function renderPlanner() {
    const tasks = [...state.tasks].sort((a,b)=>a.date.localeCompare(b.date));
    const done = tasks.filter(t=>t.done).length;
    return pageHead("STUDY RHYTHM","学习计划","把目标转化成可执行的小任务，完成后记录进度。",'<button class="btn primary" data-modal="task">＋ 添加任务</button>')+
      '<div class="grid metrics"><div class="card metric"><div class="metric-label">总任务</div><div class="metric-value">'+tasks.length+'</div><div class="metric-foot">当前计划中的任务</div></div><div class="card metric"><div class="metric-label">已完成</div><div class="metric-value">'+done+'</div><div class="metric-foot">继续保持节奏</div></div><div class="card metric"><div class="metric-label">待完成</div><div class="metric-value">'+(tasks.length-done)+'</div><div class="metric-foot">拆小一点更容易开始</div></div><div class="card metric"><div class="metric-label">完成比例</div><div class="metric-value">'+(tasks.length?Math.round(done/tasks.length*100):0)+'%</div><div class="metric-foot">不追求完美，追求持续</div></div></div>'+
      '<div class="card" style="padding:17px"><div style="display:flex;justify-content:space-between;align-items:center"><h2 style="font-size:14px;margin:0">任务清单</h2><span class="muted" style="font-size:10px">按日期排序</span></div><div class="divider"></div>'+(tasks.length?'<table class="table"><thead><tr><th>完成</th><th>任务</th><th>日期</th><th>时长</th><th></th></tr></thead><tbody>'+tasks.map(t=>'<tr><td><input type="checkbox" data-task-check="'+esc(t.id)+'" '+(t.done?"checked":"")+'></td><td style="'+(t.done?"text-decoration:line-through;opacity:.6":"")+'">'+esc(t.title)+'<div class="muted" style="font-size:9px">'+esc(courseBy(t.course)?.title||"通用任务")+'</div></td><td>'+esc(t.date)+'</td><td>'+t.minutes+' min</td><td><button class="btn small ghost danger" data-task-delete="'+esc(t.id)+'">删除</button></td></tr>').join("")+'</tbody></table>':'<div class="empty"><strong>暂时没有任务</strong><p>制定一个可以在今天开始的小目标。</p></div>')+'</div>'+
      '<div class="section-title"><h2>建立可持续的节奏</h2></div><div class="grid three"><div class="card metric"><div class="metric-label">学习时段</div><div style="font-size:13px;font-weight:650;margin:7px 0">25–45 分钟</div><div class="metric-foot">短时专注，安排休息。</div></div><div class="card metric"><div class="metric-label">复习间隔</div><div style="font-size:13px;font-weight:650;margin:7px 0">当天 / 3 天 / 7 天</div><div class="metric-foot">按遗忘程度调整。</div></div><div class="card metric"><div class="metric-label">每周回顾</div><div style="font-size:13px;font-weight:650;margin:7px 0">记录一个收获</div><div class="metric-foot">也记录还没弄懂的问题。</div></div></div>';
  }
  function renderSettings() {
    return pageHead("PREFERENCES","学习偏好","让学习计划贴近你的节奏，并管理个人数据。")+
      '<div class="grid two"><section class="card" style="padding:19px"><h2 style="font-size:14px;margin:0 0 15px">你的学习方式</h2><form id="profileForm"><div class="field"><label>空间名称</label><input name="name" value="'+esc(state.profile.name)+'"></div><div class="field"><label>当前关注方向</label><input name="focus" value="'+esc(state.profile.focus)+'"></div><div class="field-row"><div class="field"><label>每日学习目标（分钟）</label><input name="dailyMinutes" type="number" min="5" max="600" value="'+state.profile.dailyMinutes+'"></div><div class="field"><label>每周任务目标</label><input name="weeklyGoal" type="number" min="1" max="50" value="'+state.prefs.weeklyGoal+'"></div></div><div class="field"><label>偏好的学习方式</label><select name="style">'+["结构化讲解 + 案例 + 练习","先看案例，再归纳原理","阅读资料 + 做笔记 + 讨论","问题驱动 + 项目实践"].map(s=>'<option '+(state.profile.style===s?"selected":"")+'>'+esc(s)+'</option>').join("")+'</select></div><button class="btn primary" type="submit">保存偏好</button></form></section><aside><div class="card" style="padding:19px"><h2 style="font-size:14px;margin:0 0 9px">数据与隐私</h2><p class="muted" style="font-size:11px">当前版本使用浏览器 localStorage 保存课程、资料索引、笔记、任务和学习记录。数据不会自动上传 GitHub 或其他云端。</p><div class="divider"></div><button class="btn" style="width:100%;margin-bottom:8px" data-export>⇩ 导出完整学习档案（JSON）</button><button class="btn" style="width:100%;margin-bottom:8px" data-import>⇧ 导入学习档案（JSON）</button><button class="btn danger" style="width:100%" data-reset>重置本地学习数据</button><input type="file" id="importInput" hidden accept="application/json"></div><div class="card" style="padding:19px;margin-top:13px"><h2 style="font-size:14px;margin:0 0 8px">功能边界</h2><p class="muted" style="font-size:10px;margin:0">AI 自动生成、在线检索、跨设备同步、邮件提醒与 LMS 连接尚未接入。当前课程蓝图、助教提示和练习以本地模板及规则实现；不会把本地功能描述为云端 AI 服务。</p></div></aside></div>';
  }
  function render() {
    const app = $("#app");
    app.innerHTML = currentView==="home"?renderHome():
      currentView==="courses"?renderCourses():
      currentView==="materials"?renderMaterials():
      currentView==="whiteboard"?renderWhiteboard():
      currentView==="assistant"?renderAssistant():
      currentView==="flashcards"?renderFlashcards():
      currentView==="quizzes"?(quizState?renderQuizRun():renderQuizzes()):
      currentView==="planner"?renderPlanner():renderSettings();
    bindViewEvents();
  }
  function bindViewEvents() {
    $$("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
    $$("[data-modal]").forEach(b=>b.addEventListener("click",()=>openModal(b.dataset.modal)));
    $$("[data-course-open]").forEach(b=>b.addEventListener("click",()=>{currentCourse=b.dataset.courseOpen;currentLesson={courseId:currentCourse,module:0,lesson:0};go("whiteboard");}));
    $$("[data-lesson]").forEach(b=>b.addEventListener("click",()=>{const [m,l]=b.dataset.lesson.split(":").map(Number);currentLesson.module=m;currentLesson.lesson=l;render();}));
    $$("[data-lesson-done]").forEach(b=>b.addEventListener("click",()=>markLesson(b.dataset.lessonDone==="true")));
    $$("[data-next-lesson]").forEach(b=>b.addEventListener("click",nextLesson));
    $$("[data-task-check]").forEach(b=>b.addEventListener("change",()=>toggleTask(b.dataset.taskCheck,b.checked)));
    $$("[data-task-delete]").forEach(b=>b.addEventListener("click",()=>{state.tasks=state.tasks.filter(t=>t.id!==b.dataset.taskDelete);save();addActivity("删除一项学习任务","更新了学习计划");render();}));
    $$("[data-material-open]").forEach(b=>b.addEventListener("click",()=>showMaterial(b.dataset.materialOpen)));
    $$("[data-material-delete]").forEach(b=>b.addEventListener("click",()=>{state.materials=state.materials.filter(m=>m.id!==b.dataset.materialDelete);save();render();toast("资料索引已删除");}));
    $$("[data-prompt]").forEach(b=>b.addEventListener("click",()=>sendPrompt(b.dataset.prompt)));
    $("#quickCourse")?.addEventListener("submit",e=>{e.preventDefault();createCourse(new FormData(e.currentTarget).get("topic"));});
    $("#chatForm")?.addEventListener("submit",e=>{e.preventDefault();const input=$('input[name="message"]',e.currentTarget);sendPrompt(input.value);input.value="";});
    $("#profileForm")?.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);state.profile.name=f.get("name");state.profile.focus=f.get("focus");state.profile.dailyMinutes=Number(f.get("dailyMinutes"));state.profile.style=f.get("style");state.prefs.weeklyGoal=Number(f.get("weeklyGoal"));save();toast("学习偏好已保存");});
    $("#dropzone")?.addEventListener("click",()=>$("#materialPicker").click());
    $("#dropzone")?.addEventListener("dragover",e=>{e.preventDefault();e.currentTarget.classList.add("drag");});
    $("#dropzone")?.addEventListener("dragleave",e=>e.currentTarget.classList.remove("drag"));
    $("#dropzone")?.addEventListener("drop",e=>{e.preventDefault();e.currentTarget.classList.remove("drag");importFiles(e.dataTransfer.files);});
    $("#materialPicker")?.addEventListener("change",e=>importFiles(e.target.files));
    $("#flashcard")?.addEventListener("click",()=>{flashRevealed=!flashRevealed;render();});
    $$("[data-flash-flip]").forEach(b=>b.addEventListener("click",()=>{flashRevealed=!flashRevealed;render();}));
    $$("[data-flash-prev]").forEach(b=>b.addEventListener("click",()=>{flashIndex=(flashIndex+state.flashcards.length-1)%state.flashcards.length;flashRevealed=false;render();}));
    $$("[data-flash-next]").forEach(b=>b.addEventListener("click",()=>{flashIndex=(flashIndex+1)%state.flashcards.length;flashRevealed=false;render();}));
    $$("[data-flash-rate]").forEach(b=>b.addEventListener("click",()=>{const c=state.flashcards[flashIndex];c.level=Number(b.dataset.flashRate);addActivity("完成一张闪卡复习",c.q);flashIndex=(flashIndex+1)%state.flashcards.length;flashRevealed=false;render();}));
    $$("[data-quiz-start]").forEach(b=>b.addEventListener("click",()=>startQuiz(b.dataset.quizStart)));
    $$("[data-quiz-answer]").forEach(b=>b.addEventListener("click",()=>{if(quizState.answers[quizState.index]!==undefined)return;quizState.answers[quizState.index]=Number(b.dataset.quizAnswer);render();}));
    $$("[data-quiz-next]").forEach(b=>b.addEventListener("click",()=>{quizState.index++;render();if(quizState.index>=quizState.quiz.questions.length)addActivity("完成一次测验",quizState.quiz.title);}));
    $$("[data-quiz-exit]").forEach(b=>b.addEventListener("click",()=>{quizState=null;render();}));
    $$("[data-quiz-retry]").forEach(b=>b.addEventListener("click",()=>startQuiz(b.dataset.quizRetry)));
    $$("[data-export]").forEach(b=>b.addEventListener("click",exportData));
    $$("[data-import]").forEach(b=>b.addEventListener("click",()=>$("#importInput").click()));
    $("#importInput")?.addEventListener("change",importData);
    $$("[data-reset]").forEach(b=>b.addEventListener("click",resetData));
  }
  function createCourse(topic,goal="",level="入门",minutes=45) {
    const name=String(topic||"").trim(); if(!name) return;
    const course={id:uid(),title:name,category:"自主学习",level,description:"围绕「"+name+"」建立的个人学习路径。",goal:goal||"理解核心概念，能够用自己的语言解释，并完成一个实际练习。",progress:0,created:today(),color:"blue",modules:[
      {title:"第一单元 · 建立基础",lessons:[
        {title:"认识主题与核心问题",minutes:Math.max(10,Math.round(minutes*.35)),summary:"明确主题边界、学习目标和关键问题。",concepts:["研究对象","核心概念","学习目标"],content:"先用自己的话描述「"+name+"」是什么，为什么值得学习，以及它与哪些已有知识相关。将大主题拆分为几个可以回答的具体问题。",exercise:"写下你学习这个主题最想回答的三个问题，并为每个问题寻找一个初步资料来源。"},
        {title:"核心概念与知识框架",minutes:Math.max(10,Math.round(minutes*.4)),summary:"建立概念之间的关系，避免孤立记忆。",concepts:["概念界定","结构关系","关键证据"],content:"学习一个新领域时，不要只记术语。尝试梳理概念的定义、分类、因果关系和适用边界，再将新知识与已知内容连接起来。",exercise:"选择本主题中三个核心概念，分别写出定义、例子，以及它们之间的联系。"},
        {title:"案例分析与主动回忆",minutes:Math.max(10,Math.round(minutes*.25)),summary:"通过例子检验理解，并完成第一次复习。",concepts:["案例","迁移","主动回忆"],content:"理解是否稳固，取决于能否把知识用于新情境。读完材料后先合上资料，用自己的话复述，再用一个新案例验证解释是否成立。",exercise:"为主题寻找一个真实案例，写出分析过程、结论和仍然不确定的地方。"}
      ]},
      {title:"第二单元 · 应用与巩固",lessons:[
        {title:"方法、工具与应用",minutes:25,summary:"选择合适的方法，将知识转化为行动。",concepts:["方法选择","应用步骤","验证"],content:"根据学习目标选择方法与工具。记录每一步的输入、判断依据和结果；不要只保存最终答案，要保留能够复现的过程。",exercise:"设计一个小任务，列出完成任务需要的步骤、资料和验收标准。"},
        {title:"总结、评估与下一步",minutes:20,summary:"回顾学习成果，识别空白并制定下一轮计划。",concepts:["总结","知识空白","迁移"],content:"用一页纸总结主题的核心问题、概念框架、关键证据和应用方式。再列出三个尚未解决的问题，作为下一阶段的学习入口。",exercise:"写一份 200 字学习总结，并提出两个下一阶段值得深入的问题。"}
      ]}
    ]};
    state.courses.unshift(course); currentCourse=course.id; currentLesson={courseId:course.id,module:0,lesson:0}; save(); addActivity("创建了一门新课程",name); go("courses"); toast("课程蓝图已创建，可以进入第一节课。");
  }
  function markLesson(done) {
    const c=courseBy(currentLesson.courseId),l=c?.modules[currentLesson.module]?.lessons[currentLesson.lesson];if(!l)return;
    l.done=done; c.progress=Math.round(completedCount(c)/lessonCount(c)*100);save();
    addActivity(done?"完成一节课程":"更新课程进度",c.title+" · "+l.title);render();toast(done?"已记录本节完成":"已更新学习状态");
  }
  function nextLesson() {
    const c=courseBy(currentLesson.courseId);if(!c)return;
    const m=c.modules, l=m[currentLesson.module]?.lessons||[];
    if(currentLesson.lesson<l.length-1)currentLesson.lesson++;
    else if(currentLesson.module<m.length-1){currentLesson.module++;currentLesson.lesson=0;}
    else {toast("你已到达课程最后一节");return;}
    render();
  }
  function toggleTask(id,done) { const t=state.tasks.find(x=>x.id===id);if(t){t.done=done;save();addActivity(done?"完成一项学习任务":"重新打开一项任务",t.title);render();} }
  function addTask(title,date,minutes,course) {state.tasks.push({id:uid(),title,date,minutes:Number(minutes)||20,done:false,course:course||""});save();addActivity("新增学习任务",title);go("planner");toast("任务已添加");}
  function importFiles(files) {
    Array.from(files||[]).forEach(file=>{
      const item={id:uid(),name:file.name,type:"文件",course:currentCourse||"",date:today(),size:file.size,content:""};
      if(file.type.startsWith("text/")||/\.(txt|md|csv)$/i.test(file.name)){
        const reader=new FileReader();reader.onload=()=>{item.content=String(reader.result||"").slice(0,30000);state.materials.unshift(item);save();render();toast("已导入 "+file.name);};reader.onerror=()=>toast("文件读取失败："+file.name);reader.readAsText(file);
      } else {state.materials.unshift(item);save();render();toast("已登记文件："+file.name);}
    });
  }
  function showMaterial(id) {
    const m=state.materials.find(x=>x.id===id);if(!m)return;
    openModal("material",{material:m});
  }
  function openModal(type,extra={}) {
    const backdrop=$("#modalBackdrop"), modal=$("#modalContent");
    const courseOptions=state.courses.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.title)+'</option>').join("");
    let title="",body="",submit="保存";
    if(type==="course"){
      title="创建一门学习课程";submit="生成课程蓝图";
      body='<form id="modalForm"><div class="field"><label>你想学习什么？</label><input name="title" required maxlength="80" placeholder="例如：中国古代制度史、Python、统计学基础"></div><div class="field"><label>完成后你希望达到什么程度？</label><textarea name="goal" placeholder="例如：能够解释主要制度的形成逻辑，并运用史料进行分析。"></textarea></div><div class="field-row"><div class="field"><label>当前水平</label><select name="level"><option>入门</option><option>已有基础</option><option>进阶</option></select></div><div class="field"><label>每次学习时长（分钟）</label><input name="minutes" type="number" min="15" max="180" value="45"></div></div><p class="muted" style="font-size:10px">将创建包含基础、概念、应用和复习环节的本地课程结构。此首版不会调用外部 AI 生成内容。</p></form>';
    } else if(type==="note"){
      title="新建知识笔记";submit="保存到知识库";
      body='<form id="modalForm"><div class="field"><label>笔记标题</label><input name="title" required placeholder="例如：关于某个概念的思考"></div><div class="field"><label>关联课程</label><select name="course"><option value="">暂不关联</option>'+courseOptions+'</select></div><div class="field"><label>正文内容</label><textarea name="content" required placeholder="记录你的理解、证据、出处，以及仍然不确定的问题…"></textarea></div></form>';
    } else if(type==="flashcard"){
      title="添加一张闪卡";submit="保存闪卡";
      body='<form id="modalForm"><div class="field"><label>问题 / 正面</label><textarea name="q" required placeholder="你想主动回忆什么？"></textarea></div><div class="field"><label>答案 / 背面</label><textarea name="a" required placeholder="简明写下答案与关键解释。"></textarea></div><div class="field"><label>关联课程</label><select name="course"><option value="">通用</option>'+courseOptions+'</select></div></form>';
    } else if(type==="task"){
      title="添加学习任务";submit="加入计划";
      body='<form id="modalForm"><div class="field"><label>任务内容</label><input name="title" required placeholder="例如：读完一篇论文并做摘录"></div><div class="field-row"><div class="field"><label>计划日期</label><input name="date" type="date" value="'+today()+'" required></div><div class="field"><label>预计时长（分钟）</label><input name="minutes" type="number" min="5" max="600" value="25"></div></div><div class="field"><label>关联课程</label><select name="course"><option value="">通用任务</option>'+courseOptions+'</select></div></form>';
    } else if(type==="quiz"){
      title="创建一套测验";submit="创建测验";
      body='<form id="modalForm"><div class="field"><label>测验名称</label><input name="title" required placeholder="例如：本周知识回顾"></div><div class="field"><label>关联课程</label><select name="course">'+courseOptions+'</select></div><div class="field"><label>题目内容（每行一题，作为自测题保存）</label><textarea name="questions" required placeholder="用自己的话解释核心概念。&#10;比较两个理论/方法的异同。"></textarea></div><p class="muted" style="font-size:10px">自定义测验目前保存为开放式复习问题；选择题与自动评分可使用预置测验。</p></form>';
    } else if(type==="material"){
      const m=extra.material;title=m.name;
      body='<div class="field"><label>资料信息</label><p class="muted" style="font-size:11px">'+esc(m.type)+' · '+esc(m.date)+' · '+esc(courseBy(m.course)?.title||"未分类")+'</p></div><div class="field"><label>可读取的文本内容</label><textarea readonly>'+esc(m.content||"该文件目前只保存了资料索引。PDF 和 Office 文件内容解析将在后续版本接入。")+'</textarea></div>';
      submit="关闭";
    }
    modal.innerHTML='<div class="modal-head"><h2>'+title+'</h2><button class="close-btn" data-close>×</button></div>'+body+'<div class="modal-actions"><button class="btn" data-close>取消</button><button class="btn primary" id="modalSubmit">'+submit+'</button></div>';
    backdrop.classList.add("open");backdrop.setAttribute("aria-hidden","false");
    $$("[data-close]",modal).forEach(b=>b.addEventListener("click",closeModal));
    $("#modalSubmit").addEventListener("click",()=>{
      const form=$("#modalForm");
      if(type==="material"){closeModal();return;}
      if(!form.reportValidity())return;
      const d=new FormData(form);
      if(type==="course"){const name=d.get("title").trim();if(!name)return;closeModal();createCourse(name,d.get("goal"),d.get("level"),d.get("minutes"));}
      if(type==="note"){state.materials.unshift({id:uid(),name:d.get("title"),type:"笔记",course:d.get("course"),date:today(),content:d.get("content")});save();addActivity("新增一份知识笔记",d.get("title"));closeModal();go("materials");toast("笔记已保存");}
      if(type==="flashcard"){state.flashcards.push({id:uid(),q:d.get("q"),a:d.get("a"),course:d.get("course"),level:0});save();closeModal();go("flashcards");toast("闪卡已添加");}
      if(type==="task"){closeModal();addTask(d.get("title"),d.get("date"),d.get("minutes"),d.get("course"));}
      if(type==="quiz"){const questions=d.get("questions").split("\n").map(x=>x.trim()).filter(Boolean).map(x=>({q:x,options:["我能清楚解释并举例","我还需要进一步复习"],answer:0,explain:"这是开放式复习题。请先独立写出你的解释，再对照课程和资料检查。"}));state.quizzes.unshift({id:uid(),title:d.get("title"),course:d.get("course"),questions});save();closeModal();go("quizzes");toast("复习题已创建");}
    });
    $("#modalSubmit").focus();
  }
  function closeModal(){const b=$("#modalBackdrop");b.classList.remove("open");b.setAttribute("aria-hidden","true");}
  function startQuiz(id){const quiz=state.quizzes.find(q=>q.id===id);if(!quiz)return;quizState={quiz,index:0,answers:[]};currentView="quizzes";render();}
  async function sendPrompt(text) {
    const q=String(text||"").trim();if(!q)return;
    const box=$("#chatMessages");if(!box)return;
    const user=document.createElement("div");user.className="message user";user.textContent=q;box.appendChild(user);
    const agent=document.createElement("div");agent.className="message agent";agent.textContent="正在思考…";box.appendChild(agent);box.scrollTop=box.scrollHeight;
    const apiUrl=String(window.STUDY_SPACE_CONFIG?.apiUrl||"").trim();
    if(!apiUrl){agent.textContent="AI 后端尚未配置。请先部署 Cloudflare Worker，并在 config.js 中填写 Worker 地址。当前还没有向 DeepSeek 发送请求。";box.scrollTop=box.scrollHeight;return;}
    let accessCode=sessionStorage.getItem("study_space_access_code")||"";
    if(!accessCode){accessCode=window.prompt("请输入 Study Space 访问口令（由站点管理员设置）：")||"";if(!accessCode){agent.textContent="已取消：需要访问口令才能使用 AI 助教。";return;}sessionStorage.setItem("study_space_access_code",accessCode);}
    const transcript=Array.from(box.querySelectorAll(".message")).slice(-13).filter(n=>n!==agent).map(n=>({role:n.classList.contains("user")?"user":"assistant",content:n.textContent})).slice(-12);
    const context="学习者关注方向："+(state.profile.focus||"未设置")+"；当前课程："+state.courses.slice(0,8).map(c=>c.title).join("、");
    try{
      const response=await fetch(apiUrl.replace(/\/$/,"")+"/chat",{method:"POST",headers:{"Content-Type":"application/json","X-Study-Access":accessCode},body:JSON.stringify({messages:[{role:"system",content:"你是 Study Space 的中文 AI 学习助教。回答要准确、结构清晰、循序渐进；优先解释概念、给出例子、提出检查理解的问题。对不确定事实明确说明，不编造文献、页码或来源。"+context},...transcript]})});
      if(response.status===401){sessionStorage.removeItem("study_space_access_code");throw new Error("访问口令不正确或已失效，请重新发送并输入正确口令。");}
      const data=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(data.error||("请求失败（HTTP "+response.status+"）"));
      agent.textContent=data.reply||"模型没有返回可显示的文本，请重试。";
      addActivity("与 AI 学习助教对话",q.slice(0,80));
    }catch(error){agent.textContent="暂时无法获得 AI 回复："+(error.message||"网络错误")+"\n\n请检查后端地址、访问口令和 Worker 配置。";}
    box.scrollTop=box.scrollHeight;
  }
  function exportData() {
    const blob=new Blob([JSON.stringify({...state,exportedAt:new Date().toISOString(),schema:"study-space-v1"},null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="study-space-backup-"+today()+".json";a.click();URL.revokeObjectURL(url);toast("学习档案已导出");
  }
  function importData(e) {
    const file=e.target.files?.[0];if(!file)return;
    const reader=new FileReader();reader.onload=()=>{try{const incoming=JSON.parse(reader.result);if(!incoming||!Array.isArray(incoming.courses)||!Array.isArray(incoming.materials))throw new Error("invalid");if(!confirm("导入将覆盖当前浏览器中的学习数据，建议先导出备份。确定继续吗？"))return;state={...structuredClone(seed),...incoming};save();toast("学习档案已导入");go("home");}catch(err){toast("导入失败：文件格式不正确");}};reader.readAsText(file);
  }
  function resetData(){if(!confirm("确定清除当前浏览器内的课程、笔记、任务和学习记录吗？此操作无法撤销，请先导出备份。"))return;state=structuredClone(seed);save();quizState=null;currentLesson={courseId:state.courses[0]?.id,module:0,lesson:0};toast("已恢复初始学习空间");go("home");}
  $$(".nav-item").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));
  $("#exportBtn").addEventListener("click",exportData);
  $("#modalBackdrop").addEventListener("click",e=>{if(e.target.id==="modalBackdrop")closeModal();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();if(e.key==="Enter"&&e.target.id==="flashcard"){flashRevealed=!flashRevealed;render();}});
  save();render();
})();