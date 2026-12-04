import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "header",
  name: "Header",
  cn: "页头",
  cat: "官网区块",
  tagline: "网页顶部集中放置品牌、导航、搜索和账号入口的区域",
  desc: "例如，产品官网的页头可以放 Logo、顶部导航栏、搜索和登录。顶部导航栏只是其中负责带用户去不同页面的部分；在简单页面里，两者可能看起来是同一行。",
  quote: "最顶上那条怎么排？logo、导航、登录按钮都得塞进去。",
  lessonPractice: {
    title: "官网页头在桌面放品牌、五个导航、搜索和登录，到了手机后已经挤成两行。怎样调整？",
    options: [
      {
        id: "prioritized-responsive-header",
        label: "保留品牌和关键操作，把次要导航收进可关闭的移动菜单",
        correct: true,
        feedback: "页头继续承担身份和主要入口，移动端按优先级收纳能避免把每个元素强行压小。",
      },
      {
        id: "shrink-everything",
        label: "继续保留全部入口，并缩小字体、间距和按钮高度直到一行",
        correct: false,
        feedback: "内容虽然挤回一行，却会降低阅读和点击准确性，也没有建立移动端信息优先级。",
      },
      {
        id: "remove-brand",
        label: "隐藏品牌和首页入口，只保留导航、搜索与登录",
        correct: false,
        feedback: "用户会失去当前网站身份和返回首页的稳定入口，页头的基本职责没有完成。",
      },
    ],
    en: {
      title:
        "A desktop header contains brand, five navigation items, search, and login, but wraps to two lines on mobile. How should it adapt?",
      options: [
        {
          id: "prioritized-responsive-header",
          label:
            "Keep brand and the key action, and move secondary navigation into a dismissible mobile menu",
          correct: true,
          feedback:
            "The header preserves identity and primary access, while prioritization avoids shrinking every control beyond usability.",
        },
        {
          id: "shrink-everything",
          label:
            "Keep every entry and reduce type, gaps, and button height until they fit one line",
          correct: false,
          feedback:
            "It may fit, but readability and click accuracy decline, and no mobile information priority is established.",
        },
        {
          id: "remove-brand",
          label: "Hide the brand and home entry while keeping navigation, search, and login",
          correct: false,
          feedback:
            "Users lose the site identity and stable home path, leaving a basic header responsibility unmet.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请按优先级重排页头：桌面保留品牌、主要导航、搜索和登录；手机保留品牌与关键操作，其余进入可打开、可关闭的菜单。验证菜单焦点、当前页状态和长中文导航不会挤压布局。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Prioritize the header: keep brand, primary navigation, search, and login on desktop; retain brand and the key action on mobile and move the rest into a dismissible menu. Verify focus, current-page state, and long labels.",
    },
  },
  references: [
    {
      title: "地标区域",
      title_en: "Landmark Regions",
      source: "WAI-ARIA APG",
      url: "https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/",
    },
  ],
  demo: '<div class="mk-win" style="width:100%;max-width:520px;padding:0;overflow:hidden">\n    <div style="padding:5px 12px;background:var(--brand-light);font-size:11px;color:var(--brand);text-align:center">新版本已发布 · 查看更新</div>\n    <div class="mk-row between" style="width:100%;padding:9px 12px;gap:12px;flex-wrap:nowrap">\n      <b style="font-size:13px;color:var(--text);white-space:nowrap">◆ VibeUI</b>\n      <span style="display:flex;gap:12px;font-size:12px;color:var(--text-2);flex:1;justify-content:center"><span>产品</span><span>模板</span><span>定价</span></span>\n      <span style="display:flex;gap:8px;align-items:center;font-size:12px"><span style="color:var(--text-3)">⌕ 搜索</span><span class="mk-btn primary" style="padding:3px 8px">登录</span></span>\n    </div>\n  </div>',
  demoDetail:
    '<div style="width:100%;max-width:600px;display:flex;flex-direction:column;gap:12px">\n    <div class="mk-win" style="width:100%;padding:0;overflow:hidden">\n      <div style="padding:5px 12px;background:var(--brand-light);font-size:11px;color:var(--brand);text-align:center">新版本已发布 · 查看更新</div>\n      <div class="mk-row between" style="width:100%;padding:10px 14px;gap:14px;flex-wrap:nowrap"><b style="font-size:13px">◆ VibeUI</b><span style="display:flex;gap:14px;font-size:12px;color:var(--text-2);flex:1;justify-content:center"><span>产品</span><span>模板</span><span>定价</span><span>文档</span></span><span style="font-size:12px;color:var(--brand)">登录</span></div>\n    </div>\n    <div class="mk-win" style="width:180px;align-self:center"><div class="mk-row between" style="width:100%"><b style="font-size:12px">◆ VibeUI</b><span class="mk-icon-btn" style="width:20px;height:20px;font-size:12px">☰</span></div></div>\n  </div>',
  use: [
    {
      t: "页面顶部需要同时放置<b>品牌、主要导航和账号入口</b>时，用页头统一组织",
      m: "header-parts",
    },
    {
      t: "文档站或商城需要在顶部加入<b>搜索</b>，搜索属于页头的一部分",
      m: "header-search",
    },
    {
      t: "为手机单独安排优先级：保留品牌和关键操作，把次要入口收进菜单",
      m: "header-mobile",
    },
    {
      t: "把临时公告放在页头上方，同时保持公告与导航的职责清楚",
      m: "header-banner",
    },
  ],
  dont: [
    {
      t: "把所有页面入口和操作都挤进页头，导致用户找不到重点",
      m: "header-crowded",
      bad: true,
    },
    {
      t: "固定页头做得过高，滚动时持续遮挡和挤压正文",
      m: "header-tall",
      bad: true,
    },
    {
      t: "没有品牌或返回首页的入口，用户难以确认当前网站",
      m: "header-no-brand",
      bad: true,
    },
    {
      t: "把页头和 {c:navbar} 当成互斥结构；应按<b>顶部容器</b>与<b>导航职责</b>分别理解",
      m: "header-nav-only",
      bad: true,
    },
  ],
  scenes: ["SaaS 官网页头", "文档站搜索页头", "商城双层页头", "移动端折叠页头"],
  sceneUI: [
    '<div class="mk-win" style="max-width:420px"><div class="mk-row between" style="width:100%"><b style="font-size:12px">◆ Nimbus</b><span style="font-size:12px;color:var(--text-2)">产品　价格　客户</span><span class="mk-btn primary" style="padding:3px 8px">免费开始</span></div></div>',
    '<div class="mk-win" style="max-width:420px"><div class="mk-row between" style="width:100%"><b style="font-size:12px">文档中心</b><span class="mk-input" style="min-width:150px">⌕ 搜索文档</span><span class="mk-tag gray">v2.4</span></div></div>',
    '<div class="mk-win" style="max-width:420px;padding:0;overflow:hidden"><div class="mk-row between" style="width:100%;padding:7px 10px"><b style="font-size:12px">◆ 橙选商城</b><span class="mk-input" style="min-width:145px">⌕ 搜索商品</span><span style="font-size:12px">购物车</span></div><div style="width:100%;padding:5px 10px;background:var(--bg-soft);font-size:12px;color:var(--text-2)">首页　家电　数码　户外　食品</div></div>',
    '<div class="mk-win" style="width:180px"><div class="mk-row between" style="width:100%"><b style="font-size:12px">◆ Nimbus</b><span class="mk-icon-btn" style="width:20px;height:20px;font-size:12px">☰</span></div></div>',
  ],
  anatomy: {
    demo: '<div class="mk-win" style="width:100%;max-width:500px"><div class="mk-row between" style="width:100%;gap:12px;flex-wrap:nowrap"><span class="ap" data-ap="brand"><b style="font-size:12px">◆ 品牌</b></span><span class="ap" data-ap="nav"><span style="font-size:12px;color:var(--text-2)">产品　定价　文档</span></span><span class="ap" data-ap="utility"><span style="font-size:12px;color:var(--brand)">搜索　登录</span></span></div></div>',
    parts: [
      {
        key: "brand",
        cn: "品牌入口",
        en: "Brand",
        desc: "显示网站身份，通常可以点击返回首页",
        desc_en: "Identifies the site and conventionally links to the homepage",
      },
      {
        key: "nav",
        cn: "主要导航",
        en: "Navbar",
        desc: "承担站点主要导航职责，可与页头视觉上重合",
        desc_en: "Holds the site’s primary navigation and may be part of the page header",
      },
      {
        key: "utility",
        cn: "辅助入口",
        en: "Utilities",
        desc: "搜索、语言、登录和账号等辅助功能",
        desc_en: "Utility controls such as search, language selection, sign-in, and account access",
      },
    ],
    demo_en:
      '<div class="mk-win" style="width:100%;max-width:500px"><div class="mk-row between" style="width:100%;gap:12px;flex-wrap:nowrap"><span class="ap" data-ap="brand"><b style="font-size:12px">◆ Brand</b></span><span class="ap" data-ap="nav"><span style="font-size:12px;color:var(--text-2)">Product Pricing Document</span></span><span class="ap" data-ap="utility"><span style="font-size:12px;color:var(--brand)">Search Login</span></span></div></div>',
  },
  variants: [
    {
      cn: "单行页头",
      en: "Single Row",
      demo: '<span class="navbar-v"><b>◆</b><i>产品　定价</i><em>登录</em></span>',
      when: "内容较少的大多数官网",
      when_en: "For a marketing site with a small set of primary links",
      demo_en: '<span class="navbar-v"><b>◆</b><i>Product Pricing</i><em>Login</em></span>',
    },
    {
      cn: "双层页头",
      en: "Two Rows",
      demo: '<span style="display:inline-flex;flex-direction:column;width:110px"><span style="height:8px;background:var(--brand-light);border-radius:4px 4px 0 0"></span><span class="navbar-v" style="width:100%"><b>◆</b><i>产品　文档</i></span></span>',
      when: "包含公告、分类导航或大型搜索时",
      when_en: "When including announcements, category navigation, or large searches",
      demo_en:
        '<span style="display:inline-flex;flex-direction:column;width:110px"><span style="height:8px;background:var(--brand-light);border-radius:4px 4px 0 0"></span><span class="navbar-v" style="width:100%"><b>◆</b><i>Product Documentation</i></span></span>',
    },
    {
      cn: "移动端页头",
      en: "Mobile",
      demo: '<span class="navbar-v" style="width:96px"><b>◆</b><i style="text-align:right">☰</i></span>',
      when: "窄屏上保留品牌和菜单入口",
      when_en: "On narrow screens, keep the brand and provide a menu control",
      demo_en:
        '<span class="navbar-v" style="width:96px"><b>◆</b><i style="text-align:right">☰</i></span>',
    },
  ],
  aliases: ["网站页头", "站点页头", "Site Header"],
  distinctions: [
    {
      targetId: "navbar",
      label: "顶部导航栏（Navbar）",
      text: "{c:header} 是页面顶部的完整区域，可以包含品牌、搜索、登录等内容；{c:navbar} 是其中专门放置主要导航入口的部分。",
    },
  ],
  en: {
    quote:
      "How should the top bar be laid out? It needs to fit the logo, navigation, and sign-in button.",
    tagline:
      "The top section of a page that introduces the site or page and often contains navigation",
    desc: "A Header usually holds the brand and the paths people need first, such as main navigation, search, or account access. It is broader than a Navbar, which is specifically the navigation portion.",
    scenes: ["Company website", "Documentation", "Storefront", "Mobile header"],
    demo: '<div class="mk-win" style="width:100%;max-width:520px;padding:0;overflow:hidden">\n    <div style="padding:5px 12px;background:var(--brand-light);font-size:11px;color:var(--brand);text-align:center">New version has been released · Check for updates</div>\n    <div class="mk-row between" style="width:100%;padding:9px 12px;gap:12px;flex-wrap:nowrap">\n      <b style="font-size:13px;color:var(--text);white-space:nowrap">◆ VibeUI</b>\n      <span style="display:flex;gap:12px;font-size:12px;color:var(--text-2);flex:1;justify-content:center"><span>Product</span><span>Template</span><span>Pricing</span></span>\n      <span style="display:flex;gap:8px;align-items:center;font-size:12px"><span style="color:var(--text-3)">⌕ Search</span><span class="mk-btn primary" style="padding:3px 8px">Login</span></span>\n    </div>\n  </div>',
    demoDetail:
      '<div style="width:100%;max-width:600px;display:flex;flex-direction:column;gap:12px">\n    <div class="mk-win" style="width:100%;padding:0;overflow:hidden">\n      <div style="padding:5px 12px;background:var(--brand-light);font-size:11px;color:var(--brand);text-align:center">New version has been released · Check for updates</div>\n      <div class="mk-row between" style="width:100%;padding:10px 14px;gap:14px;flex-wrap:nowrap"><b style="font-size:13px">◆ VibeUI</b><span style="display:flex;gap:14px;font-size:12px;color:var(--text-2);flex:1;justify-content:center"><span>Product</span><span>Template</span><span>Pricing</span><span>Documentation</span></span><span style="font-size:12px;color:var(--brand)">Login</span></div>\n    </div>\n    <div class="mk-win" style="width:180px;align-self:center"><div class="mk-row between" style="width:100%"><b style="font-size:12px">◆ VibeUI</b><span class="mk-icon-btn" style="width:20px;height:20px;font-size:12px">☰</span></div></div>\n  </div>',
    sceneUI: [
      '<div class="mk-win" style="max-width:420px"><div class="mk-row between" style="width:100%"><b style="font-size:12px">◆ Nimbus</b><span style="font-size:12px;color:var(--text-2)">Product Price Customer</span><span class="mk-btn primary" style="padding:3px 8px">Start for free</span></div></div>',
      '<div class="mk-win" style="max-width:420px"><div class="mk-row between" style="width:100%"><b style="font-size:12px">Document Center</b><span class="mk-input" style="min-width:150px">⌕ Search Documents</span><span class="mk-tag gray">v2.4</span></div></div>',
      '<div class="mk-win" style="max-width:420px;padding:0;overflow:hidden"><div class="mk-row between" style="width:100%;padding:7px 10px"><b style="font-size:12px">◆ Orange Selection Mall</b><span class="mk-input" style="min-width:145px">⌕ Search for products</span><span style="font-size:12px">Shopping Cart</span></div><div style="width:100%;padding:5px 10px;background:var(--bg-soft);font-size:12px;color:var(--text-2)">Homepage Home Appliances Digital Outdoor Food</div></div>',
      '<div class="mk-win" style="width:180px"><div class="mk-row between" style="width:100%"><b style="font-size:12px">◆ Nimbus</b><span class="mk-icon-btn" style="width:20px;height:20px;font-size:12px">☰</span></div></div>',
    ],
    distinctions: [
      {
        targetId: "navbar",
        label: "Navbar",
        text: "{c:header} is the complete top page area and can include brand, search, and sign-in. {c:navbar} is the portion dedicated to primary navigation.",
      },
    ],
    variants: [
      {
        when: "For a marketing site with a small set of primary links",
        demo: '<span class="navbar-v"><b>◆</b><i>Product Pricing</i><em>Login</em></span>',
      },
      {
        when: "When including announcements, category navigation, or large searches",
        demo: '<span style="display:inline-flex;flex-direction:column;width:110px"><span style="height:8px;background:var(--brand-light);border-radius:4px 4px 0 0"></span><span class="navbar-v" style="width:100%"><b>◆</b><i>Product Documentation</i></span></span>',
      },
      {
        when: "On narrow screens, keep the brand and provide a menu control",
        demo: '<span class="navbar-v" style="width:96px"><b>◆</b><i style="text-align:right">☰</i></span>',
      },
    ],
    use: [
      {
        t: "Use a page header when the <b>brand, primary navigation, and account controls</b> need to stay together at the top.",
        m: "header-parts",
      },
      {
        t: "Documentation and ecommerce sites often need <b>Search</b> in the header.",
        m: "header-search",
      },
      {
        t: "Design the mobile header separately: keep the brand and primary actions, and move secondary links into a menu.",
        m: "header-mobile",
      },
      {
        t: "Put temporary announcements above the header, and keep their purpose distinct from navigation.",
        m: "header-banner",
      },
    ],
    dont: [
      {
        t: "Cram every navigation link and action into the header, making important actions hard to find.",
        m: "header-crowded",
        bad: true,
      },
      {
        t: "Make a fixed header so tall that it obscures content while the user scrolls.",
        m: "header-tall",
        bad: true,
      },
      {
        t: "Omit both a brand marker and a link home, leaving users unsure which site they are on.",
        m: "header-no-brand",
        bad: true,
      },
      {
        t: "Treat the page header and {c:navbar} as the same thing. Distinguish them by the <b>top-level container</b> and their <b>navigation role</b>.",
        m: "header-nav-only",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div class="mk-win" style="max-width:420px"><div class="mk-row between" style="width:100%"><b style="font-size:12px">◆ Nimbus</b><span style="font-size:12px;color:var(--text-2)">Product Price Customer</span><span class="mk-btn primary" style="padding:3px 8px">Start for free</span></div></div>',
    '<div class="mk-win" style="max-width:420px"><div class="mk-row between" style="width:100%"><b style="font-size:12px">Document Center</b><span class="mk-input" style="min-width:150px">⌕ Search Documents</span><span class="mk-tag gray">v2.4</span></div></div>',
    '<div class="mk-win" style="max-width:420px;padding:0;overflow:hidden"><div class="mk-row between" style="width:100%;padding:7px 10px"><b style="font-size:12px">◆ Orange Selection Mall</b><span class="mk-input" style="min-width:145px">⌕ Search for products</span><span style="font-size:12px">Shopping Cart</span></div><div style="width:100%;padding:5px 10px;background:var(--bg-soft);font-size:12px;color:var(--text-2)">Homepage Home Appliances Digital Outdoor Food</div></div>',
    '<div class="mk-win" style="width:180px"><div class="mk-row between" style="width:100%"><b style="font-size:12px">◆ Nimbus</b><span class="mk-icon-btn" style="width:20px;height:20px;font-size:12px">☰</span></div></div>',
  ],
});
