# Study Space · 个人学习工作台

一个部署在 GitHub Pages 的个人学习空间，提供课程规划、知识库、白板课堂、闪卡、测验、学习计划和学习记录。

## 在线入口

https://czh15105902521-a11y.github.io/study-space/

## 功能

- **学习总览**：课程进度、待办任务、学习动态。
- **课程规划**：输入主题与目标，生成模块化学习蓝图；可自定义课程。
- **白板课堂**：课程目录、分节讲解、核心概念、课后练习与完成记录。
- **资料与知识库**：创建笔记，登记学习文件，读取 TXT / Markdown / CSV 文本。
- **AI 学习助教**：通过安全后端代理连接 DeepSeek；部署 Worker 并配置密钥后启用。
- **闪卡复习**：翻面、熟练度评价、进度记录。
- **练习与考试**：选择题测验、答案反馈、解析和成绩回顾。
- **学习计划**：添加、完成、删除任务并记录预计时长。
- **数据管理**：JSON 导出、导入和本地重置。

## 技术结构

这是一个独立仓库中的无构建步骤静态 Web 应用：

- `index.html`：应用入口
- `styles.css`：响应式 UI
- `app.js`：页面状态、交互与本地数据
- 浏览器 `localStorage`：保存课程、资料索引、闪卡、测验、任务和偏好

不需要 npm install。打开 `index.html` 即可本地预览，也可由 GitHub Pages 部署。

## 隐私与当前版本边界

- 学习数据保存在当前浏览器的 localStorage，不会自动同步到其他设备。
- 导入的文件不会上传到服务器。TXT / Markdown / CSV 会尝试读取文本；PDF、Office 文件目前仅登记文件索引，尚未解析正文。
- AI 助教通过 Cloudflare Worker 代理 DeepSeek；API 密钥只保存在 Worker 加密 Secret 中，不写入公开前端。
- 课程蓝图基于内置模板生成，并非远程 AI 自动生成。
- 邮件/日历提醒、LMS 集成、跨设备云同步、账号体系和真正的 RAG 文档问答尚未接入。

## DeepSeek AI 后端

后端部署与密钥配置请查看 `backend/README.md`。当前需要自行创建 Cloudflare Worker，并在 `config.js` 中填写 Worker URL；在完成这两步之前，线上 AI 对话尚不可用。

## 发布

GitHub Actions 会在推送到 `main` 分支时自动部署仓库根目录到 GitHub Pages；访问地址为：

`https://czh15105902521-a11y.github.io/study-space/`

## 使用建议

1. 先创建一门课程，写清楚学习目标。
2. 进入白板课堂，完成一节后点击“完成本节”。
3. 把关键概念整理成闪卡，间隔复习。
4. 将文献摘录、课堂笔记放入知识库。
5. 每周用测验检查理解，并将薄弱点写入下一周计划。
6. 定期导出 JSON 作为备份。

---

Built for personal learning. Keep curiosity in motion.


## 产品目标与升级路线

Study Space 的最终目标是成为完整的 AI 学习工作台，覆盖课程生成、资料理解、白板教学、学习材料生成、评估、长期记忆和主动规划。详细阶段、验收标准与当前真实状态见 [docs/PRODUCT_ROADMAP.md](./docs/PRODUCT_ROADMAP.md)。

注意：路线图中的目标能力不代表已经上线；当前功能边界以本 README 的“隐私与当前版本边界”为准。
