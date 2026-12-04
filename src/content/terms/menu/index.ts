import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "menu",
  name: "Menu",
  cn: "导航菜单",
  cat: "导航",
  tagline: "导航菜单是按层级组织页面或功能入口、帮助用户在产品中移动的导航组件",
  desc: "后台可用侧边菜单列出“项目、成员、设置”，并高亮当前位置。它用于前往不同位置；切换同一对象的平级内容应使用标签页。",
  quote: "功能越来越多，得有一列菜单让用户找得到入口。",
  lessonPractice: {
    title: "后台有项目、成员、账单和设置等 8 个独立页面。怎样帮助用户持续找到入口和当前位置？",
    options: [
      {
        id: "grouped-menu",
        label: "用分组导航菜单列出页面，并高亮当前页面",
        correct: true,
        feedback: "这些项目会带用户前往不同页面；分组和当前态能同时解决查找入口与确认位置。",
      },
      {
        id: "content-tabs",
        label: "把 8 个页面做成一排标签页，在同一区域切换",
        correct: false,
        feedback: "标签页适合同一对象的少量并列内容；用它承载整套后台页面会让层级和地址变得模糊。",
      },
      {
        id: "more-dropdown",
        label: "把所有页面入口收进一个常驻的“更多”下拉菜单",
        correct: false,
        feedback: "下拉菜单节省空间，却隐藏了主要页面和当前位置；8 个稳定入口更适合分组持续展示。",
      },
    ],
    en: {
      title:
        "An admin product has eight separate pages, including Projects, Members, Billing, and Settings. How should people find pages and their current location?",
      options: [
        {
          id: "grouped-menu",
          label: "List the pages in a grouped navigation menu and highlight the current page",
          correct: true,
          feedback:
            "These items navigate to separate pages, and grouping plus a current state supports both discovery and orientation.",
        },
        {
          id: "content-tabs",
          label: "Turn all eight pages into one row of tabs that swaps the content area",
          correct: false,
          feedback:
            "Tabs fit a small set of peer views for one object, not the primary hierarchy of an entire admin product.",
        },
        {
          id: "more-dropdown",
          label: "Hide every page destination inside one persistent More dropdown",
          correct: false,
          feedback:
            "A dropdown saves space but hides the main destinations and current location that should remain visible.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把后台 8 个页面按任务分组放进导航菜单，并高亮当前页面。不要把整站页面改成标签页或全部藏进“更多”。请逐个打开入口，确认网址、页面标题和当前态一致，手机上也能找到菜单。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Group the eight admin pages by task in a navigation menu and highlight the current page. Do not turn the whole product into tabs or hide every destination under More. Open each entry and verify its URL, title, current state, and mobile access.",
    },
  },
  references: [
    {
      title: "菜单与菜单栏模式",
      title_en: "Menu and Menubar Pattern",
      source: "WAI-ARIA APG",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/menubar/",
    },
  ],
  demo: '<div class="menu-demo">\n    <span class="menu-demo-item on"><span class="menu-demo-ico">▦</span>仪表盘</span>\n    <span class="menu-demo-item"><span class="menu-demo-ico">▤</span>项目</span>\n    <span class="menu-demo-item"><span class="menu-demo-ico">✉</span>消息<span class="menu-badge">3</span></span>\n  </div>',
  demoDetail:
    '<div class="menu-detail">\n    <div class="menu-demo-h">\n      <span class="menu-demo-item on">首页</span><span class="menu-demo-item">产品</span><span class="menu-demo-item">文档</span><span class="menu-demo-item">定价</span>\n    </div>\n    <div class="menu-detail-body">\n      <div class="menu-demo">\n        <span class="menu-demo-item on"><span class="menu-demo-ico">▦</span>仪表盘</span>\n        <span class="menu-demo-item"><span class="menu-demo-ico">▤</span>项目</span>\n        <span class="menu-demo-item"><span class="menu-demo-ico">✉</span>消息<span class="menu-badge">3</span></span>\n        <span class="menu-demo-item"><span class="menu-demo-ico">⚙</span>设置</span>\n      </div>\n      <div class="menu-detail-content">\n        <i class="menu-line" style="width:60%"></i>\n        <i class="menu-line" style="width:88%"></i>\n        <i class="menu-line" style="width:72%"></i>\n      </div>\n    </div>\n  </div>',
  use: [
    {
      t: "产品有<b>多个页面</b>，需要一个常驻的「导航中枢」",
      m: "menu-top",
    },
    {
      t: "后台系统用<b>侧边栏</b>，便于组织较多功能页面",
      m: "menu-side",
    },
    {
      t: "功能有<b>层级</b>，用分组和子菜单一层层收纳",
      m: "menu-sub",
    },
    {
      t: "<b>高亮当前页</b>，用户随时知道自己在哪",
      m: "menu-active",
    },
  ],
  dont: [
    {
      t: "在同一页面内<b>切换并列内容</b>：使用 {c:tabs}",
      m: "menu-as-tabs",
      bad: true,
    },
    {
      t: "菜单项<b>过多却不分组</b>，会降低查找效率",
      m: "menu-crowded",
      bad: true,
    },
    {
      t: "不要将保存、删除等当前页面操作混入导航菜单",
      m: "menu-action",
      bad: true,
    },
    {
      t: "页面入口很少：直接展示链接通常更清楚",
      m: "menu-simple",
      bad: true,
    },
  ],
  scenes: ["后台管理系统侧边栏", "网站顶部主导航", "文档站多级目录", "移动端抽屉菜单"],
  sceneUI: [
    '<div style="display:flex;border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="width:132px;flex:none;background:var(--bg-soft);border-right:1px solid var(--border-light);padding:10px 8px;display:flex;flex-direction:column;gap:2px">\n        <div style="display:flex;align-items:center;gap:6px;padding:0 10px 8px;font-size:12px;font-weight:700"><span style="width:16px;height:16px;border-radius:5px;background:var(--brand);color:var(--on-brand);display:inline-flex;align-items:center;justify-content:center;font-size:12px">云</span>云帆后台</div>\n        <span class="menu-sc-item on">▦ 仪表盘</span>\n        <span class="menu-sc-item">▤ 项目管理</span>\n        <span class="menu-sc-item">✉ 消息中心<i class="menu-sc-badge">3</i></span>\n        <span class="menu-sc-item">⚙ 系统设置</span>\n      </div>\n      <div style="flex:1;min-width:0;padding:12px 14px;display:flex;flex-direction:column;gap:8px">\n        <b style="font-size:13px">数据概览</b>\n        <div style="display:flex;gap:8px">\n          <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:7px 10px"><div style="font-size:12px;color:var(--text-3)">今日访问</div><div style="font-size:14px;font-weight:700">12,483</div></div>\n          <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:7px 10px"><div style="font-size:12px;color:var(--text-3)">新增用户</div><div style="font-size:14px;font-weight:700">356</div></div>\n        </div>\n        <i class="mk-line" style="width:88%"></i><i class="mk-line" style="width:64%"></i>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:16px;padding:11px 16px;border-bottom:1px solid var(--border-light)">\n        <b style="font-size:13px">◆ Museon</b>\n        <span style="font-size:12px;color:var(--brand);font-weight:600">首页</span>\n        <span style="font-size:12px;color:var(--text-2)">产品</span>\n        <span style="font-size:12px;color:var(--text-2)">文档</span>\n        <span style="font-size:12px;color:var(--text-2)">定价</span>\n        <span style="flex:1"></span>\n        <button class="btn btn-outline" style="padding:4px 12px;font-size:12px">登录</button>\n        <button class="btn btn-primary" style="padding:4px 12px;font-size:12px">免费试用</button>\n      </div>\n      <div style="padding:14px 16px;display:flex;flex-direction:column;gap:7px;align-items:flex-start">\n        <b style="font-size:14px">让团队协作更清楚</b>\n        <i class="mk-line" style="width:72%"></i>\n        <i class="mk-line" style="width:52%"></i>\n      </div>\n    </div>',
    '<div style="display:flex;border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="width:136px;flex:none;border-right:1px solid var(--border-light);padding:10px 8px;display:flex;flex-direction:column;gap:2px">\n        <div style="font-size:12px;color:var(--text-3);padding:2px 10px">开发指南</div>\n        <span class="menu-sc-item">快速开始</span>\n        <span class="menu-sc-item on">安装与配置</span>\n        <div style="font-size:12px;color:var(--text-3);padding:6px 10px 2px">核心概念</div>\n        <span class="menu-sc-item">组件模型</span>\n        <span class="menu-sc-item">状态管理</span>\n        <span class="menu-sc-item">样式方案</span>\n      </div>\n      <div style="flex:1;min-width:0;padding:12px 14px;display:flex;flex-direction:column;gap:7px">\n        <b style="font-size:13px">安装与配置</b>\n        <i class="mk-line" style="width:92%"></i><i class="mk-line" style="width:66%"></i>\n        <div style="background:var(--bg-soft);border-radius:6px;padding:7px 10px;font-size:12px;color:var(--text-2);font-family:monospace">npm install museon-ui</div>\n        <i class="mk-line" style="width:78%"></i>\n      </div>\n    </div>',
    '<div style="position:relative;height:150px;border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--bg-soft)">\n      <div style="padding:10px 12px;display:flex;flex-direction:column;gap:8px">\n        <div style="display:flex;align-items:center;gap:10px"><span style="width:16px;height:2px;background:var(--text-2);border-radius:2px;box-shadow:0 5px 0 var(--text-2),0 -5px 0 var(--text-2)"></span><b style="font-size:12px">商城首页</b></div>\n        <i class="mk-line" style="width:84%"></i><i class="mk-line" style="width:58%"></i>\n      </div>\n      <div style="position:absolute;inset:0;background:rgba(29,33,41,.35)"></div>\n      <div style="position:absolute;left:0;top:0;bottom:0;width:150px;background:var(--bg);padding:10px 8px;display:flex;flex-direction:column;gap:2px;box-shadow:var(--shadow-float)">\n        <div style="display:flex;align-items:center;gap:8px;padding:0 10px 8px">\n          <img src="/assets/avatar-fox.png" style="width:26px;height:26px;border-radius:50%" alt="">\n          <b style="font-size:12px">林小狐</b>\n        </div>\n        <span class="menu-sc-item on">🏠 首页</span>\n        <span class="menu-sc-item">🛒 我的订单</span>\n        <span class="menu-sc-item">⭐ 收藏夹</span>\n        <span class="menu-sc-item">⚙ 设置</span>\n      </div>\n    </div>',
  ],
  anatomy: {
    demo: '<div class="ap" data-ap="root" style="width:220px"><div class="menu-demo">\n      <div class="ap" data-ap="item"><span class="menu-demo-item on"><span class="ap" data-ap="icon"><span class="menu-demo-ico">▦</span></span>仪表盘<span class="ap" data-ap="badge"><span class="menu-badge">3</span></span></span></div>\n      <span class="menu-demo-item"><span class="menu-demo-ico">▤</span>项目</span>\n      <span class="menu-demo-item"><span class="menu-demo-ico">⚙</span>设置</span>\n    </div></div>',
    parts: [
      {
        key: "root",
        cn: "菜单容器",
        en: "Container",
        desc: "整条菜单，负责排列菜单项和管理高亮状态",
        desc_en: "The whole menu — lays out the items and tracks which one is active",
      },
      {
        key: "item",
        cn: "菜单项",
        en: "MenuItem",
        desc: "一个可点入口，点击跳转到对应页面",
        desc_en: "A clickable entry that navigates to its page",
      },
      {
        key: "icon",
        cn: "图标",
        en: "Icon",
        desc: "可选，用于辅助识别功能",
        desc_en: "Optional — helps users recognize the feature at a glance",
      },
      {
        key: "badge",
        cn: "徽标",
        en: "Badge",
        desc: "可选，提示未读数或有新内容",
        desc_en: "Optional — flags unread counts or fresh content",
      },
    ],
    demo_en:
      '<div class="ap" data-ap="root" style="width:220px"><div class="menu-demo">\n      <div class="ap" data-ap="item"><span class="menu-demo-item on"><span class="ap" data-ap="icon"><span class="menu-demo-ico">▦</span></span>Dashboard<span class="ap" data-ap="badge"><span class="menu-badge">3</span></span></span></div>\n      <span class="menu-demo-item"><span class="menu-demo-ico">▤</span>item</span>\n      <span class="menu-demo-item"><span class="menu-demo-ico">⚙</span>Settings</span>\n    </div></div>',
  },
  variants: [
    {
      cn: "水平导航",
      en: "Horizontal",
      demo: '<div class="menu-demo-h"><span class="menu-demo-item on">首页</span><span class="menu-demo-item">产品</span><span class="menu-demo-item">文档</span></div>',
      when: "入口较少且横向空间充足时，适合网站顶栏",
      when_en:
        "When there are only a few navigation items and enough horizontal space for a top bar.",
      demo_en:
        '<div class="menu-demo-h"><span class="menu-demo-item on">Home</span><span class="menu-demo-item">Products</span><span class="menu-demo-item">Documents</span></div>',
    },
    {
      cn: "侧边导航",
      en: "Vertical",
      demo: '<div class="menu-demo"><span class="menu-demo-item on"><span class="menu-demo-ico">▦</span>仪表盘</span><span class="menu-demo-item"><span class="menu-demo-ico">▤</span>项目</span><span class="menu-demo-item"><span class="menu-demo-ico">⚙</span>设置</span></div>',
      when: "功能较多并需要持续显示分组时",
      when_en: "When there are many functions that need to stay visibly grouped",
      demo_en:
        '<div class="menu-demo"><span class="menu-demo-item on"><span class="menu-demo-ico">▦</span>Dashboard</span><span class="menu-demo-item"><span class="menu-demo-ico">▤</span>Project</span><span class="menu-demo-item"><span class="menu-demo-ico">⚙</span>Settings</span></div>',
    },
    {
      cn: "收起态",
      en: "Collapsed",
      demo: '<div class="menu-demo menu-mini"><span class="menu-demo-item on"><span class="menu-demo-ico">▦</span></span><span class="menu-demo-item"><span class="menu-demo-ico">▤</span></span><span class="menu-demo-item"><span class="menu-demo-ico">⚙</span></span></div>',
      when: "内容区宽度不足时，可收起为图标导航",
      when_en: "When the content area is too narrow, collapse it to icon-only navigation.",
      demo_en:
        '<div class="menu-demo menu-mini"><span class="menu-demo-item on"><span class="menu-demo-ico">▦</span></span><span class="menu-demo-item"><span class="menu-demo-ico">▤</span></span><span class="menu-demo-item"><span class="menu-demo-ico">⚙</span></span></div>',
    },
  ],
  en: {
    quote: "There are too many features now. Add a menu so people can find their way around.",
    tagline: "Help people move between the main sections of a product",
    desc: "A menu groups destinations and makes the current location visible. Keep labels consistent, group related items, and avoid making the hierarchy deeper than the product requires. Actions such as sign out should be distinguished from navigation links.",
    scenes: ["App sidebar", "Account menu", "Workspace navigation", "Mobile menu"],
    demo: '<div class="menu-demo">\n    <span class="menu-demo-item on"><span class="menu-demo-ico">▦</span>Dashboard</span>\n    <span class="menu-demo-item"><span class="menu-demo-ico">▤</span>item</span>\n    <span class="menu-demo-item"><span class="menu-demo-ico">✉</span>Message<span class="menu-badge">3</span></span>\n  </div>',
    demoDetail:
      '<div class="menu-detail">\n    <div class="menu-demo-h">\n      <span class="menu-demo-item on">Home</span><span class="menu-demo-item">Products</span><span class="menu-demo-item">Documentation</span><span class="menu-demo-item">Pricing</span>\n    </div>\n    <div class="menu-detail-body">\n      <div class="menu-demo">\n        <span class="menu-demo-item on"><span class="menu-demo-ico">▦</span>Dashboard</span>\n        <span class="menu-demo-item"><span class="menu-demo-ico">▤</span>item</span>\n        <span class="menu-demo-item"><span class="menu-demo-ico">✉</span>Message<span class="menu-badge">3</span></span>\n        <span class="menu-demo-item"><span class="menu-demo-ico">⚙</span>Settings</span>\n      </div>\n      <div class="menu-detail-content">\n        <i class="menu-line" style="width:60%"></i>\n        <i class="menu-line" style="width:88%"></i>\n        <i class="menu-line" style="width:72%"></i>\n      </div>\n    </div>\n  </div>',
    sceneUI: [
      '<div style="display:flex;border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="width:132px;flex:none;background:var(--bg-soft);border-right:1px solid var(--border-light);padding:10px 8px;display:flex;flex-direction:column;gap:2px">\n        <div style="display:flex;align-items:center;gap:6px;padding:0 10px 8px;font-size:12px;font-weight:700"><span style="width:16px;height:16px;border-radius:5px;background:var(--brand);color:var(--on-brand);display:inline-flex;align-items:center;justify-content:center;font-size:12px">Yun</span>Yunfan Backstage</div>\n        <span class="menu-sc-item on">▦ Dashboard</span>\n        <span class="menu-sc-item">▤ Project Management</span>\n        <span class="menu-sc-item">✉ Message Center<i class="menu-sc-badge">3</i></span>\n        <span class="menu-sc-item">⚙ System Settings</span>\n      </div>\n      <div style="flex:1;min-width:0;padding:12px 14px;display:flex;flex-direction:column;gap:8px">\n        <b style="font-size:13px">Data Overview</b>\n        <div style="display:flex;gap:8px">\n          <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:7px 10px"><div style="font-size:12px;color:var(--text-3)">Visit today</div><div style="font-size:14px;font-weight:700">12,483</div></div>\n          <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:7px 10px"><div style="font-size:12px;color:var(--text-3)">New user</div><div style="font-size:14px;font-weight:700">356</div></div>\n        </div>\n        <i class="mk-line" style="width:88%"></i><i class="mk-line" style="width:64%"></i>\n      </div>\n    </div>',
      '<div style="border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:16px;padding:11px 16px;border-bottom:1px solid var(--border-light)">\n        <b style="font-size:13px">◆ Museon</b>\n        <span style="font-size:12px;color:var(--brand);font-weight:600">Homepage</span>\n        <span style="font-size:12px;color:var(--text-2)">Product</span>\n        <span style="font-size:12px;color:var(--text-2)">Documentation</span>\n        <span style="font-size:12px;color:var(--text-2)">Pricing</span>\n        <span style="flex:1"></span>\n        <button class="btn btn-outline" style="padding:4px 12px;font-size:12px">Log in</button>\n        <button class="btn btn-primary" style="padding:4px 12px;font-size:12px">Free trial</button>\n      </div>\n      <div style="padding:14px 16px;display:flex;flex-direction:column;gap:7px;align-items:flex-start">\n        <b style="font-size:14px">Make team collaboration clearer</b>\n        <i class="mk-line" style="width:72%"></i>\n        <i class="mk-line" style="width:52%"></i>\n      </div>\n    </div>',
      '<div style="display:flex;border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="width:136px;flex:none;border-right:1px solid var(--border-light);padding:10px 8px;display:flex;flex-direction:column;gap:2px">\n        <div style="font-size:12px;color:var(--text-3);padding:2px 10px">Development Guide</div>\n        <span class="menu-sc-item">Quick Start</span>\n        <span class="menu-sc-item on">Installation and configuration</span>\n        <div style="font-size:12px;color:var(--text-3);padding:6px 10px 2px">Core concept</div>\n        <span class="menu-sc-item">Component model</span>\n        <span class="menu-sc-item">Status management</span>\n        <span class="menu-sc-item">Style scheme</span>\n      </div>\n      <div style="flex:1;min-width:0;padding:12px 14px;display:flex;flex-direction:column;gap:7px">\n        <b style="font-size:13px">Installation and configuration</b>\n        <i class="mk-line" style="width:92%"></i><i class="mk-line" style="width:66%"></i>\n        <div style="background:var(--bg-soft);border-radius:6px;padding:7px 10px;font-size:12px;color:var(--text-2);font-family:monospace">npm install museon-ui</div>\n        <i class="mk-line" style="width:78%"></i>\n      </div>\n    </div>',
      '<div style="position:relative;height:150px;border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--bg-soft)">\n      <div style="padding:10px 12px;display:flex;flex-direction:column;gap:8px">\n        <div style="display:flex;align-items:center;gap:10px"><span style="width:16px;height:2px;background:var(--text-2);border-radius:2px;box-shadow:0 5px 0 var(--text-2),0 -5px 0 var(--text-2)"></span><b style="font-size:12px">Mall homepage</b></div>\n        <i class="mk-line" style="width:84%"></i><i class="mk-line" style="width:58%"></i>\n      </div>\n      <div style="position:absolute;inset:0;background:rgba(29,33,41,.35)"></div>\n      <div style="position:absolute;left:0;top:0;bottom:0;width:150px;background:var(--bg);padding:10px 8px;display:flex;flex-direction:column;gap:2px;box-shadow:var(--shadow-float)">\n        <div style="display:flex;align-items:center;gap:8px;padding:0 10px 8px">\n          <img src="/assets/avatar-fox.png" style="width:26px;height:26px;border-radius:50%" alt="">\n          <b style="font-size:12px">Alex Chen</b>\n        </div>\n        <span class="menu-sc-item on">🏠 Home</span>\n        <span class="menu-sc-item">🛒 My order</span>\n        <span class="menu-sc-item">⭐ Favorites</span>\n        <span class="menu-sc-item">⚙ Settings</span>\n      </div>\n    </div>',
    ],
    variants: [
      {
        when: "When there are only a few navigation items and enough horizontal space for a top bar.",
        demo: '<div class="menu-demo-h"><span class="menu-demo-item on">Home</span><span class="menu-demo-item">Products</span><span class="menu-demo-item">Documents</span></div>',
      },
      {
        when: "When there are many functions that need to stay visibly grouped",
        demo: '<div class="menu-demo"><span class="menu-demo-item on"><span class="menu-demo-ico">▦</span>Dashboard</span><span class="menu-demo-item"><span class="menu-demo-ico">▤</span>Project</span><span class="menu-demo-item"><span class="menu-demo-ico">⚙</span>Settings</span></div>',
      },
      {
        when: "When the content area is too narrow, collapse it to icon-only navigation.",
        demo: '<div class="menu-demo menu-mini"><span class="menu-demo-item on"><span class="menu-demo-ico">▦</span></span><span class="menu-demo-item"><span class="menu-demo-ico">▤</span></span><span class="menu-demo-item"><span class="menu-demo-ico">⚙</span></span></div>',
      },
    ],
    use: [
      {
        t: "Primary product navigation",
        m: "menu-top",
      },
      {
        t: "A compact group of destinations",
        m: "menu-side",
      },
      {
        t: "Nested sections with a real hierarchy",
        m: "menu-sub",
      },
      {
        t: "Account or workspace navigation",
        m: "menu-active",
      },
    ],
    dont: [
      {
        t: "Mix unrelated actions and destinations without distinction",
        m: "menu-as-tabs",
        bad: true,
      },
      {
        t: "Create deep nesting for a simple site",
        m: "menu-crowded",
        bad: true,
      },
      {
        t: "Hide the active location",
        m: "menu-action",
        bad: true,
      },
      {
        t: "Rename the same destination in different menus",
        m: "menu-simple",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<div style="display:flex;border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="width:132px;flex:none;background:var(--bg-soft);border-right:1px solid var(--border-light);padding:10px 8px;display:flex;flex-direction:column;gap:2px">\n        <div style="display:flex;align-items:center;gap:6px;padding:0 10px 8px;font-size:12px;font-weight:700"><span style="width:16px;height:16px;border-radius:5px;background:var(--brand);color:var(--on-brand);display:inline-flex;align-items:center;justify-content:center;font-size:12px">Yun</span>Yunfan Backstage</div>\n        <span class="menu-sc-item on">▦ Dashboard</span>\n        <span class="menu-sc-item">▤ Project Management</span>\n        <span class="menu-sc-item">✉ Message Center<i class="menu-sc-badge">3</i></span>\n        <span class="menu-sc-item">⚙ System Settings</span>\n      </div>\n      <div style="flex:1;min-width:0;padding:12px 14px;display:flex;flex-direction:column;gap:8px">\n        <b style="font-size:13px">Data Overview</b>\n        <div style="display:flex;gap:8px">\n          <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:7px 10px"><div style="font-size:12px;color:var(--text-3)">Visit today</div><div style="font-size:14px;font-weight:700">12,483</div></div>\n          <div style="flex:1;border:1px solid var(--border-light);border-radius:8px;padding:7px 10px"><div style="font-size:12px;color:var(--text-3)">New user</div><div style="font-size:14px;font-weight:700">356</div></div>\n        </div>\n        <i class="mk-line" style="width:88%"></i><i class="mk-line" style="width:64%"></i>\n      </div>\n    </div>',
    '<div style="border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="display:flex;align-items:center;gap:16px;padding:11px 16px;border-bottom:1px solid var(--border-light)">\n        <b style="font-size:13px">◆ Museon</b>\n        <span style="font-size:12px;color:var(--brand);font-weight:600">Homepage</span>\n        <span style="font-size:12px;color:var(--text-2)">Product</span>\n        <span style="font-size:12px;color:var(--text-2)">Documentation</span>\n        <span style="font-size:12px;color:var(--text-2)">Pricing</span>\n        <span style="flex:1"></span>\n        <button class="btn btn-outline" style="padding:4px 12px;font-size:12px">Log in</button>\n        <button class="btn btn-primary" style="padding:4px 12px;font-size:12px">Free trial</button>\n      </div>\n      <div style="padding:14px 16px;display:flex;flex-direction:column;gap:7px;align-items:flex-start">\n        <b style="font-size:14px">Make team collaboration clearer</b>\n        <i class="mk-line" style="width:72%"></i>\n        <i class="mk-line" style="width:52%"></i>\n      </div>\n    </div>',
    '<div style="display:flex;border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--bg);box-shadow:var(--shadow-card)">\n      <div style="width:136px;flex:none;border-right:1px solid var(--border-light);padding:10px 8px;display:flex;flex-direction:column;gap:2px">\n        <div style="font-size:12px;color:var(--text-3);padding:2px 10px">Development Guide</div>\n        <span class="menu-sc-item">Quick Start</span>\n        <span class="menu-sc-item on">Installation and configuration</span>\n        <div style="font-size:12px;color:var(--text-3);padding:6px 10px 2px">Core concept</div>\n        <span class="menu-sc-item">Component model</span>\n        <span class="menu-sc-item">Status management</span>\n        <span class="menu-sc-item">Style scheme</span>\n      </div>\n      <div style="flex:1;min-width:0;padding:12px 14px;display:flex;flex-direction:column;gap:7px">\n        <b style="font-size:13px">Installation and configuration</b>\n        <i class="mk-line" style="width:92%"></i><i class="mk-line" style="width:66%"></i>\n        <div style="background:var(--bg-soft);border-radius:6px;padding:7px 10px;font-size:12px;color:var(--text-2);font-family:monospace">npm install museon-ui</div>\n        <i class="mk-line" style="width:78%"></i>\n      </div>\n    </div>',
    '<div style="position:relative;height:150px;border:1px solid var(--border);border-radius:10px;overflow:hidden;background:var(--bg-soft)">\n      <div style="padding:10px 12px;display:flex;flex-direction:column;gap:8px">\n        <div style="display:flex;align-items:center;gap:10px"><span style="width:16px;height:2px;background:var(--text-2);border-radius:2px;box-shadow:0 5px 0 var(--text-2),0 -5px 0 var(--text-2)"></span><b style="font-size:12px">Mall homepage</b></div>\n        <i class="mk-line" style="width:84%"></i><i class="mk-line" style="width:58%"></i>\n      </div>\n      <div style="position:absolute;inset:0;background:rgba(29,33,41,.35)"></div>\n      <div style="position:absolute;left:0;top:0;bottom:0;width:150px;background:var(--bg);padding:10px 8px;display:flex;flex-direction:column;gap:2px;box-shadow:var(--shadow-float)">\n        <div style="display:flex;align-items:center;gap:8px;padding:0 10px 8px">\n          <img src="/assets/avatar-fox.png" style="width:26px;height:26px;border-radius:50%" alt="">\n          <b style="font-size:12px">Alex Chen</b>\n        </div>\n        <span class="menu-sc-item on">🏠 Home</span>\n        <span class="menu-sc-item">🛒 My order</span>\n        <span class="menu-sc-item">⭐ Favorites</span>\n        <span class="menu-sc-item">⚙ Settings</span>\n      </div>\n    </div>',
  ],
});
