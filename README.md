# 善问AI

> 问答写作与开源 Agent Skills 开放平台

善问AI是一个面向问答与写作场景的 AI 平台。网页端提供即开即用的对话问答与写作服务，同时聚合网络上的开源 Agent 与 Skills，标准化接入，支持在第三方客户端中直接调用。

## 核心能力

- 对话问答：打开网页即可使用，支持多轮上下文延续
- 写作辅助：从提纲到成稿，覆盖文章、文案、报告等写作任务
- Agent 聚合：收录并整理开源智能体，统一入口浏览与调用
- Skills 聚合：检索、写作、转换等技能按需组合
- 跨客户端调用：平台能力不锁定在单一界面，其他客户端可直接接入

## 页面结构

| 路径 | 说明 |
| --- | --- |
| `/` | 官网首页 |
| `/chat` | 对话问答 |
| `/agents` | 智能体列表 |
| `/agents/[slug]` | 智能体详情 |
| `/skills` | 技能列表 |
| `/skills/[slug]` | 技能详情 |
| `/submit?type=agents` | 提交智能体 |
| `/submit?type=skills` | 提交技能 |
| `/news` | 行业新闻 |
| `/blog` | 博客列表 |
| `/article/[id]` | 文章详情 |
| `/docs` | 文档与接入说明 |
| `/pricing` | 定价 |
| `/about` | 关于 |
| `/policy` | 协议 |
| `/privacy` | 隐私政策 |
| `/terms` | 服务条款 |
| `/faq` | 常见问题 |
| `/contact` | 联系 |
| `/login` | 登录 |
| `/register` | 注册 |
| `/forgot-password` | 忘记密码 |
| `/reset-password` | 重置密码 |
| `/settings` | 账号设置 |
| `/dashboard` | 控制台 |

## 静态资源


静态资源托管于 `static.shanwenai.com`：

```text
static.shanwenai.com/assets/
├── favicon/
├── logo/
├── fonts/
├── css/
├── js/
├── images/
├── blog/
├── news/
└── uploads/
static.shanwenai.com/restricted/
```

## 技术栈

| 层 | 技术 |
| --- | --- |
| 前端 / SSR | Next.js |
| 后端 API | FastAPI |
| 数据库 | PostgreSQL |
| 缓存 | Redis |
| 对象存储 | 阿里云 OSS |
| CDN | 阿里云 CDN |

## 本地开发

```bash
git clone https://github.com/your-org/shanwenai.git
cd shanwenai

cd frontend
npm install
npm run dev
```

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

## 环境变量

```env
SITE_URL=https://shanwenai.com
STATIC_URL=https://static.shanwenai.com/assets

DATABASE_URL=postgresql://user:password@localhost:5432/shanwenai
REDIS_URL=redis://localhost:6379

OSS_ACCESS_KEY_ID=
OSS_ACCESS_KEY_SECRET=
OSS_BUCKET=
OSS_REGION=

OPENAI_API_KEY=
```

## 部署

1. 前端构建后部署至服务器或静态托管
2. 后端使用 Docker 部署，暴露 API 端口
3. Nginx 反向代理，绑定 `shanwenai.com`
4. 静态资源上传至 OSS，绑定 `static.shanwenai.com` 并配置 CDN
5. 配置 SSL 证书，强制 HTTPS

## SEO

- 首页、列表页、详情页服务端渲染
- `robots.txt` 放行内容页，屏蔽功能页
- `sitemap.xml` 提交至百度搜索资源平台与 Google Search Console
- 结构化数据：`WebSite`、`BreadcrumbList`

## 贡献

欢迎提交智能体与技能：

- 智能体：`https://shanwenai.com/submit?type=agents`
- 技能：`https://shanwenai.com/submit?type=skills`

## 许可

待定