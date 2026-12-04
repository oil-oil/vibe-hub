import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "breadcrumb",
  name: "Breadcrumb",
  cn: "面包屑",
  cat: "导航",
  tagline: "面包屑是按层级展示当前页面路径、帮助用户返回上级的导航组件",
  desc: "“首页 / 项目 / 设置”可让用户看懂当前位置并返回项目页。上级通常可点击，当前页只说明位置，不需要链接到自己。",
  quote: "页面层级太深了，顶上显示一下当前在哪，能点回上一层。",
  lessonPractice: {
    title: "用户正在“项目 / 夏季活动 / 数据报告”页面，需要看懂它属于哪一层并返回项目。怎样展示？",
    options: [
      {
        id: "hierarchy-path",
        label: "显示“项目 / 夏季活动 / 数据报告”，上级可点击",
        correct: true,
        feedback: "这条路径表达页面在内容层级中的位置，并让用户直接返回任一上级。",
      },
      {
        id: "visit-history",
        label: "显示用户刚才访问过的三个页面，按时间倒序排列",
        correct: false,
        feedback: "访问历史会随进入方式变化，不能稳定说明当前页面属于哪个项目和层级。",
      },
      {
        id: "task-steps",
        label: "显示“第 3 步”，并把前两个页面标记为已完成",
        correct: false,
        feedback: "这些页面是层级位置，不是必须按顺序完成的流程；步骤状态会暗示不存在的任务进度。",
      },
    ],
    en: {
      title:
        "Someone is on Projects / Summer campaign / Data report and needs to understand the hierarchy and return to Projects. What should be shown?",
      options: [
        {
          id: "hierarchy-path",
          label: "Show 'Projects / Summer campaign / Data report' with linked parent levels",
          correct: true,
          feedback:
            "The path communicates the page's stable place in the hierarchy and provides direct navigation to each parent.",
        },
        {
          id: "visit-history",
          label: "List the last three visited pages in reverse chronological order",
          correct: false,
          feedback:
            "Visit history changes with the route taken and does not reliably explain where the current page belongs.",
        },
        {
          id: "task-steps",
          label: "Show 'Step 3' and mark the previous two pages as completed",
          correct: false,
          feedback:
            "These are locations in a hierarchy, not stages of a required process, so completion states are misleading.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请在数据报告页显示“项目 / 夏季活动 / 数据报告”面包屑。上级可以返回，当前页只表示位置，不要按访问历史生成。请从不同入口直接打开报告，确认路径仍然一致，窄屏不会挤出页面。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Show Projects / Summer campaign / Data report breadcrumbs on the report page. Link parent levels and keep the current page as location text, not visit history. Open the report from different entry points and verify a stable path without narrow-screen overflow.",
    },
  },
  references: [
    {
      title: "面包屑模式",
      title_en: "Breadcrumb Pattern",
      source: "WAI-ARIA APG",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/",
    },
  ],
  demo: '<div class="breadcrumb-demo">\n    <a class="breadcrumb-link">首页</a><span class="breadcrumb-sep">/</span>\n    <a class="breadcrumb-link">组件</a><span class="breadcrumb-sep">/</span>\n    <span class="breadcrumb-cur">面包屑</span>\n  </div>',
  use: [
    {
      t: "站点有<b>多级层级</b>，需要标明当前页的位置",
      m: "breadcrumb-path",
    },
    {
      t: "用户想<b>快速回到上一级</b>，点链接直接跳",
      m: "breadcrumb-back",
    },
    {
      t: "文件目录、商品分类这类<b>树状结构</b>",
      m: "breadcrumb-files",
    },
    {
      t: "深层页面配合 {c:menu}，帮助用户确认当前位置",
      m: "breadcrumb-deep",
    },
  ],
  dont: [
    {
      t: "页面层级很浅：标题通常已足够说明位置",
      m: "breadcrumb-flat",
      bad: true,
    },
    {
      t: "表示<b>操作步骤</b>：使用 {c:steps}",
      m: "breadcrumb-as-steps",
      bad: true,
    },
    {
      t: "路径太长<b>不收缩</b>，一行放不下全摊开",
      m: "breadcrumb-long",
      bad: true,
    },
    {
      t: "当前页做成<b>可点击链接</b>，无法带来新的导航结果",
      m: "breadcrumb-current",
      bad: true,
    },
  ],
  scenes: ["电商商品详情页", "云盘文件目录", "后台多级页面", "帮助中心文章页"],
  sceneUI: [
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div class="bc-sc" style="margin-bottom:11px"><a>首页</a><span class="sep">/</span><a>数码影音</a><span class="sep">/</span><a>耳机</a><span class="sep">/</span><span class="cur">无线降噪耳机 Pro</span></div>\n      <div style="display:flex;align-items:center;gap:12px">\n        <div style="width:60px;height:60px;flex:none;border-radius:8px;background:var(--bg-soft);border:1px solid var(--border-light);display:flex;align-items:center;justify-content:center;font-size:26px">🎧</div>\n        <div style="flex:1;min-width:0">\n          <b style="font-size:13px">声阔 Q45 头戴降噪耳机</b>\n          <div style="margin-top:3px"><span style="font-size:15px;color:var(--red);font-weight:700">¥ 899</span> <span style="font-size:12px;color:var(--text-3);text-decoration:line-through">¥ 1,299</span></div>\n        </div>\n        <button class="btn btn-primary" style="font-size:12px;flex:none">加入购物车</button>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div class="bc-sc" style="margin-bottom:10px"><a>☁ 我的云盘</a><span class="sep">/</span><a>设计组</a><span class="sep">/</span><span class="cur">2026 官网改版</span></div>\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="flex:1">📁 01-需求文档</span><span style="font-size:12px;color:var(--text-3)">12 个文件</span></div>\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="flex:1">📁 02-视觉稿</span><span style="font-size:12px;color:var(--text-3)">8 个文件</span></div>\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="flex:1">🖼 首页-banner-v3.png</span><span style="font-size:12px;color:var(--text-3)">2.4 MB</span></div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div class="bc-sc" style="margin-bottom:10px"><a>工作台</a><span class="sep">/</span><a>用户管理</a><span class="sep">/</span><span class="cur">用户详情</span></div>\n      <div style="display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--border-light);border-radius:8px">\n        <img src="/assets/avatar-robot.png" style="width:30px;height:30px;border-radius:50%;flex:none" alt="">\n        <div style="flex:1;min-width:0"><b style="font-size:12px">林小布</b><div style="font-size:12px;color:var(--text-3)">ID 10247 · 注册于 2025-11-03</div></div>\n        <span class="demo-tag green">正常</span>\n        <button class="btn btn-outline" style="font-size:12px;padding:4px 10px;flex:none">编辑资料</button>\n      </div>\n      <div style="display:flex;gap:8px;margin-top:8px">\n        <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:7px 10px"><div style="font-size:12px;color:var(--text-3)">累计订单</div><div style="font-size:13px;font-weight:700">23 笔</div></div>\n        <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:7px 10px"><div style="font-size:12px;color:var(--text-3)">最近登录</div><div style="font-size:13px;font-weight:700">2 小时前</div></div>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div class="bc-sc" style="margin-bottom:10px"><a>帮助中心</a><span class="sep">/</span><a>账号与安全</a><span class="sep">/</span><span class="cur">如何重置登录密码</span></div>\n      <b style="font-size:14px">如何重置登录密码？</b>\n      <div style="font-size:12px;color:var(--text-3);margin:4px 0 9px">更新于 2026-06-18 · 约 3 分钟读完</div>\n      <i class="mk-line" style="width:94%"></i>\n      <i class="mk-line" style="width:88%;margin-top:6px"></i>\n      <i class="mk-line" style="width:60%;margin-top:6px"></i>\n      <div style="margin-top:10px;font-size:12px;color:var(--text-3)">👍 有帮助（214）　👎 没帮助（6）</div>\n    </div>',
  ],
  anatomy: {
    demo: '<div class="breadcrumb-demo">\n      <span class="ap" data-ap="link"><a class="breadcrumb-link">组件</a></span>\n      <span class="ap" data-ap="sep"><span class="breadcrumb-sep">/</span></span>\n      <span class="ap" data-ap="cur"><span class="breadcrumb-cur">面包屑</span></span>\n    </div>',
    parts: [
      {
        key: "link",
        cn: "上级链接",
        en: "Link",
        desc: "可以点，点了跳回对应层级",
        desc_en: "A clickable ancestor link that returns to that level",
      },
      {
        key: "sep",
        cn: "分隔符",
        en: "Separator",
        desc: "一般是 / 或 ›，只起视觉分隔",
        desc_en: "Usually a slash or chevron, used only as a visual separator",
      },
      {
        key: "cur",
        cn: "当前页",
        en: "Current",
        desc: "纯文本不可点，就是用户所在的这一页",
        desc_en: "Plain text for the current page; it is not clickable.",
      },
    ],
    demo_en:
      '<div class="breadcrumb-demo">\n      <span class="ap" data-ap="link"><a class="breadcrumb-link">Component</a></span>\n      <span class="ap" data-ap="sep"><span class="breadcrumb-sep">/</span></span>\n      <span class="ap" data-ap="cur"><span class="breadcrumb-cur">Breadcrumbs</span></span>\n    </div>',
  },
  variants: [
    {
      cn: "基础用法",
      en: "Basic",
      demo: '<div class="breadcrumb-demo"><a class="breadcrumb-link">首页</a><span class="breadcrumb-sep">/</span><a class="breadcrumb-link">组件</a><span class="breadcrumb-sep">/</span><span class="breadcrumb-cur">面包屑</span></div>',
      when: "存在清楚的多级信息层级，并需要返回上级时",
      when_en:
        "When there is a clear multi-level information hierarchy and it is necessary to go back to the previous level",
      demo_en:
        '<div class="breadcrumb-demo"><a class="breadcrumb-link">Homepage</a><span class="breadcrumb-sep">/</span><a class="breadcrumb-link">Component</a><span class="breadcrumb-sep">/</span><span class="breadcrumb-cur">Breadcrumb</span></div>',
    },
    {
      cn: "带图标",
      en: "With Icon",
      demo: '<div class="breadcrumb-demo"><a class="breadcrumb-link">🏠 首页</a><span class="breadcrumb-sep">/</span><span class="breadcrumb-cur">组件</span></div>',
      when: "首级入口需要与其他路径项区分时",
      when_en: "When the first-level entry needs to be distinguished from other path items",
      demo_en:
        '<div class="breadcrumb-demo"><a class="breadcrumb-link">🏠 Home</a><span class="breadcrumb-sep">/</span><span class="breadcrumb-cur">Component</span></div>',
    },
    {
      cn: "自定义分隔符",
      en: "Separator",
      demo: '<div class="breadcrumb-demo"><a class="breadcrumb-link">首页</a><span class="breadcrumb-sep">›</span><span class="breadcrumb-cur">组件</span></div>',
      when: "设计系统已定义路径分隔符样式时",
      when_en: "When the design system has defined a path separator style",
      demo_en:
        '<div class="breadcrumb-demo"><a class="breadcrumb-link">Homepage</a><span class="breadcrumb-sep">›</span><span class="breadcrumb-cur">Component</span></div>',
    },
  ],
  en: {
    quote:
      "This page is buried pretty deep. Show where I am at the top, with links back up the path.",
    tagline: "Show the path from a broad section to the current page",
    desc: "Breadcrumbs help people understand where a deeply nested page sits and let them move back to a parent level. They describe location, not browsing history. On shallow sites, a clear title and navigation are often enough.",
    scenes: ["Documentation", "Online store category", "File browser", "Admin detail page"],
    demo: '<div class="breadcrumb-demo">\n    <a class="breadcrumb-link">Home</a><span class="breadcrumb-sep">/</span>\n    <a class="breadcrumb-link">Component</a><span class="breadcrumb-sep">/</span>\n    <span class="breadcrumb-cur">Breadcrumbs</span>\n  </div>',
    sceneUI: [
      '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div class="bc-sc" style="margin-bottom:11px"><a>Homepage</a><span class="sep">/</span><a>Digital Video</a><span class="sep">/</span><a>Headphones</a><span class="sep">/</span><span class="cur">Wireless Noise Canceling Headphones Pro</span></div>\n      <div style="display:flex;align-items:center;gap:12px">\n        <div style="width:60px;height:60px;flex:none;border-radius:8px;background:var(--bg-soft);border:1px solid var(--border-light);display:flex;align-items:center;justify-content:center;font-size:26px">🎧</div>\n        <div style="flex:1;min-width:0">\n          <b style="font-size:13px">Shengkuo Q45 Noise Canceling Headphones</b>\n          <div style="margin-top:3px"><span style="font-size:15px;color:var(--red);font-weight:700">¥ 899</span> <span style="font-size:12px;color:var(--text-3);text-decoration:line-through">¥ 1,299</span></div>\n        </div>\n        <button class="btn btn-primary" style="font-size:12px;flex:none">Add to cart</button>\n      </div>\n    </div>',
      '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div class="bc-sc" style="margin-bottom:10px"><a>☁ My Drive</a><span class="sep">/</span><a>Design Team</a><span class="sep">/</span><span class="cur">2026 Website Refresh</span></div>\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="flex:1">📁 01 Requirements</span><span style="font-size:12px;color:var(--text-3)">12 files</span></div>\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="flex:1">📁 02 Visual Designs</span><span style="font-size:12px;color:var(--text-3)">8 files</span></div>\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="flex:1">🖼 Homepage-banner-v3.png</span><span style="font-size:12px;color:var(--text-3)">2.4 MB</span></div>\n    </div>',
      '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div class="bc-sc" style="margin-bottom:10px"><a>Workspace</a><span class="sep">/</span><a>Users</a><span class="sep">/</span><span class="cur">User profile</span></div>\n      <div style="display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--border-light);border-radius:8px">\n        <img src="/assets/avatar-robot.png" style="width:30px;height:30px;border-radius:50%;flex:none" alt="">\n        <div style="flex:1;min-width:0"><b style="font-size:12px">Lin Xiaobu</b><div style="font-size:12px;color:var(--text-3)">ID 10247 · Registered on 2025-11-03</div></div>\n        <span class="demo-tag green">Active</span>\n        <button class="btn btn-outline" style="font-size:12px;padding:4px 10px;flex:none">Edit details</button>\n      </div>\n      <div style="display:flex;gap:8px;margin-top:8px">\n        <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:7px 10px"><div style="font-size:12px;color:var(--text-3)">Total orders</div><div style="font-size:13px;font-weight:700">23</div></div>\n        <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:7px 10px"><div style="font-size:12px;color:var(--text-3)">Last login</div><div style="font-size:13px;font-weight:700">2 hours ago</div></div>\n      </div>\n    </div>',
      '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div class="bc-sc" style="margin-bottom:10px"><a>Help Center</a><span class="sep">/</span><a>Account and Security</a><span class="sep">/</span><span class="cur">How to reset your login password</span></div>\n      <b style="font-size:14px">How to reset login password? </b>\n      <div style="font-size:12px;color:var(--text-3);margin:4px 0 9px">Updated on 2026-06-18 · About 3 minutes to read</div>\n      <i class="mk-line" style="width:94%"></i>\n      <i class="mk-line" style="width:88%;margin-top:6px"></i>\n      <i class="mk-line" style="width:60%;margin-top:6px"></i>\n      <div style="margin-top:10px;font-size:12px;color:var(--text-3)">👍 Helpful (214) 👎 Not helpful (6)</div>\n    </div>',
    ],
    variants: [
      {
        when: "When there is a clear multi-level information hierarchy and it is necessary to go back to the previous level",
        demo: '<div class="breadcrumb-demo"><a class="breadcrumb-link">Homepage</a><span class="breadcrumb-sep">/</span><a class="breadcrumb-link">Component</a><span class="breadcrumb-sep">/</span><span class="breadcrumb-cur">Breadcrumb</span></div>',
      },
      {
        when: "When the first-level entry needs to be distinguished from other path items",
        demo: '<div class="breadcrumb-demo"><a class="breadcrumb-link">🏠 Home</a><span class="breadcrumb-sep">/</span><span class="breadcrumb-cur">Component</span></div>',
      },
      {
        when: "When the design system has defined a path separator style",
        demo: '<div class="breadcrumb-demo"><a class="breadcrumb-link">Homepage</a><span class="breadcrumb-sep">›</span><span class="breadcrumb-cur">Component</span></div>',
      },
    ],
    use: [
      {
        t: "Deep documentation",
        m: "breadcrumb-path",
      },
      {
        t: "Product category hierarchy",
        m: "breadcrumb-back",
      },
      {
        t: "File or folder path",
        m: "breadcrumb-files",
      },
      {
        t: "A detail page several levels below the start",
        m: "breadcrumb-deep",
      },
    ],
    dont: [
      {
        t: "Use it as a record of every page the user visited",
        m: "breadcrumb-flat",
        bad: true,
      },
      {
        t: "Show it on a one-level site",
        m: "breadcrumb-as-steps",
        bad: true,
      },
      {
        t: "Make the current item look like another link",
        m: "breadcrumb-long",
        bad: true,
      },
      {
        t: "Replace the main page title with a breadcrumb",
        m: "breadcrumb-current",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div class="bc-sc" style="margin-bottom:11px"><a>Homepage</a><span class="sep">/</span><a>Digital Video</a><span class="sep">/</span><a>Headphones</a><span class="sep">/</span><span class="cur">Wireless Noise Canceling Headphones Pro</span></div>\n      <div style="display:flex;align-items:center;gap:12px">\n        <div style="width:60px;height:60px;flex:none;border-radius:8px;background:var(--bg-soft);border:1px solid var(--border-light);display:flex;align-items:center;justify-content:center;font-size:26px">🎧</div>\n        <div style="flex:1;min-width:0">\n          <b style="font-size:13px">Shengkuo Q45 Noise Canceling Headphones</b>\n          <div style="margin-top:3px"><span style="font-size:15px;color:var(--red);font-weight:700">¥ 899</span> <span style="font-size:12px;color:var(--text-3);text-decoration:line-through">¥ 1,299</span></div>\n        </div>\n        <button class="btn btn-primary" style="font-size:12px;flex:none">Add to cart</button>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div class="bc-sc" style="margin-bottom:10px"><a>☁ My Drive</a><span class="sep">/</span><a>Design Team</a><span class="sep">/</span><span class="cur">2026 Website Refresh</span></div>\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="flex:1">📁 01 Requirements</span><span style="font-size:12px;color:var(--text-3)">12 files</span></div>\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="flex:1">📁 02 Visual Designs</span><span style="font-size:12px;color:var(--text-3)">8 files</span></div>\n      <div style="display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--border-light);font-size:12px"><span style="flex:1">🖼 Homepage-banner-v3.png</span><span style="font-size:12px;color:var(--text-3)">2.4 MB</span></div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div class="bc-sc" style="margin-bottom:10px"><a>Workspace</a><span class="sep">/</span><a>Users</a><span class="sep">/</span><span class="cur">User profile</span></div>\n      <div style="display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--border-light);border-radius:8px">\n        <img src="/assets/avatar-robot.png" style="width:30px;height:30px;border-radius:50%;flex:none" alt="">\n        <div style="flex:1;min-width:0"><b style="font-size:12px">Lin Xiaobu</b><div style="font-size:12px;color:var(--text-3)">ID 10247 · Registered on 2025-11-03</div></div>\n        <span class="demo-tag green">Active</span>\n        <button class="btn btn-outline" style="font-size:12px;padding:4px 10px;flex:none">Edit details</button>\n      </div>\n      <div style="display:flex;gap:8px;margin-top:8px">\n        <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:7px 10px"><div style="font-size:12px;color:var(--text-3)">Total orders</div><div style="font-size:13px;font-weight:700">23</div></div>\n        <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:7px 10px"><div style="font-size:12px;color:var(--text-3)">Last login</div><div style="font-size:13px;font-weight:700">2 hours ago</div></div>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:10px;background:var(--bg);padding:12px 16px;box-shadow:var(--shadow-card)">\n      <div class="bc-sc" style="margin-bottom:10px"><a>Help Center</a><span class="sep">/</span><a>Account and Security</a><span class="sep">/</span><span class="cur">How to reset your login password</span></div>\n      <b style="font-size:14px">How to reset login password? </b>\n      <div style="font-size:12px;color:var(--text-3);margin:4px 0 9px">Updated on 2026-06-18 · About 3 minutes to read</div>\n      <i class="mk-line" style="width:94%"></i>\n      <i class="mk-line" style="width:88%;margin-top:6px"></i>\n      <i class="mk-line" style="width:60%;margin-top:6px"></i>\n      <div style="margin-top:10px;font-size:12px;color:var(--text-3)">👍 Helpful (214) 👎 Not helpful (6)</div>\n    </div>',
  ],
});
