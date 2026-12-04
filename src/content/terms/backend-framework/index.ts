import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "backend-framework",
  name: "Backend Framework",
  cn: "后端框架",
  cat: "后端开发",
  tagline: "开发后端时使用的现成项目骨架，帮助组织请求、处理代码和错误",
  desc: "例如，注册请求到来后，框架会把它交给注册功能的代码，并在出错时返回明确结果。框架不是一门新语言，应优先沿用项目已经选择的方案。",
  quote: "写后端有没有现成的架子，别让我从零搭。",
  lessonPractice: {
    title: "项目已经使用 Next.js Route Handler，现在要增加一条注册接口。怎样处理更合适？",
    options: [
      {
        id: "follow-existing-framework",
        label: "沿用现有路由、校验和错误处理方式，把注册业务放进对应处理函数并验证成功与失败请求",
        correct: true,
        feedback:
          "对。框架负责统一入口和公共处理，新增业务应沿用项目已有结构，并用真实请求验证结果。",
      },
      {
        id: "add-second-framework",
        label: "另外安装 Express 专门处理注册接口，让两套框架分别维护自己的路由和错误格式",
        correct: false,
        feedback:
          "同一项目并行维护两套路由和错误处理会增加排错成本，这个需求没有证明需要第二套框架。",
      },
      {
        id: "keep-template-only",
        label: "复制框架示例并返回固定成功结果，等页面完成后再补输入校验和注册业务",
        correct: false,
        feedback: "固定成功结果不能证明注册发生，也会让前端把未完成的业务误认为可用。",
      },
    ],
    en: {
      title:
        "A project already uses Next.js Route Handlers and now needs a sign-up endpoint. What is the better approach?",
      options: [
        {
          id: "follow-existing-framework",
          label:
            "Follow the existing routing, validation, and error patterns, put sign-up logic in the matching handler, and verify success and failure requests",
          correct: true,
          feedback:
            "Correct. The framework supplies consistent entry and shared handling; new business logic should follow that structure and be verified with real requests.",
        },
        {
          id: "add-second-framework",
          label:
            "Install Express just for sign-up so two frameworks can maintain separate routes and error formats",
          correct: false,
          feedback:
            "Maintaining two routing and error systems increases debugging cost, and this request does not justify a second framework.",
        },
        {
          id: "keep-template-only",
          label:
            "Copy a framework example that always returns success, then add validation and sign-up logic after the page is finished",
          correct: false,
          feedback:
            "A fixed success response does not prove an account was created and makes unfinished business logic appear usable.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "先检查项目已经使用的后端框架和目录约定，不要再引入另一套框架。沿用现有写法新增 `POST /api/signup`：接收邮箱和密码，校验输入后调用注册业务，成功返回新账号，失败返回明确原因。完成后分别发送一条有效请求和一条缺少邮箱的请求，确认状态码、响应内容和服务端日志都符合预期，并告诉我改了哪些文件。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Inspect the backend framework and directory conventions already used by this project; do not introduce a second framework. Follow the existing pattern to add `POST /api/signup`: accept email and password, validate the input, call the sign-up logic, return the new account on success, and return a clear reason on failure. Then send one valid request and one request without an email, verify the status codes, response bodies, and server logs, and list the files you changed.",
    },
  },
  references: [
    {
      title: "服务端 Web 框架",
      title_en: "Server-side web frameworks",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Web_frameworks",
    },
  ],
  demo: '<div class="fw-demo">\n    <div class="fw-pipe">\n      <span class="fw-step"><small>入口</small><b>路由</b><em>GET /api/signup</em></span>\n      <i aria-hidden="true">→</i>\n      <span class="fw-step on"><small>框架代办</small><b>公共处理</b><em>日志 · 身份 · 错误</em></span>\n      <i aria-hidden="true">→</i>\n      <span class="fw-step"><small>你写的业务</small><b>处理函数</b><em>创建账号</em></span>\n    </div>\n    <span class="fw-note">框架给骨架；业务规则仍要你写清楚</span>\n  </div>',
  use: [
    {
      t: "优先使用项目已经选好的框架，遵循现有目录和写法",
      m: "fw-use-existing",
    },
    {
      t: "小项目选简单方案；团队大、规则多时再考虑更强约束",
      m: "fw-use-scale",
    },
    {
      t: "先读官方最小示例：一条 GET、一条 POST、一种错误处理",
      m: "fw-use-docs",
    },
    {
      t: "让 AI 说明代码放在哪个文件、由谁调用、如何验证",
      m: "fw-use-ai",
    },
  ],
  dont: [
    {
      t: "把框架名字当能力：换框架不会自动解决业务设计问题",
      m: "fw-dont-name",
      bad: true,
    },
    {
      t: "一个项目同时混用多个后端框架，路由和配置各管一套",
      m: "fw-dont-mix",
      bad: true,
    },
    {
      t: "不看版本就复制旧教程：配置和 API 很可能已经变化",
      m: "fw-dont-version",
      bad: true,
    },
    {
      t: "只会运行模板却不理解请求入口、处理过程和响应出口，排错时会缺少判断依据",
      m: "fw-dont-template",
      bad: true,
    },
  ],
  scenes: ["Next.js Route Handler", "Express 小型 API", "FastAPI 数据接口", "Django 内容管理后台"],
  sceneUI: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Next.js Route Handler</span><b>页面与接口放在同一项目</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-code"><span>app/api/posts/route.ts</span><span>export async function GET() {</span><span>  return Response.json(posts)</span><span>}</span></div></div>\n  <div class="foundation-scene-ui-foot">访问 GET /api/posts</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Express API</span><b>用少量路由构建小服务</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-code"><span>app.get("/api/tasks", listTasks)</span><span>app.post("/api/tasks", createTask)</span><span>app.use(errorHandler)</span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>FastAPI</span><b>Schema 自动生成接口文档</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box blue"><small>POST /items</small><b>创建商品</b></span><span class="foundation-box "><small>Request body</small><b>ItemSchema</b></span><span class="foundation-box green"><small>Response</small><b>201</b></span></div></div>\n  <div class="foundation-scene-ui-foot">Swagger 文档可直接调试</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Django 后台</span><b>成熟内容项目的管理界面</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>文章</small><b>1,284 条</b></span><span class="foundation-box "><small>作者</small><b>42 人</b></span><span class="foundation-box orange"><small>待审核</small><b>18 条</b></span></div></div>\n  <div class="foundation-scene-ui-foot">框架自带模型、权限和管理后台</div>\n</div>',
  ],
  anatomy: {
    demo: '<div class="fw-anat"><span class="ap fw-anat-step" data-ap="route"><small>①</small><b>路由入口</b></span><i>→</i><span class="ap fw-anat-step on" data-ap="middleware"><small>②</small><b>公共处理</b></span><i>→</i><span class="ap fw-anat-step" data-ap="handler"><small>③</small><b>业务处理</b></span></div>',
    parts: [
      {
        key: "route",
        cn: "路由",
        en: "Route",
        desc: "根据 HTTP 方法和路径，把请求交给对应处理函数",
        desc_en: "The HTTP method and path route the request to the matching handler",
      },
      {
        key: "middleware",
        cn: "公共处理",
        en: "Middleware",
        desc: "在业务代码前后统一完成日志、身份、校验或错误转换",
        desc_en:
          "Complete log, identity, verification or error conversion uniformly before and after the business code",
      },
      {
        key: "handler",
        cn: "处理函数",
        en: "Handler",
        desc: "执行这条端点自己的业务规则，并返回明确响应",
        desc_en: "Execute this endpoint's own business rules and return an explicit response",
      },
    ],
    demo_en:
      '<div class="fw-anat"><span class="ap fw-anat-step" data-ap="route"><small>①</small><b>Route entry</b></span><i>→</i><span class="ap fw-anat-step on" data-ap="middleware"><small>②</small><b>Public processing</b></span><i>→</i><span class="ap fw-anat-step" data-ap="handler"><small>③</small><b>Business processing</b></span></div>',
  },
  variants: [
    {
      cn: "全栈框架",
      en: "Full-stack",
      demo: '<span class="fw-variant">Next.js · Nuxt</span>',
      when: "页面和后端放在一个项目里",
      when_en: "Keep frontend and backend in one project.",
    },
    {
      cn: "轻量 API 框架",
      en: "Minimal API",
      demo: '<span class="fw-variant">Express · Fastify · Flask</span>',
      when: "快速搭几条清晰接口",
      when_en: "Build a small set of explicit endpoints.",
    },
    {
      cn: "带结构的框架",
      en: "Structured",
      demo: '<span class="fw-variant">NestJS · Django</span>',
      when: "模块和规则较多的团队项目",
      when_en: "For larger projects with more conventions.",
    },
  ],
  en: {
    tagline: "Use a shared structure for routes, requests, data, and server behavior",
    desc: "A backend framework supplies conventions and tools for routing, input handling, middleware, databases, and responses. It reduces repeated setup, but it does not decide the product's rules for you. Choose one that fits the language, hosting model, and size of the application.",
    use: [
      {
        t: "Create consistent API routes",
        m: "fw-use-existing",
      },
      {
        t: "Share authentication and error handling",
        m: "fw-use-scale",
      },
      {
        t: "Connect data and request logic",
        m: "fw-use-docs",
      },
      {
        t: "Give a team a common project structure",
        m: "fw-use-ai",
      },
    ],
    dont: [
      {
        t: "Adopt a large framework for one tiny function without need",
        m: "fw-dont-name",
        bad: true,
      },
      {
        t: "Mix several frameworks in the same service casually",
        m: "fw-dont-mix",
        bad: true,
      },
      {
        t: "Put business rules inside framework-specific glue everywhere",
        m: "fw-dont-version",
        bad: true,
      },
      {
        t: "Assume framework defaults match every security requirement",
        m: "fw-dont-template",
        bad: true,
      },
    ],
    scenes: ["REST API", "Server-rendered app", "Internal service", "Authentication backend"],
    quote:
      "Is there a ready-made framework for building the backend, so I don't have to start from scratch?",
    demo: '<div class="fw-demo">\n    <div class="fw-pipe">\n      <span class="fw-step"><small>Portal</small><b>Routing</b><em>GET /api/signup</em></span>\n      <i aria-hidden="true">→</i>\n      <span class="fw-step on"><small>Framework Agent</small><b>Public Processing</b><em>Log · Identity · Error</em></span>\n      <i aria-hidden="true">→</i>\n      <span class="fw-step"><small>Business you write</small><b>Processing function</b><em>Create account</em></span>\n    </div>\n    <span class="fw-note">The framework gives you the skeleton; you still need to write the business rules clearly</span>\n  </div>',
    sceneUI: [
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Next.js Route Handler</span><b>Page and interface are placed in the same project</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-code"><span>app/api/posts/route.ts</span><span>export async function GET() {</span><span> return Response.json(posts)</span><span>}</span></div></div>\n  <div class="foundation-scene-ui-foot">Visit GET /api/posts</div>\n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Express API</span><b>Build a small service with a few routes</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-code"><span>app.get("/api/tasks", listTasks)</span><span>app.post("/api/tasks", createTask)</span><span>app.use(errorHandler)</span></div></div>\n  \n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>FastAPI</span><b>Schema automatically generates interface documents</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box blue"><small>POST /items</small><b>Create items</b></span><span class="foundation-box "><small>Request body</small><b>ItemSchema</b></span><span class="foundation-box green"><small>Response</small><b>201</b></span></div></div>\n  <div class="foundation-scene-ui-foot">Swagger documents can be debugged directly</div>\n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Django backend</span><b>Management interface for mature content projects</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Articles</small><b>1,284 items</b></span><span class="foundation-box "><small>Authors</small><b>42 people</b></span><span class="foundation-box orange"><small>To be reviewed</small><b>18 Strip</b></span></div></div>\n  <div class="foundation-scene-ui-foot">The framework comes with models, permissions and management background</div>\n</div>',
    ],
  },
  sceneUI_en: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Next.js Route Handler</span><b>Page and interface are placed in the same project</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-code"><span>app/api/posts/route.ts</span><span>export async function GET() {</span><span> return Response.json(posts)</span><span>}</span></div></div>\n  <div class="foundation-scene-ui-foot">Visit GET /api/posts</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Express API</span><b>Build a small service with a few routes</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-code"><span>app.get("/api/tasks", listTasks)</span><span>app.post("/api/tasks", createTask)</span><span>app.use(errorHandler)</span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>FastAPI</span><b>Schema automatically generates interface documents</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box blue"><small>POST /items</small><b>Create items</b></span><span class="foundation-box "><small>Request body</small><b>ItemSchema</b></span><span class="foundation-box green"><small>Response</small><b>201</b></span></div></div>\n  <div class="foundation-scene-ui-foot">Swagger documents can be debugged directly</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Django backend</span><b>Management interface for mature content projects</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Articles</small><b>1,284 items</b></span><span class="foundation-box "><small>Authors</small><b>42 people</b></span><span class="foundation-box orange"><small>To be reviewed</small><b>18 Strip</b></span></div></div>\n  <div class="foundation-scene-ui-foot">The framework comes with models, permissions and management background</div>\n</div>',
  ],
  prerequisites: ["backend"],
});
