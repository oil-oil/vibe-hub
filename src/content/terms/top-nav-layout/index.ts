import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "top-nav-layout",
  name: "Top Nav",
  cn: "顶部导航布局",
  cat: "页面布局",
  tagline: "顶部导航布局是一种把主要导航放在页面上方、下方安排内容区域的页面结构",
  desc: "官网、社区和内容网站常把品牌、核心入口和主操作放进顶栏，下方展示居中或通栏内容。长页面可让导航配合{c:sticky}保持可见；移动端应把过多入口收进清楚、可关闭的菜单，不能只是把文字挤小。",
  quote: "最经典那种结构：上面一条导航，下面全是内容。",
  lessonPractice: {
    title:
      "内容网站只有首页、文章、专题、关于和搜索五个一级入口，没有复杂层级。哪种页面结构更直接？",
    options: [
      {
        id: "focused-top-navigation",
        label: "使用顶部导航布局，下方内容限宽，手机端收纳次要入口",
        correct: true,
        feedback: "少量一级入口适合持续放在顶部，主要内容可以在完整宽度下保持清楚阅读。",
      },
      {
        id: "permanent-sidebar",
        label: "使用常驻宽侧栏放五个入口，让正文一直占剩余区域",
        correct: false,
        feedback: "侧栏更适合层级较深或工具型导航，当前少量入口会长期占用不必要的阅读宽度。",
      },
      {
        id: "single-scroll-sections",
        label: "取消页面跳转，把文章、专题和关于全部接成一个长首页",
        correct: false,
        feedback: "这些入口服务不同内容任务，强行合并会削弱独立网址、搜索和返回路径。",
      },
    ],
    en: {
      title:
        "A content site has five top-level destinations—Home, Articles, Topics, About, and Search—with no deep hierarchy. Which page structure is direct?",
      options: [
        {
          id: "focused-top-navigation",
          label:
            "Use a top-navigation layout, constrain reading width, and collect secondary entries on mobile",
          correct: true,
          feedback:
            "A small set of primary destinations fits persistent top access while leaving the main content clear and wide.",
        },
        {
          id: "permanent-sidebar",
          label:
            "Use a wide permanent sidebar for the five entries and leave the remaining width to articles",
          correct: false,
          feedback:
            "Sidebars fit deeper or tool-oriented navigation; these few entries would consume reading width without adding clarity.",
        },
        {
          id: "single-scroll-sections",
          label:
            "Remove page navigation and append Articles, Topics, and About into one long homepage",
          correct: false,
          feedback:
            "These serve different content tasks, and merging them weakens distinct URLs, search, and return paths.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把内容站组织为顶部导航布局：品牌、五个一级入口和搜索放在顶栏，正文设置适合阅读的最大宽度；手机把次要入口收进菜单。验证当前页高亮、长标题和吸顶后不遮挡正文。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Use a top-navigation layout for the content site: put brand, five primary destinations, and search in the top bar, constrain article width, and collect secondary entries on mobile. Verify current-page state, long titles, and sticky offset.",
    },
  },
  references: [
    {
      title: "菜单设计清单：17 条 UX 准则",
      title_en: "Menu-Design Checklist: 17 UX Guidelines",
      source: "NN/g",
      url: "https://www.nngroup.com/articles/menu-design/",
    },
  ],
  demo: '<div class="topnav-wire">\n    <div class="topnav-wire-bar"><i class="topnav-wire-logo"></i><span class="topnav-wire-links"><i></i><i></i><i></i></span><b class="topnav-wire-btn"></b></div>\n    <div class="topnav-wire-body"><span class="topnav-wire-col">内容区<em>按内容与屏幕设置可读宽度</em></span></div>\n  </div>',
  use: [
    {
      t: "<b>按优先级组织顶栏</b>：品牌、主要入口与必要操作可随内容和屏幕重新编排",
      m: "topnav-zones",
    },
    {
      t: "<b>内容区控制可读宽度</b>：根据内容类型、字号和设备测试 max-width，并保留适当边距",
      m: "topnav-maxwidth",
    },
    {
      t: "<b>长页面顶栏吸顶</b>：position: sticky，滚多远都在手边",
      m: "topnav-sticky",
    },
    {
      t: "<b>主操作只有一个</b>：右上角放全站最重要的那个按钮",
      m: "btn-primary-one",
    },
  ],
  dont: [
    {
      t: "顶栏入口过多导致<b>换行</b>：保留核心入口，其余收进 {c:dropdown}",
      m: "topnav-cram",
      bad: true,
    },
    {
      t: "宽屏内容<b>未限宽</b>：行长过长会影响阅读",
      m: "topnav-fullwidth",
      bad: true,
    },
    {
      t: "入口全部做成按钮：导航应使用 {c:menu} 组织",
      m: "menu-crowded",
      bad: true,
    },
    {
      t: "顶栏和正文<b>用同一个底色</b>，分不清哪是导航",
      m: "topnav-flat",
      bad: true,
    },
  ],
  scenes: ["内容站与博客", "产品官网", "文档站", "营销落地页"],
  sceneUI: [
    '<div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:14px;padding:8px 14px;border-bottom:1px solid var(--border-light)">\n        <b style="font-size:12px;color:var(--brand);white-space:nowrap">◆ 深夜前端</b>\n        <span style="display:flex;gap:12px;flex:1;font-size:12px;color:var(--text-2)"><span style="color:var(--text);font-weight:500">首页</span><span>专栏</span><span>周刊</span><span>关于</span></span>\n        <button class="btn btn-primary" style="padding:4px 10px;font-size:12px">订阅周刊</button>\n      </div>\n      <div style="max-width:360px;margin:0 auto;padding:2px 16px 8px">\n        <div style="padding:7px 0;border-bottom:1px solid var(--border-light)">\n          <div style="font-size:12px;font-weight:600">我如何用 AI 一周做完一个官网</div>\n          <div style="font-size:12px;color:var(--text-3);margin-top:2px">前端手记 · 昨天 · 8 分钟读完</div>\n        </div>\n        <div style="padding:7px 0">\n          <div style="font-size:12px;font-weight:600">CSS Grid 的五个救命布局</div>\n          <div style="font-size:12px;color:var(--text-3);margin-top:2px">教程 · 3 天前 · 12 分钟读完</div>\n        </div>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:14px;padding:8px 14px;border-bottom:1px solid var(--border-light)">\n        <b style="font-size:12px;color:var(--text);white-space:nowrap">▲ 云协 Flow</b>\n        <span style="display:flex;gap:12px;flex:1;font-size:12px;color:var(--text-2)"><span>产品</span><span>解决方案</span><span>定价</span><span>文档</span></span>\n        <button class="btn btn-outline" style="padding:4px 10px;font-size:12px">登录</button>\n        <button class="btn btn-primary" style="padding:4px 10px;font-size:12px">免费试用</button>\n      </div>\n      <div style="text-align:center;padding:16px 16px 15px;background:linear-gradient(180deg,var(--brand-light),#fff)">\n        <div style="font-size:14px;font-weight:700">让团队协作像聊天一样简单</div>\n        <div style="font-size:12px;color:var(--text-2);margin:5px 0 10px">任务、文档、日程在一个地方，5 分钟上手</div>\n        <button class="btn btn-primary" style="padding:5px 14px;font-size:12px">免费开始使用</button>\n        <button class="btn btn-text" style="padding:5px 8px;font-size:12px">观看演示 →</button>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:14px;padding:8px 14px;border-bottom:1px solid var(--border-light)">\n        <b style="font-size:12px;color:var(--brand);white-space:nowrap">▮ DevDocs</b>\n        <span style="display:flex;gap:12px;flex:1;font-size:12px;color:var(--text-2)"><span style="color:var(--brand);font-weight:500">指南</span><span>API</span><span>示例</span><span>社区</span></span>\n        <input class="demo-input" style="width:120px;padding:4px 8px;font-size:12px" placeholder="搜索文档  ⌘K">\n        <button class="btn btn-outline" style="padding:4px 10px;font-size:12px">GitHub</button>\n      </div>\n      <div style="max-width:380px;margin:0 auto;padding:10px 16px 12px">\n        <div style="font-size:13px;font-weight:700;margin-bottom:6px">快速开始</div>\n        <i class="mk-line" style="width:92%;margin-bottom:5px"></i>\n        <i class="mk-line" style="width:78%;margin-bottom:9px"></i>\n        <div style="background:var(--bg-hover);border-radius:6px;padding:6px 10px;font-family:monospace;font-size:12px;color:var(--text)">npm install vibekit</div>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:14px;padding:8px 14px;border-bottom:1px solid var(--border-light)">\n        <b style="font-size:12px;color:var(--text);white-space:nowrap">● 创见大会</b>\n        <span style="display:flex;gap:12px;flex:1;font-size:12px;color:var(--text-2)"><span>议程</span><span>嘉宾</span><span>往届回顾</span><span>FAQ</span></span>\n        <button class="btn btn-primary" style="padding:4px 10px;font-size:12px">立即报名</button>\n      </div>\n      <div style="text-align:center;padding:13px 16px 15px">\n        <span class="demo-tag blue">2026 夏季场 · 8 月 15 日 · 上海</span>\n        <div style="font-size:14px;font-weight:700;margin:7px 0 4px">设计师的 AI 工作流大会</div>\n        <div style="font-size:12px;color:var(--text-2);margin-bottom:10px">一天 12 场实操分享，早鸟票限量 500 张</div>\n        <div style="display:flex;gap:8px;justify-content:center">\n          <input class="demo-input" style="width:180px;padding:5px 10px;font-size:12px" placeholder="输入邮箱，获取早鸟票">\n          <button class="btn btn-primary" style="padding:5px 12px;font-size:12px">获取早鸟票</button>\n        </div>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<span class="topnav-wire topnav-anat"><span class="ap" data-ap="header"><span class="topnav-wire-bar"><i class="topnav-wire-logo"></i><span class="topnav-wire-links"><i></i><i></i><i></i></span><b class="topnav-wire-btn"></b></span></span><span class="ap" data-ap="main"><span class="topnav-wire-body"><span class="topnav-wire-col">内容区</span></span></span><span class="ap" data-ap="footer"><span class="topnav-wire-foot">页脚 · 版权与次要链接</span></span></span>',
    parts: [
      {
        key: "header",
        cn: "顶栏",
        en: "Header",
        desc: "放置品牌入口、导航和主要操作，必要时可吸顶",
        desc_en: "Holds the brand, navigation, and primary actions; make it sticky when needed",
      },
      {
        key: "main",
        cn: "内容区",
        en: "Main",
        desc: "页面主体，居中限宽，两侧留白",
        desc_en: "The page’s main content, centered with a maximum width and side whitespace",
      },
      {
        key: "footer",
        cn: "页脚",
        en: "Footer",
        desc: "版权、备案、次要链接的收纳处",
        desc_en: "Holds copyright, regulatory information, and secondary links",
      },
    ],
    demo_en:
      '<span class="topnav-wire topnav-anat"><span class="ap" data-ap="header"><span class="topnav-wire-bar"><i class="topnav-wire-logo"></i><span class="topnav-wire-links"><i></i><i></i><i></i></span><b class="topnav-wire-btn"></b></span></span><span class="ap" data-ap="main"><span class="topnav-wire-body"><span class="topnav-wire-col">Content area</span></span></span><span class="ap" data-ap="footer"><span class="topnav-wire-foot">Footer · Copyright and secondary links</span></span></span>',
  },
  variants: [
    {
      cn: "静态顶栏",
      en: "Static",
      demo: '<span class="topnav-wire" style="width:120px"><span class="topnav-wire-bar"><i class="topnav-wire-logo"></i><span class="topnav-wire-links"><i></i><i></i></span></span><span class="topnav-wire-body" style="padding:6px 0"><span class="topnav-wire-col" style="min-height:22px"></span></span></span>',
      when: "页面一屏看完，不用吸顶",
      when_en: "For a short page that does not need persistent navigation",
      demo_en:
        '<span class="topnav-wire" style="width:120px"><span class="topnav-wire-bar"><i class="topnav-wire-logo"></i><span class="topnav-wire-links"><i></i><i></i></span></span><span class="topnav-wire-body" style="padding:6px 0"><span class="topnav-wire-col" style="min-height:22px"></span></span></span>',
    },
    {
      cn: "吸顶顶栏",
      en: "Sticky",
      demo: '<span class="topnav-wire" style="width:120px"><span class="topnav-wire-bar" style="box-shadow:inset 0 -2px 0 var(--brand)"><i class="topnav-wire-logo"></i><span class="topnav-wire-links"><i></i><i></i></span></span><span class="topnav-wire-body" style="padding:6px 0"><span class="topnav-wire-col" style="min-height:22px"></span></span></span>',
      when: "长页面需要持续提供导航入口时",
      when_en: "When navigation should remain available while users scroll through a long page",
      demo_en:
        '<span class="topnav-wire" style="width:120px"><span class="topnav-wire-bar" style="box-shadow:inset 0 -2px 0 var(--brand)"><i class="topnav-wire-logo"></i><span class="topnav-wire-links"><i></i><i></i></span></span><span class="topnav-wire-body" style="padding:6px 0"><span class="topnav-wire-col" style="min-height:22px"></span></span></span>',
    },
    {
      cn: "双层顶栏",
      en: "Stacked",
      demo: '<span class="topnav-wire" style="width:120px"><span class="topnav-wire-bar"><i class="topnav-wire-logo"></i><span class="topnav-wire-links"><i></i><i></i></span></span><span class="topnav-wire-bar" style="border-bottom:1px solid var(--border-light)"><span class="topnav-wire-links"><i></i><i></i><i></i><i></i></span></span><span class="topnav-wire-body" style="padding:5px 0"><span class="topnav-wire-col" style="min-height:16px"></span></span></span>',
      when: "导航多到一层放不下时用",
      when_en: "When the navigation has too many items for a single row",
      demo_en:
        '<span class="topnav-wire" style="width:120px"><span class="topnav-wire-bar"><i class="topnav-wire-logo"></i><span class="topnav-wire-links"><i></i><i></i></span></span><span class="topnav-wire-bar" style="border-bottom:1px solid var(--border-light)"><span class="topnav-wire-links"><i></i><i></i><i></i><i></i></span></span><span class="topnav-wire-body" style="padding:5px 0"><span class="topnav-wire-col" style="min-height:16px"></span></span></span>',
    },
  ],
  en: {
    quote: "Use the classic layout: a navigation bar on top and all the content below it.",
    tagline: "Place the main navigation across the top of the page",
    desc: "A top-navigation layout works when a product has a small number of primary sections and needs wide content space below. Keep labels short, show the current section, and decide how the navigation collapses on narrow screens.",
    scenes: ["Company site", "SaaS product", "Portfolio", "Simple dashboard"],
    demo: '<div class="topnav-wire">\n    <div class="topnav-wire-bar"><i class="topnav-wire-logo"></i><span class="topnav-wire-links"><i></i><i></i><i></i></span><b class="topnav-wire-btn"></b></div>\n    <div class="topnav-wire-body"><span class="topnav-wire-col">Content area<em>Set readable width according to content and screen</em></span></div>\n  </div>',
    sceneUI: [
      '<div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:14px;padding:8px 14px;border-bottom:1px solid var(--border-light)">\n        <b style="font-size:12px;color:var(--brand);white-space:nowrap">◆ Late-Night Frontend</b>\n        <span style="display:flex;gap:12px;flex:1;font-size:12px;color:var(--text-2)"><span style="color:var(--text);font-weight:500">Homepage</span><span>Column</span><span>Weekly</span><span>About</span></span>\n        <button class="btn btn-primary" style="padding:4px 10px;font-size:12px">Subscribe</button>\n      </div>\n      <div style="max-width:360px;margin:0 auto;padding:2px 16px 8px">\n        <div style="padding:7px 0;border-bottom:1px solid var(--border-light)">\n          <div style="font-size:12px;font-weight:600">How I used AI to build a website in one week</div>\n          <div style="font-size:12px;color:var(--text-3);margin-top:2px">Frontend notes · Yesterday · 8 minutes to read</div>\n        </div>\n        <div style="padding:7px 0">\n          <div style="font-size:12px;font-weight:600">Five CSS Grid layouts you’ll use again and again</div>\n          <div style="font-size:12px;color:var(--text-3);margin-top:2px">Tutorial · 3 days ago · Read in 12 minutes</div>\n        </div>\n      </div>\n    </div>',
      '<div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:14px;padding:8px 14px;border-bottom:1px solid var(--border-light)">\n        <b style="font-size:12px;color:var(--text);white-space:nowrap">▲ Yunxie Flow</b>\n        <span style="display:flex;gap:12px;flex:1;font-size:12px;color:var(--text-2)"><span>Products</span><span>Solutions</span><span>Pricing</span><span>Documents</span></span>\n        <button class="btn btn-outline" style="padding:4px 10px;font-size:12px">Log in</button>\n        <button class="btn btn-primary" style="padding:4px 10px;font-size:12px">Free trial</button>\n      </div>\n      <div style="text-align:center;padding:16px 16px 15px;background:linear-gradient(180deg,var(--brand-light),#fff)">\n        <div style="font-size:14px;font-weight:700">Make team collaboration as easy as chat</div>\n        <div style="font-size:12px;color:var(--text-2);margin:5px 0 10px">Tasks, documents, and schedules in one place, get started in 5 minutes</div>\n        <button class="btn btn-primary" style="padding:5px 14px;font-size:12px">Get started for free</button>\n        <button class="btn btn-text" style="padding:5px 8px;font-size:12px">Watch demo →</button>\n      </div>\n    </div>',
      '<div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:14px;padding:8px 14px;border-bottom:1px solid var(--border-light)">\n        <b style="font-size:12px;color:var(--brand);white-space:nowrap">▮ DevDocs</b>\n        <span style="display:flex;gap:12px;flex:1;font-size:12px;color:var(--text-2)"><span style="color:var(--brand);font-weight:500">Guidelines</span><span>API</span><span>Examples</span><span>Community</span></span>\n        <input class="demo-input" style="width:120px;padding:4px 8px;font-size:12px" placeholder="Search documents ⌘K">\n        <button class="btn btn-outline" style="padding:4px 10px;font-size:12px">GitHub</button>\n      </div>\n      <div style="max-width:380px;margin:0 auto;padding:10px 16px 12px">\n        <div style="font-size:13px;font-weight:700;margin-bottom:6px">Quick start</div>\n        <i class="mk-line" style="width:92%;margin-bottom:5px"></i>\n        <i class="mk-line" style="width:78%;margin-bottom:9px"></i>\n        <div style="background:var(--bg-hover);border-radius:6px;padding:6px 10px;font-family:monospace;font-size:12px;color:var(--text)">npm install vibekit</div>\n      </div>\n    </div>',
      '<div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:14px;padding:8px 14px;border-bottom:1px solid var(--border-light)">\n        <b style="font-size:12px;color:var(--text);white-space:nowrap">● Innovation Conference</b>\n        <span style="display:flex;gap:12px;flex:1;font-size:12px;color:var(--text-2)"><span>Agenda</span><span>Guests</span><span>Previous Review</span><span>FAQ</span></span>\n        <button class="btn btn-primary" style="padding:4px 10px;font-size:12px">Register now</button>\n      </div>\n      <div style="text-align:center;padding:13px 16px 15px">\n        <span class="demo-tag blue">2026 Summer Session · August 15 · Shanghai</span>\n        <div style="font-size:14px;font-weight:700;margin:7px 0 4px">Designer’s AI Workflow Conference</div>\n        <div style="font-size:12px;color:var(--text-2);margin-bottom:10px">12 practical sharing sessions a day, early bird tickets are limited to 500</div>\n        <div style="display:flex;gap:8px;justify-content:center">\n          <input class="demo-input" style="width:180px;padding:5px 10px;font-size:12px" placeholder="Enter your email to get early bird tickets">\n          <button class="btn btn-primary" style="padding:5px 12px;font-size:12px">Get early bird tickets</button>\n        </div>\n      </div>\n    </div>',
    ],
    variants: [
      {
        when: "For a short page that does not need persistent navigation",
        demo: '<span class="topnav-wire" style="width:120px"><span class="topnav-wire-bar"><i class="topnav-wire-logo"></i><span class="topnav-wire-links"><i></i><i></i></span></span><span class="topnav-wire-body" style="padding:6px 0"><span class="topnav-wire-col" style="min-height:22px"></span></span></span>',
      },
      {
        when: "When navigation should remain available while users scroll through a long page",
        demo: '<span class="topnav-wire" style="width:120px"><span class="topnav-wire-bar" style="box-shadow:inset 0 -2px 0 var(--brand)"><i class="topnav-wire-logo"></i><span class="topnav-wire-links"><i></i><i></i></span></span><span class="topnav-wire-body" style="padding:6px 0"><span class="topnav-wire-col" style="min-height:22px"></span></span></span>',
      },
      {
        when: "When the navigation has too many items for a single row",
        demo: '<span class="topnav-wire" style="width:120px"><span class="topnav-wire-bar"><i class="topnav-wire-logo"></i><span class="topnav-wire-links"><i></i><i></i></span></span><span class="topnav-wire-bar" style="border-bottom:1px solid var(--border-light)"><span class="topnav-wire-links"><i></i><i></i><i></i><i></i></span></span><span class="topnav-wire-body" style="padding:5px 0"><span class="topnav-wire-col" style="min-height:16px"></span></span></span>',
      },
    ],
    use: [
      {
        t: "Marketing site",
        m: "topnav-zones",
      },
      {
        t: "Product with a few main sections",
        m: "topnav-maxwidth",
      },
      {
        t: "Content that needs full page width",
        m: "topnav-sticky",
      },
      {
        t: "Simple cross-page navigation",
        m: "btn-primary-one",
      },
    ],
    dont: [
      {
        t: "Squeeze many deep sections into one row",
        m: "topnav-cram",
        bad: true,
      },
      {
        t: "Hide the active destination",
        m: "topnav-fullwidth",
        bad: true,
      },
      {
        t: "Let navigation wrap into an accidental second line",
        m: "menu-crowded",
        bad: true,
      },
      {
        t: "Copy the desktop row unchanged onto a phone",
        m: "topnav-flat",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:14px;padding:8px 14px;border-bottom:1px solid var(--border-light)">\n        <b style="font-size:12px;color:var(--brand);white-space:nowrap">◆ Late-Night Frontend</b>\n        <span style="display:flex;gap:12px;flex:1;font-size:12px;color:var(--text-2)"><span style="color:var(--text);font-weight:500">Homepage</span><span>Column</span><span>Weekly</span><span>About</span></span>\n        <button class="btn btn-primary" style="padding:4px 10px;font-size:12px">Subscribe</button>\n      </div>\n      <div style="max-width:360px;margin:0 auto;padding:2px 16px 8px">\n        <div style="padding:7px 0;border-bottom:1px solid var(--border-light)">\n          <div style="font-size:12px;font-weight:600">How I used AI to build a website in one week</div>\n          <div style="font-size:12px;color:var(--text-3);margin-top:2px">Frontend notes · Yesterday · 8 minutes to read</div>\n        </div>\n        <div style="padding:7px 0">\n          <div style="font-size:12px;font-weight:600">Five CSS Grid layouts you’ll use again and again</div>\n          <div style="font-size:12px;color:var(--text-3);margin-top:2px">Tutorial · 3 days ago · Read in 12 minutes</div>\n        </div>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:14px;padding:8px 14px;border-bottom:1px solid var(--border-light)">\n        <b style="font-size:12px;color:var(--text);white-space:nowrap">▲ Yunxie Flow</b>\n        <span style="display:flex;gap:12px;flex:1;font-size:12px;color:var(--text-2)"><span>Products</span><span>Solutions</span><span>Pricing</span><span>Documents</span></span>\n        <button class="btn btn-outline" style="padding:4px 10px;font-size:12px">Log in</button>\n        <button class="btn btn-primary" style="padding:4px 10px;font-size:12px">Free trial</button>\n      </div>\n      <div style="text-align:center;padding:16px 16px 15px;background:linear-gradient(180deg,var(--brand-light),#fff)">\n        <div style="font-size:14px;font-weight:700">Make team collaboration as easy as chat</div>\n        <div style="font-size:12px;color:var(--text-2);margin:5px 0 10px">Tasks, documents, and schedules in one place, get started in 5 minutes</div>\n        <button class="btn btn-primary" style="padding:5px 14px;font-size:12px">Get started for free</button>\n        <button class="btn btn-text" style="padding:5px 8px;font-size:12px">Watch demo →</button>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:14px;padding:8px 14px;border-bottom:1px solid var(--border-light)">\n        <b style="font-size:12px;color:var(--brand);white-space:nowrap">▮ DevDocs</b>\n        <span style="display:flex;gap:12px;flex:1;font-size:12px;color:var(--text-2)"><span style="color:var(--brand);font-weight:500">Guidelines</span><span>API</span><span>Examples</span><span>Community</span></span>\n        <input class="demo-input" style="width:120px;padding:4px 8px;font-size:12px" placeholder="Search documents ⌘K">\n        <button class="btn btn-outline" style="padding:4px 10px;font-size:12px">GitHub</button>\n      </div>\n      <div style="max-width:380px;margin:0 auto;padding:10px 16px 12px">\n        <div style="font-size:13px;font-weight:700;margin-bottom:6px">Quick start</div>\n        <i class="mk-line" style="width:92%;margin-bottom:5px"></i>\n        <i class="mk-line" style="width:78%;margin-bottom:9px"></i>\n        <div style="background:var(--bg-hover);border-radius:6px;padding:6px 10px;font-family:monospace;font-size:12px;color:var(--text)">npm install vibekit</div>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:14px;padding:8px 14px;border-bottom:1px solid var(--border-light)">\n        <b style="font-size:12px;color:var(--text);white-space:nowrap">● Innovation Conference</b>\n        <span style="display:flex;gap:12px;flex:1;font-size:12px;color:var(--text-2)"><span>Agenda</span><span>Guests</span><span>Previous Review</span><span>FAQ</span></span>\n        <button class="btn btn-primary" style="padding:4px 10px;font-size:12px">Register now</button>\n      </div>\n      <div style="text-align:center;padding:13px 16px 15px">\n        <span class="demo-tag blue">2026 Summer Session · August 15 · Shanghai</span>\n        <div style="font-size:14px;font-weight:700;margin:7px 0 4px">Designer’s AI Workflow Conference</div>\n        <div style="font-size:12px;color:var(--text-2);margin-bottom:10px">12 practical sharing sessions a day, early bird tickets are limited to 500</div>\n        <div style="display:flex;gap:8px;justify-content:center">\n          <input class="demo-input" style="width:180px;padding:5px 10px;font-size:12px" placeholder="Enter your email to get early bird tickets">\n          <button class="btn btn-primary" style="padding:5px 12px;font-size:12px">Get early bird tickets</button>\n        </div>\n      </div>\n    </div>',
  ],
  prerequisites: ["navbar", "sticky"],
});
