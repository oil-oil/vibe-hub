import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "frontend",
  name: "Frontend",
  cn: "前端",
  cat: "网页基础",
  tagline: "用户在网页、小程序和软件里直接看到、点击和输入的那一层",
  desc: "例如，在注册页，输入框、提交按钮和“正在提交 / 注册成功 / 出错了”的提示属于前端；账号是否真正创建成功，要由后端处理后返回结果。",
  quote: "老听人说前端、后端，这两个到底有什么区别？",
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
    focusStepIds: ["input", "request", "display"],
    boundary:
      "前端代码会交给浏览器运行，访问者可以查看或修改；密钥、价格和权限规则不能只放在前端。",
    practice: {
      title: "页面提示保存成功，刷新后却恢复原样。先检查什么？",
      options: [
        {
          id: "trace",
          label: "对照保存请求、成功提示出现时机，以及刷新后的读取响应",
          correct: true,
          feedback: "对。三处证据放在一起，才能判断前端是否提前报成功，以及刷新时读回了什么。",
        },
        {
          id: "save-only",
          label: "先清除浏览器缓存并刷新，观察旧值是否还会出现",
          feedback: "缓存可能影响显示，但不能证明保存请求完成，也不能说明刷新读取了哪条记录。",
        },
        {
          id: "read-only",
          label: "把成功提示延迟一秒，再重复保存和刷新",
          feedback: "延迟提示只改变界面时机，不能修复请求失败、提前报成功或刷新读错数据。",
        },
      ],
    },
    agentPrompt:
      "页面点保存以后会提示成功，但一刷新内容就没了。先检查前端是不是提前显示成功，以及它有没有正确处理保存请求和刷新后的读取结果。找到问题再改，改完重新保存并刷新确认。",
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
      focusStepIds: ["input", "request", "display"],
      boundary:
        "Frontend code runs in the browser, where visitors can inspect or modify it. Do not keep secrets, trusted prices, or permission rules only there.",
      practice: {
        title:
          "The page says Saved, but the old value returns after refresh. What should you check first?",
        options: [
          {
            id: "trace",
            label:
              "Compare the save request, when success appears, and the response used after refresh",
            correct: true,
            feedback:
              "Correct. Together these show whether the UI reported success early and what refresh actually read.",
          },
          {
            id: "save-only",
            label:
              "Clear the browser cache first, then refresh and see whether the old value remains",
            feedback:
              "Cache can affect display, but it does not prove the save completed or identify what refresh read.",
          },
          {
            id: "read-only",
            label: "Delay the success message by one second, then repeat save and refresh",
            feedback:
              "Changing message timing does not fix a failed request, early success, or a read of the wrong record.",
          },
        ],
      },
      agentPrompt:
        "The page says Saved, but the value disappears after refresh. Check whether the frontend reports success too early and whether it handles the save request and refresh read correctly. Fix the cause, then save and refresh again to verify it.",
    },
  },
  references: [
    {
      title: "Web 开发入门模块",
      title_en: "Getting started modules",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started",
    },
    {
      title: "Web 是如何运作的",
      title_en: "How the web works",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works",
    },
  ],
  demo: '<div class="stack-map stack-map-front">\n    <div class="stack-window">\n      <div class="stack-window-bar"><i></i><i></i><i></i><span>my-app.com</span></div>\n      <div class="stack-front-nav"><b>NIMBUS</b><span>产品&nbsp;&nbsp;定价&nbsp;&nbsp;登录</span></div>\n      <div class="stack-front-page">\n        <span><small>用户在这里看见和操作</small><strong>把想法变成网站</strong><em>输入一句描述，生成你的第一个页面。</em><b>免费开始</b></span>\n        <i><u></u><u></u><u></u></i>\n      </div>\n    </div>\n    <div class="stack-layer-row"><span><b>HTML</b> 内容结构</span><span><b>CSS</b> 视觉样式</span><span><b>JS</b> 交互逻辑</span></div>\n  </div>',
  use: [
    {
      t: "按钮能点、表单能填、操作后页面会变化——这些<b>用户直接使用的部分</b>由前端实现",
      m: "fe-use-ui",
    },
    {
      t: "{c:api} 返回数据后，前端把它变成用户看得懂的卡片、列表和提示",
      m: "fe-use-api",
    },
    {
      t: "同一份页面要在手机和电脑上都能正常阅读和操作",
      m: "fe-use-responsive",
    },
    {
      t: "先把注册、下单等关键流程做通，再补动画、阴影和装饰",
      m: "fe-use-flow",
    },
  ],
  dont: [
    {
      t: "不要把数据库密码或服务端密钥写进前端：<b>浏览器获取的前端资源可被用户查看或提取</b>",
      m: "fe-dont-secret",
      bad: true,
    },
    {
      t: "画面看起来像按钮不等于能用；点击、提交、成功和报错都要真的接通",
      m: "fe-dont-static",
      bad: true,
    },
    {
      t: "不要只在浏览器判断价格和权限；请求参数可被篡改，后端应重新检查",
      m: "fe-dont-rule",
      bad: true,
    },
    {
      t: "简单页面不宜同时引入多套框架；依赖增加会提高升级和排错成本",
      m: "fe-dont-frameworks",
      bad: true,
    },
  ],
  scenes: [
    "产品官网与落地页",
    "登录、注册和资料表单",
    "从 API 加载内容列表",
    "根据操作展示成功或失败状态",
  ],
  sceneUI: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>产品官网</span><b>让访客看懂产品并开始使用</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-hero"><span class="foundation-ui-kicker">AI WORKSPACE</span><h3>把想法变成真正的产品</h3><p>描述你的需求，生成并发布第一个页面。</p><span class="foundation-ui-action blue">免费开始 →</span></div></div>\n  <div class="foundation-scene-ui-foot">文字、布局、按钮点击与跳转都由前端实现</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>注册表单</span><b>填写账号并获得即时反馈</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field "><span>邮箱</span><b>oil@example.com</b></label><label class="foundation-ui-field "><span>密码</span><b>••••••••</b></label><span class="foundation-ui-action blue">创建账号</span></div></div>\n  <div class="foundation-scene-ui-foot">输入、聚焦、校验提示和按钮状态都是前端交互</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>内容列表</span><b>把 API 数据变成可阅读的卡片</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box blue"><small>设计入门</small><b>12 篇文章</b></span><span class="foundation-box "><small>前端基础</small><b>8 个练习</b></span><span class="foundation-box green"><small>Git 协作</small><b>5 个任务</b></span></div></div>\n  <div class="foundation-scene-ui-foot">GET /api/courses → JSON → 卡片列表</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>操作反馈</span><b>保存后明确告诉用户结果</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field "><span>项目名称</span><b>VibeHub</b></label><span class="foundation-ui-action blue">保存设置</span><div class="foundation-boxes"><span class="foundation-box green"><small>状态</small><b>✓ 保存成功</b></span><span class="foundation-box "><small>更新时间</small><b>刚刚</b></span></div></div></div>\n  <div class="foundation-scene-ui-foot">失败时应在同一位置说明原因和下一步</div>\n</div>',
  ],
  anatomy: {
    demo: '<div class="frontend-anat">\n      <span class="ap frontend-anat-part structure" data-ap="structure"><b>HTML</b><small>标题 · 表单 · 内容</small></span>\n      <span class="ap frontend-anat-part style" data-ap="style"><b>CSS</b><small>颜色 · 布局 · 响应式</small></span>\n      <span class="ap frontend-anat-part behavior" data-ap="behavior"><b>JavaScript</b><small>点击 · 状态 · 请求</small></span>\n      <span class="ap frontend-anat-screen" data-ap="browser"><small>浏览器中的页面</small><b>用户最终看到的结果</b><i></i></span>\n    </div>',
    parts: [
      {
        key: "structure",
        cn: "内容结构",
        en: "Structure",
        desc: "HTML 描述标题、段落、按钮、表单等页面内容",
        desc_en: "HTML describes page content such as titles, paragraphs, buttons, forms, etc.",
      },
      {
        key: "style",
        cn: "视觉样式",
        en: "Presentation",
        desc: "CSS 负责颜色、字体、间距、布局和不同屏幕尺寸",
        desc_en: "CSS takes care of colors, fonts, spacing, layout and different screen sizes",
      },
      {
        key: "behavior",
        cn: "交互逻辑",
        en: "Behavior",
        desc: "JavaScript 响应操作、保存状态，并向后端请求数据",
        desc_en:
          "JavaScript responds to operations, saves state, and requests data from the backend",
      },
      {
        key: "browser",
        cn: "浏览器",
        en: "Browser",
        desc: "加载三种代码，把它们组合成用户可以操作的页面",
        desc_en: "Load three types of codes and combine them into pages that users can operate",
      },
    ],
    demo_en:
      '<div class="frontend-anat">\n      <span class="ap frontend-anat-part structure" data-ap="structure"><b>HTML</b><small>Title · Form · Content </small></span>\n      <span class="ap frontend-anat-part style" data-ap="style"><b>CSS</b><small>Color · Layout · Responsive</small></span>\n      <span class="ap frontend-anat-part behavior" data-ap="behavior"><b>JavaScript</b><small>Click · Status · Request</small></span>\n      <span class="ap frontend-anat-screen" data-ap="browser"><small>The page in the browser</small><b>The final result the user sees</b><i></i></span>\n    </div>',
  },
  en: {
    tagline: "The layer people directly see, click, and type into",
    desc: "On a sign-up page, the fields, submit button, and pending, success, or error messages belong to the frontend; whether the account was actually created must come from the backend result.",
    use: [
      {
        t: "Display pages and content in the browser",
        m: "fe-use-ui",
      },
      {
        t: "Handle clicks, typing, and other interaction",
        m: "fe-use-api",
      },
      {
        t: "Call APIs and present the returned data",
        m: "fe-use-responsive",
      },
      {
        t: "Adapt the interface to different screens and input methods",
        m: "fe-use-flow",
      },
    ],
    dont: [
      {
        t: "Put secrets or trusted business rules only in browser code",
        m: "fe-dont-secret",
        bad: true,
      },
      {
        t: "Assume every device and connection behaves the same",
        m: "fe-dont-static",
        bad: true,
      },
      {
        t: "Ignore loading, empty, and error states",
        m: "fe-dont-rule",
        bad: true,
      },
      {
        t: "Mix presentation code with unrelated server responsibilities",
        m: "fe-dont-frameworks",
        bad: true,
      },
    ],
    scenes: ["Website interface", "Form interaction", "Data dashboard", "Responsive page"],
    quote: "People keep talking about the frontend and backend. What's the difference?",
    demo: '<div class="stack-map stack-map-front">\n    <div class="stack-window">\n      <div class="stack-window-bar"><i></i><i></i><i></i><span>my-app.com</span></div>\n      <div class="stack-front-nav"><b>NIMBUS</b><span>Product Pricing Login</span></div>\n      <div class="stack-front-page">\n        <span><small>Users see and operate here</small><strong>Turn ideas into websites</strong><em>Enter a description to generate your first page. </em><b>Start for free</b></span>\n        <i><u></u><u></u><u></u></i>\n      </div>\n    </div>\n    <div class="stack-layer-row"><span><b>HTML</b> Content structure</span><span><b>CSS</b> Visual style</span><span><b>JS</b> Interaction logic</span></div>\n  </div>',
    sceneUI: [
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Product website</span><b>Help visitors understand the product and get started</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-hero"><span class="foundation-ui-kicker">AI WORKSPACE</span><h3>Turn ideas into real products</h3><p>Describe what you need, then generate and publish your first page. </p><span class="foundation-ui-action blue">Start for free →</span></div></div>\n  <div class="foundation-scene-ui-foot">The frontend handles the content, layout, interactions, and navigation</div>\n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Registration form</span><b>Fill in your account and get instant feedback</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field "><span>Email</span><b>oil@example.com</b></label><label class="foundation-ui-field "><span>Password</span><b>••••••••</b></label><span class="foundation-ui-action blue">Create account</span></div></div>\n  <div class="foundation-scene-ui-foot">Input, focus, verification prompts and button states are all front-end interactions</div>\n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Content list</span><b>Turn API data into readable cards</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box blue"><small>Introduction to design</small><b>12 articles</b></span><span class="foundation-box "><small>Front-end basics</small><b>8 exercises</b></span><span class="foundation-box green"><small>Git collaboration</small><b>5 tasks</b></span></div></div>\n  <div class="foundation-scene-ui-foot">GET /api/courses → JSON → card list</div>\n</div>',
      '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Operation feedback</span><b>Clearly tell the user the result after saving</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field"><span>Project name</span><b>VibeHub</b></label><span class="foundation-ui-action blue">Save settings</span><div class="foundation-boxes"><span class="foundation-box green"><small>Status</small><b>✓ Saved</b></span><span class="foundation-box "><small>Last updated</small><b>just</b></span></div></div></div>\n  <div class="foundation-scene-ui-foot">In case of failure, the reason and next step should be stated in the same place</div>\n</div>',
    ],
  },
  sceneUI_en: [
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Product website</span><b>Help visitors understand the product and get started</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-hero"><span class="foundation-ui-kicker">AI WORKSPACE</span><h3>Turn ideas into real products</h3><p>Describe what you need, then generate and publish your first page. </p><span class="foundation-ui-action blue">Start for free →</span></div></div>\n  <div class="foundation-scene-ui-foot">The frontend handles the content, layout, interactions, and navigation</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Registration form</span><b>Fill in your account and get instant feedback</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field "><span>Email</span><b>oil@example.com</b></label><label class="foundation-ui-field "><span>Password</span><b>••••••••</b></label><span class="foundation-ui-action blue">Create account</span></div></div>\n  <div class="foundation-scene-ui-foot">Input, focus, verification prompts and button states are all front-end interactions</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Content list</span><b>Turn API data into readable cards</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-boxes"><span class="foundation-box blue"><small>Introduction to design</small><b>12 articles</b></span><span class="foundation-box "><small>Front-end basics</small><b>8 exercises</b></span><span class="foundation-box green"><small>Git collaboration</small><b>5 tasks</b></span></div></div>\n  <div class="foundation-scene-ui-foot">GET /api/courses → JSON → card list</div>\n</div>',
    '<div class="foundation-scene-ui">\n  <div class="foundation-scene-ui-head"><span>Operation feedback</span><b>Clearly tell the user the result after saving</b></div>\n  <div class="foundation-scene-ui-body"><div class="foundation-ui-form"><label class="foundation-ui-field"><span>Project name</span><b>VibeHub</b></label><span class="foundation-ui-action blue">Save settings</span><div class="foundation-boxes"><span class="foundation-box green"><small>Status</small><b>✓ Saved</b></span><span class="foundation-box "><small>Last updated</small><b>just</b></span></div></div></div>\n  <div class="foundation-scene-ui-foot">In case of failure, the reason and next step should be stated in the same place</div>\n</div>',
  ],
});
