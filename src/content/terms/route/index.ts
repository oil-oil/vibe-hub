import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "route",
  name: "Route & Endpoint",
  cn: "路由与端点",
  cat: "后端开发",
  aliases: ["路由", "Endpoint", "API Endpoint", "接口端点"],
  tagline: "路由决定访问一个网址或执行一种操作时，应交给后端的哪段功能处理。",
  desc: "例如打开文章列表和提交一篇新文章，会交给两段不同功能处理。每个对外入口都要写清需要提供什么、成功后返回什么、失败时怎样说明。",
  quote: "用户访问不同的网址，怎么让不同的代码来接管？",
  lessonPractice: {
    title: "同一个“文章”资源既要读取列表，也要创建新文章。怎样安排端点更清楚？",
    options: [
      {
        id: "method-and-path",
        label: "GET /api/posts 读取，POST /api/posts 创建，并分别约定结果",
        correct: true,
        feedback:
          "方法和路径一起表达要处理的资源与动作，两条端点还能分别说明输入、成功和失败状态。",
      },
      {
        id: "generic-action",
        label: "所有功能都发到 /api/do，再让后端从一句文字里猜动作",
        correct: false,
        feedback: "通用入口隐藏了资源和操作，文档、权限、错误处理和单独测试都会变得更难。",
      },
      {
        id: "get-for-both",
        label: "读取和创建都使用 GET /api/posts，只改变请求体内容",
        correct: false,
        feedback:
          "GET 通常用于读取，而且请求体没有通用语义；创建应按接口约定使用能表达写入的方法。",
      },
    ],
    en: {
      title:
        "The same Posts resource needs to list existing posts and create a new one. How should the endpoints be arranged?",
      options: [
        {
          id: "method-and-path",
          label:
            "Use GET /api/posts to list and POST /api/posts to create, with separate result contracts",
          correct: true,
          feedback:
            "Method and path together express the resource and action, while each endpoint can define its own inputs and outcomes.",
        },
        {
          id: "generic-action",
          label:
            "Send every operation to /api/do and let the backend infer the action from free text",
          correct: false,
          feedback:
            "A generic endpoint hides resources and actions, making documentation, permission checks, errors, and testing harder.",
        },
        {
          id: "get-for-both",
          label:
            "Use GET /api/posts for both listing and creation and only change the request body",
          correct: false,
          feedback:
            "GET normally reads data and has no generally defined request-body semantics. Creation needs a method that expresses a write.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查文章接口：GET /api/posts 负责读取列表，POST /api/posts 负责创建文章。分别写清输入、成功结果、失败状态和权限要求，并用实际请求验证两条端点没有混用。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Review the post endpoints: GET /api/posts lists posts and POST /api/posts creates one. Define inputs, successful results, failure states, and permission requirements for each, then verify both with real requests.",
    },
  },
  references: [
    {
      title: "HTTP 请求方法",
      title_en: "HTTP request methods",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods",
    },
    {
      title: "HTTP 概述",
      title_en: "An overview of HTTP",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview",
    },
  ],
  demo: '<div class="route-demo">\n    <div class="route-board">\n      <div class="route-row on"><b class="m-get">GET</b><code>/api/posts</code><span>→ 列表处理</span></div>\n      <div class="route-row"><b class="m-post">POST</b><code>/api/posts</code><span>→ 创建处理</span></div>\n      <div class="route-row"><b class="m-get">GET</b><code>/api/posts/:id</code><span>→ 详情处理</span></div>\n    </div>\n    <span class="route-note">方法和路径一起决定进哪段代码</span>\n  </div>',
  use: [
    {
      t: "用<b>方法 + 名词路径</b>表达意图：GET /users、POST /users",
      m: "route-use-method",
    },
    {
      t: "把路径参数、查询参数和请求体分清楚",
      m: "route-use-params",
    },
    {
      t: "每条端点写清输入、成功响应、错误状态和权限要求",
      m: "route-use-contract",
    },
    {
      t: "先用浏览器 Network、curl 或 API 工具单独验证端点",
      m: "route-use-test",
    },
  ],
  dont: [
    {
      t: "不要把所有功能放进一个含义不清的通用端点",
      m: "route-dont-generic",
      bad: true,
    },
    {
      t: "读取数据却用 POST、删除数据却用 GET：会偏离 HTTP 语义，也可能影响缓存和安全预期",
      m: "route-dont-method",
      bad: true,
    },
    {
      t: "只设计成功响应：参数缺失、冲突和服务失败时也应返回约定的状态与错误信息",
      m: "route-dont-errors",
      bad: true,
    },
    {
      t: "把密码、令牌等敏感信息放在 URL 查询参数里：它们可能进入浏览历史和访问日志",
      m: "route-dont-secret",
      bad: true,
    },
  ],
  scenes: [
    "GET /api/posts 取列表",
    "POST /api/login 提交登录",
    "GET /api/users/:id 取详情",
    "DELETE /api/tasks/:id 删除任务",
  ],
  sceneUI: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>文章列表</span><b>GET /api/posts</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-compare">\n  <span class=""><small>请求参数</small><b>?page=2&tag=design</b></span>\n  <i>→</i>\n  <span class="green"><small>响应</small><b>200 · 20 篇文章</b></span>\n</div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>提交登录</span><b>POST /api/login</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field "><span>邮箱</span><b>oil@example.com</b></label><label class="foundation-ui-field "><span>密码</span><b>••••••••</b></label><span class="foundation-ui-action blue">登录</span></div></div>\n  <div class="foundation-scene-ui-foot">请求体携带账号信息，成功后建立会话</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>用户详情</span><b>GET /api/users/:id</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>路径参数</small><b>id = u_23</b></span><span class="foundation-box "><small>姓名</small><b>林小狐</b></span><span class="foundation-box blue"><small>角色</small><b>editor</b></span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>删除任务</span><b>DELETE /api/tasks/:id</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><div class="foundation-boxes"><span class="foundation-box "><small>任务</small><b>整理首页文案</b></span><span class="foundation-box red"><small>删除后</small><b>按产品策略处理</b></span></div><span class="foundation-ui-action red">确认删除</span></div></div>\n  <div class="foundation-scene-ui-foot">先确认，再请求 DELETE /api/tasks/t_42</div>\n</div>',
  ],
  anatomy: {
    demo: '<div class="route-anat"><span class="ap route-piece m-get" data-ap="method">GET</span><span class="ap route-piece path" data-ap="path">/api/posts</span><span class="ap route-piece query" data-ap="query">?page=2</span></div>',
    parts: [
      {
        key: "method",
        cn: "方法",
        en: "Method",
        desc: "GET 读取、POST 创建、PATCH 修改、DELETE 删除",
        desc_en: "GET reads, POST creates, PATCH updates, and DELETE removes.",
      },
      {
        key: "path",
        cn: "路径",
        en: "Path",
        desc: "资源地址，最好使用名词并保持复数规则一致",
        desc_en: "The resource address, usually a consistent noun.",
      },
      {
        key: "query",
        cn: "查询参数",
        en: "Query",
        desc: "用于筛选、搜索、排序和分页，不应该包含密码或令牌",
        desc_en: "Used for filtering, search, sort, and pagination—not secrets.",
      },
    ],
  },
  en: {
    tagline: "Match a request path and method to the code that handles it",
    desc: "A backend route, or endpoint, defines where a request goes and which methods it accepts. For example, GET /products may read products while POST /products creates one. Validate input, check access, return meaningful status codes, and keep unrelated operations separate.",
    use: [
      {
        t: "Read a collection or record",
        m: "route-use-method",
      },
      {
        t: "Create, update, or delete data",
        m: "route-use-params",
      },
      {
        t: "Receive a form or webhook",
        m: "route-use-contract",
      },
      {
        t: "Expose one clear backend capability",
        m: "route-use-test",
      },
    ],
    dont: [
      {
        t: "Use one endpoint for many unrelated operations",
        m: "route-dont-generic",
        bad: true,
      },
      {
        t: "Change data through a read-only method",
        m: "route-dont-method",
        bad: true,
      },
      {
        t: "Return private records without authorization",
        m: "route-dont-errors",
        bad: true,
      },
      {
        t: "Hide every failure behind the same generic response",
        m: "route-dont-secret",
        bad: true,
      },
    ],
    scenes: ["List products", "Create account", "Update profile", "Receive webhook"],
    quote: "When people visit different URLs, how do I send each one to the right code?",
    demo: '<div class="route-demo">\n    <div class="route-board">\n      <div class="route-row on"><b class="m-get">GET</b><code>/api/posts</code><span>→ List processing</span></div>\n      <div class="route-row"><b class="m-post">POST</b><code>/api/posts</code><span>→ Create processing</span></div>\n      <div class="route-row"><b class="m-get">GET</b><code>/api/posts/:id</code><span>→ Details processing</span></div>\n    </div>\n    <span class="route-note">Method and path together determine which code to enter</span>\n  </div>',
    sceneUI: [
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Post list</span><b>GET /api/posts</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-compare">\n  <span class=""><small>Request parameters</small><b>?page=2&tag=design</b></span>\n  <i>→</i>\n  <span class="green"><small>Responses</small><b>200 · 20 articles</b></span>\n</div></div>\n  \n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Submit login</span><b>POST /api/login</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field "><span>Email</span><b>oil@example.com</b></label><label class="foundation-ui-field "><span>Password</span><b>••••••••</b></label><span class="foundation-ui-action blue">Login</span></div></div>\n  <div class="foundation-scene-ui-foot">The request body carries account information, and the session is established after success</div>\n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>User details</span><b>GET /api/users/:id</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Path parameter</small><b>id = u_23</b></span><span class="foundation-box "><small>Name</small><b>Alex Chen</b></span><span class="foundation-box blue"><small>Role</small><b>editor</b></span></div></div>\n  \n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Delete tasks</span><b>DELETE /api/tasks/:id</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><div class="foundation-boxes"><span class="foundation-box "><small>Task</small><b>Organize homepage copy</b></span><span class="foundation-box red"><small>After deletion</small><b>Process according to product strategy</b></span></div><span class="foundation-ui-action red">Confirm deletion</span></div></div>\n  <div class="foundation-scene-ui-foot">Confirm first, then request DELETE /api/tasks/t_42</div>\n</div>',
    ],
  },
  sceneUI_en: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Post list</span><b>GET /api/posts</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-compare">\n  <span class=""><small>Request parameters</small><b>?page=2&tag=design</b></span>\n  <i>→</i>\n  <span class="green"><small>Responses</small><b>200 · 20 articles</b></span>\n</div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Submit login</span><b>POST /api/login</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field "><span>Email</span><b>oil@example.com</b></label><label class="foundation-ui-field "><span>Password</span><b>••••••••</b></label><span class="foundation-ui-action blue">Login</span></div></div>\n  <div class="foundation-scene-ui-foot">The request body carries account information, and the session is established after success</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>User details</span><b>GET /api/users/:id</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Path parameter</small><b>id = u_23</b></span><span class="foundation-box "><small>Name</small><b>Alex Chen</b></span><span class="foundation-box blue"><small>Role</small><b>editor</b></span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Delete tasks</span><b>DELETE /api/tasks/:id</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><div class="foundation-boxes"><span class="foundation-box "><small>Task</small><b>Organize homepage copy</b></span><span class="foundation-box red"><small>After deletion</small><b>Process according to product strategy</b></span></div><span class="foundation-ui-action red">Confirm deletion</span></div></div>\n  <div class="foundation-scene-ui-foot">Confirm first, then request DELETE /api/tasks/t_42</div>\n</div>',
  ],
  prerequisites: ["backend", "http", "api"],
});
