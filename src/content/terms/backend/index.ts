import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "backend",
  name: "Backend",
  cn: "后端",
  cat: "后端开发",
  tagline: "用户通常看不见、负责处理请求和数据的服务器端部分",
  desc: "比如用户在注册页点击提交后，后端会检查手机号和验证码、创建账号，再把成功或失败返回给页面。密码、密钥和权限规则应留在后端，不能只靠页面判断。",
  quote: "用户看不见的那部分在哪跑？登录、存数据这些事是谁干的？",
  detailTemplate: "flow",
  flowLesson: {
    title: "一次保存经过哪些部分？",
    instruction: "突出显示的步骤表示当前术语在这条流程里负责的位置。",
    steps: [
      {
        id: "input",
        label: "填写并点击保存",
        owner: "前端",
        detail: "读取输入，显示保存中",
      },
      {
        id: "request",
        label: "发出保存请求",
        owner: "前端",
        detail: "按 API 约定发送地址、方法和数据",
      },
      {
        id: "validate",
        label: "接收、检查并处理",
        owner: "后端",
        detail: "接收请求，检查输入、身份和权限",
      },
      {
        id: "write",
        label: "写入记录",
        owner: "数据库",
        detail: "长期保存这次修改",
      },
      {
        id: "response",
        label: "返回保存结果",
        owner: "后端",
        detail: "把状态码、结果数据或错误信息组成响应",
      },
      {
        id: "display",
        label: "显示结果",
        owner: "前端",
        detail: "根据真实响应更新页面",
      },
    ],
    focusStepIds: ["validate", "response"],
    boundary:
      "后端不等于一台自己购买的服务器；Serverless、容器或边缘函数只要在用户控制的浏览器之外执行可信规则，也属于后端。",
    practice: {
      title: "页面显示成功，但数据库没有新记录。后端先查哪里？",
      options: [
        {
          id: "server",
          label: "在同一次保存中核对校验结果、写入完成证据和返回结果，确认三步都完成",
          correct: true,
          feedback:
            "对。把这次保存的校验、写入和返回证据对照起来，才能确认后端没有在写入完成前返回成功。",
        },
        {
          id: "promise",
          label: "在保存路由的开头和结尾各加一条日志，看到两条就结束排查",
          feedback: "两条日志只证明进入并离开了路由，仍不能证明校验通过或异步写入成功。",
        },
        {
          id: "route-only",
          label: "先调高数据库连接超时时间，再重复提交同一份数据",
          feedback: "调整超时没有说明这次请求卡在哪一步，还可能掩盖校验、写入或错误处理问题。",
        },
      ],
    },
    agentPrompt:
      "页面提示保存成功，但数据库里没有新记录。先检查后端有没有收到请求、通过校验并真正完成写入，再看它为什么返回成功。改完后重新保存，并用服务端结果和数据库记录一起确认。",
    en: {
      title: "Which parts handle one save?",
      instruction: "Highlighted steps show what this term is responsible for in the flow.",
      steps: [
        {
          id: "input",
          label: "Edit and save",
          owner: "Frontend",
          detail: "Read the input and show a pending state",
        },
        {
          id: "request",
          label: "Send the request",
          owner: "Frontend",
          detail: "Use the API contract's URL, method, and data",
        },
        {
          id: "validate",
          label: "Receive, check, and process",
          owner: "Backend",
          detail: "Receive the request and validate the input, identity, and permission",
        },
        {
          id: "write",
          label: "Write the record",
          owner: "Database",
          detail: "Persist the change",
        },
        {
          id: "response",
          label: "Return the result",
          owner: "Backend",
          detail: "Return success, failure, and the reason under the API contract",
        },
        {
          id: "display",
          label: "Show the result",
          owner: "Frontend",
          detail: "Update the page from the real response",
        },
      ],
      focusStepIds: ["validate", "response"],
      boundary:
        "A backend is not necessarily a physical server you manage. Serverless, containers, and edge functions can all run trusted work outside the user's browser.",
      practice: {
        title:
          "The page reports success, but the database has no new record. What should the backend check first?",
        options: [
          {
            id: "server",
            label:
              "For the same save, compare validation evidence, completed-write evidence, and the returned result",
            correct: true,
            feedback:
              "Correct. Comparing these three pieces of evidence shows whether the backend returned success before writing finished.",
          },
          {
            id: "promise",
            label: "Add one log at the start and end of the route; stop when both appear",
            feedback:
              "Those logs prove the route ran, not that validation passed or the asynchronous write succeeded.",
          },
          {
            id: "route-only",
            label:
              "Increase the database connection timeout first, then submit the same data again",
            feedback:
              "Changing the timeout does not identify whether validation, writing, or error handling failed.",
          },
        ],
      },
      agentPrompt:
        "The page reports success, but the database has no new record. Check whether the backend received the request, passed validation, and completed the write before returning success. Fix the cause, save again, and verify both the server result and the database record.",
    },
  },
  references: [
    {
      title: "服务端网站编程介绍",
      title_en: "Introduction to the server side",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Introduction",
    },
  ],
  demo: '<div class="stack-map stack-map-back">\n    <div class="stack-request"><span>浏览器</span><b>POST</b><code>/api/signup</code><i>请求 →</i></div>\n    <div class="stack-back-pipeline"><span><i>1</i><b>路由接收</b><small>找到处理代码</small></span><em>→</em><span><i>2</i><b>检查与处理</b><small>校验业务规则</small></span><em>→</em><span><i>3</i><b>读写数据</b><small>连接数据库</small></span></div>\n    <div class="stack-response"><i>← 响应</i><b>201 Created</b><code>{ "userId": 2048 }</code></div>\n  </div>',
  use: [
    {
      t: "页面需要<b>登录、长期保存数据，或调用需要保密密钥的服务</b>时，让后端处理",
      m: "be-use-login",
    },
    {
      t: "一次提交要经过校验、写数据库和发通知时，由一个后端接口按顺序完成",
      m: "be-use-api",
    },
    {
      t: "价格、库存和权限应在后端基于可信数据重新校验，不能只相信前端提交的值",
      m: "be-use-rules",
    },
    {
      t: "先画清“收到请求 → 检查 → 处理 → 返回结果”，再让 AI 写代码",
      m: "be-use-flow",
    },
  ],
  dont: [
    {
      t: "页面仅展示固定内容时，先评估是否确实需要服务器和数据库",
      m: "be-dont-static",
      bad: true,
    },
    {
      t: "不要把数据库管理密钥放进前端：获取该密钥的人可能绕过应用层权限访问数据",
      m: "be-dont-secret",
      bad: true,
    },
    {
      t: "部署显示成功不代表安全；输入、身份和权限仍要逐项检查",
      m: "be-dont-deploy",
      bad: true,
    },
    {
      t: "不要一开始就生成十几个服务；先完成一条最小请求流程",
      m: "be-dont-architecture",
      bad: true,
    },
  ],
  scenes: [
    "提交表单后保存到数据库",
    "登录后读取个人资料",
    "服务端调用第三方 AI",
    "订单价格由后端重新计算",
  ],
  sceneUI: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>表单提交</span><b>校验后写入数据库</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-flow"><span class="foundation-step blue">POST /profiles</span><span class="foundation-arrow">→</span><span class="foundation-step orange">校验字段</span><span class="foundation-arrow">→</span><span class="foundation-step orange">写入数据库</span><span class="foundation-arrow">→</span><span class="foundation-step green">201 Created</span></div></div>\n  <div class="foundation-scene-ui-foot">后端负责校验、授权、保存并返回结果</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>登录资料</span><b>凭登录状态读取当前用户</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-flow"><span class="foundation-step blue">Cookie Session</span><span class="foundation-arrow">→</span><span class="foundation-step orange">后端确认身份</span><span class="foundation-arrow">→</span><span class="foundation-step orange">查询 user_23</span><span class="foundation-arrow">→</span><span class="foundation-step green">返回个人资料</span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>第三方 AI</span><b>密钥仅在服务端运行时使用</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-compare">\n  <span class=""><small>浏览器请求</small><b>POST /api/summarize</b></span>\n  <i>→</i>\n  <span class="green"><small>服务端调用</small><b>AI_API_KEY = ••••••</b></span>\n</div></div>\n  <div class="foundation-scene-ui-foot">正确实现时，浏览器只接收接口响应，不包含服务端密钥</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>订单结算</span><b>服务端重新计算订单金额</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>商品</small><b>¥99 × 2</b></span><span class="foundation-box "><small>优惠规则</small><b>减 ¥20</b></span><span class="foundation-box green"><small>后端合计</small><b>¥178</b></span></div></div>\n  <div class="foundation-scene-ui-foot">不直接相信浏览器提交的 total</div>\n</div>',
  ],
  anatomy: {
    demo: '<div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap"><span class="ap mk-tag blue" data-ap="request">① 请求</span><span style="color:var(--text-3);font-size:12px">→</span><span class="ap mk-tag orange" data-ap="logic">② 业务处理</span><span style="color:var(--text-3);font-size:12px">→</span><span class="ap mk-tag green" data-ap="data">③ 数据</span><span style="color:var(--text-3);font-size:12px">→</span><span class="ap mk-tag gray" data-ap="response">④ 响应</span></div>',
    parts: [
      {
        key: "request",
        cn: "请求",
        en: "Request",
        desc: "浏览器发送方法、地址、参数和必要的身份信息",
        desc_en: "The browser sends a method, URL, data, and identity information.",
      },
      {
        key: "logic",
        cn: "业务处理",
        en: "Business Logic",
        desc: "检查输入与权限，执行这个产品自己的规则",
        desc_en: "Validate input and permissions, then apply the product's rules.",
      },
      {
        key: "data",
        cn: "数据层",
        en: "Data Layer",
        desc: "读取或修改数据库，也可能调用别的服务",
        desc_en: "Read or update the database, or call another service.",
      },
      {
        key: "response",
        cn: "响应",
        en: "Response",
        desc: "用状态码和 JSON 告诉前端成功、失败以及结果",
        desc_en: "Return a status code and JSON result to the frontend.",
      },
    ],
    demo_en:
      '<div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap"><span class="ap mk-tag blue" data-ap="request">① Request</span><span style="color:var(--text-3);font-size:12px">→</span><span class="ap mk-tag orange" data-ap="logic">② Business processing</span><span style="color:var(--text-3);font-size:12px">→</span><span class="ap mk-tag green" data-ap="data">③ Data</span><span style="color:var(--text-3);font-size:12px">→</span><span class="ap mk-tag gray" data-ap="response">④ Response</span></div>',
  },
  en: {
    tagline: "The server-side part people usually cannot see that handles requests and data",
    desc: "After someone submits a sign-up form, the backend checks the phone number and code, creates the account, and returns success or failure to the page. Passwords, secret keys, and permission rules belong here, not only in the interface.",
    use: [
      {
        t: "Expose APIs and route requests",
        m: "be-use-login",
      },
      {
        t: "Apply trusted business rules",
        m: "be-use-api",
      },
      {
        t: "Read and update a database",
        m: "be-use-rules",
      },
      {
        t: "Protect secrets and check permissions",
        m: "be-use-flow",
      },
    ],
    dont: [
      {
        t: "Return private data before checking the user",
        m: "be-dont-static",
        bad: true,
      },
      {
        t: "Trust values just because the frontend validated them",
        m: "be-dont-secret",
        bad: true,
      },
      {
        t: "Put every task into one large route",
        m: "be-dont-deploy",
        bad: true,
      },
      {
        t: "Hide errors so the frontend cannot respond appropriately",
        m: "be-dont-architecture",
        bad: true,
      },
    ],
    scenes: ["API server", "Account system", "Order processing", "Background task"],
    quote:
      "Where does the part users can't see run, and who handles things like login and saving data?",
    demo: '<div class="stack-map stack-map-back">\n    <div class="stack-request"><span>Browser</span><b>POST</b><code>/api/signup</code><i>Request →</i></div>\n    <div class="stack-back-pipeline"><span><i>1</i><b>Route reception</b><small>Find processing code</small></span><em>→</em><span><i>2</i>< b>Check and process</b><small>Verify business rules</small></span><em>→</em><span><i>3</i><b>Read and write data</b><small>Connect to database </small></span></div>\n    <div class="stack-response"><i>← Response</i><b>201 Created</b><code>{ "userId": 2048 }</code></div>\n  </div>',
    sceneUI: [
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Form request</span><b>Validate, then write to the database</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-flow"><span class="foundation-step blue">POST /profiles</span><span class="foundation-arrow">→</span><span class="foundation-step orange">Validate fields</span><span class="foundation-arrow">→</span><span class="foundation-step orange">Write to database</span><span class="foundation-arrow">→</span><span class="foundation-step green">201 Created</span></div></div>\n  <div class="foundation-scene-ui-foot">The backend is responsible for verification, authorization, saving and returning results</div>\n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Login information</span><b>Read the current user based on login status</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-flow"><span class="foundation-step blue">Cookie Session</span><span class="foundation-arrow">→</span><span class="foundation-step orange">Backend Confirm Identity</span><span class="foundation-arrow">→</span><span class="foundation-step orange">Query user_23</span><span class="foundation-arrow">→</span><span class="foundation-step green">Return to profile</span></div></div>\n  \n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Third-party AI</span><b>The key is only used when running on the server side</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-compare">\n  <span class=""><small>Browser Request</small><b>POST /api/summarize</b></span>\n  <i>→</i>\n  <span class="green"><small>Server-side call</small><b>AI_API_KEY = ••••••</b></span>\n</div></div>\n  <div class="foundation-scene-ui-foot">When implemented correctly, the browser only receives the interface response and does not include the server key</div>\n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Order settlement</span><b>The server recalculates the order amount</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Product</small><b>¥99 × 2</b></span><span class="foundation-box "><small>Discount rules</small><b>¥20 off</b></span><span class="foundation-box green"><small>Backend total</small><b>¥178</b></span></div></div>\n  <div class="foundation-scene-ui-foot">Do not directly trust the total submitted by the browser</div>\n</div>',
    ],
  },
  sceneUI_en: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Form request</span><b>Validate, then write to the database</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-flow"><span class="foundation-step blue">POST /profiles</span><span class="foundation-arrow">→</span><span class="foundation-step orange">Validate fields</span><span class="foundation-arrow">→</span><span class="foundation-step orange">Write to database</span><span class="foundation-arrow">→</span><span class="foundation-step green">201 Created</span></div></div>\n  <div class="foundation-scene-ui-foot">The backend is responsible for verification, authorization, saving and returning results</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Login information</span><b>Read the current user based on login status</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-flow"><span class="foundation-step blue">Cookie Session</span><span class="foundation-arrow">→</span><span class="foundation-step orange">Backend Confirm Identity</span><span class="foundation-arrow">→</span><span class="foundation-step orange">Query user_23</span><span class="foundation-arrow">→</span><span class="foundation-step green">Return to profile</span></div></div>\n  \n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Third-party AI</span><b>The key is only used when running on the server side</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-compare">\n  <span class=""><small>Browser Request</small><b>POST /api/summarize</b></span>\n  <i>→</i>\n  <span class="green"><small>Server-side call</small><b>AI_API_KEY = ••••••</b></span>\n</div></div>\n  <div class="foundation-scene-ui-foot">When implemented correctly, the browser only receives the interface response and does not include the server key</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Order settlement</span><b>The server recalculates the order amount</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box "><small>Product</small><b>¥99 × 2</b></span><span class="foundation-box "><small>Discount rules</small><b>¥20 off</b></span><span class="foundation-box green"><small>Backend total</small><b>¥178</b></span></div></div>\n  <div class="foundation-scene-ui-foot">Do not directly trust the total submitted by the browser</div>\n</div>',
  ],
});
