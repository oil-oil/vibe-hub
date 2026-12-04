import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "information-architecture",
  name: "Information Architecture",
  cn: "信息架构",
  cat: "产品规划",
  detailKind: "technology",
  quote: "网站页面越加越多，顶部菜单塞了九个入口，用户连发票和定价都找不到，该怎么重新理顺？",
  tagline:
    "规划整个网站或应用的内容怎样分组、命名和组织成导航层级，让用户一眼知道东西在哪、自己在什么位置。",
  desc: "给 SaaS 后台规划导航时，把修改密码、邀请成员、下载发票和 API 密钥按用户寻找意图归入个人、团队、账单与开发者四组，而不是按开发顺序平铺在顶栏。清晰的信息架构让访客不用猜栏目含义，但它负责全站组织与找得到，不代替单个页面的视觉排版。",
  aliases: ["IA", "站点结构", "内容架构", "导航结构", "Site Architecture"],
  prerequisites: ["user-flow", "wireframe"],
  references: [
    {
      title: "信息架构学习指南",
      title_en: "Information Architecture: Study Guide",
      source: "Nielsen Norman Group",
      url: "https://www.nngroup.com/articles/ia-study-guide/",
    },
    {
      title: "导航与信息架构测试方法",
      title_en: "Navigation & IA Testing",
      source: "Nielsen Norman Group",
      url: "https://www.nngroup.com/articles/navigation-ia-tests/",
    },
  ],
  distinctions: [
    {
      targetId: "visual-hierarchy",
      label: "视觉层级",
      text: "{c:visual-hierarchy} 决定同一屏里先看大标题、主按钮还是次要说明；{c:information-architecture} 决定整个站点有多少栏目、页面如何分类命名以及跨页面怎么串联。",
    },
    {
      targetId: "wireframe",
      label: "线框图",
      text: "{c:wireframe} 用灰块画出单个页面里各内容块的布局位置；{c:information-architecture} 在画单页之前先确定全站目录树、归属分组和导航关系。",
    },
  ],
  learning: {
    assumes: "网站已经超过三四个页面，持续让 AI 加功能后发现导航拥挤、入口命名重叠。",
    outcome:
      "在新增页面或改导航前，能按用户寻找意图梳理互不重叠的栏目树，并用具体找入口任务验收结构是否清晰。",
  },
  lessonPractice: {
    title:
      "你的工具网站陆续加了“成员、权限、发票、改密码、方案、更新日志、API 密钥、常见问答”8 个顶栏入口，用户反馈总找不到下载发票的地方。让 AI 重构导航前，先做什么最合适？",
    options: [
      {
        id: "group-by-user-intent",
        label: "先按用户寻找意图把 8 项整理成 3–4 个互不重叠的分组，再按结构重排导航和路由",
        correct: true,
        feedback:
          "对。先理清分组边界和栏目命名，才能从根源消除重叠入口，让用户不用在多个相近标签之间反复试错。",
      },
      {
        id: "shrink-nav-font",
        label:
          "把顶栏字号调小、收紧按钮间距并允许横向滑动，让 8 个平级入口在手机和桌面都能塞进一行",
        correct: false,
        feedback:
          "缩小字号只是视觉压缩，没有解决入口过多和归类模糊的问题，用户依然要逐个猜哪里放着发票。",
      },
      {
        id: "highlight-invoice-button",
        label: "把“发票”改成醒目的主题色高亮按钮放在顶栏最右边，其余 7 个入口的名字和层级维持原样",
        correct: false,
        feedback:
          "单独高亮一个入口只能临时救火，下次再加新设置页时顶栏只会继续膨胀，结构混乱并没有解决。",
      },
    ],
    en: {
      title:
        'Your tool site now has 8 top-nav links ("Members, Roles, Invoices, Password, Plans, Changelog, API Keys, FAQ") and users struggle to find invoices. What should you do before asking AI to rebuild the nav?',
      options: [
        {
          id: "group-by-user-intent",
          label:
            "Group the 8 destinations into 3–4 mutually exclusive buckets by user intent, then update nav and routes",
          correct: true,
          feedback:
            "Correct. Clarifying group boundaries and labels first removes overlap so users know exactly where to look.",
        },
        {
          id: "shrink-nav-font",
          label:
            "Shrink the font size, tighten padding, and allow horizontal scrolling so all 8 top links fit on one row",
          correct: false,
          feedback:
            "Squeezing typography does not fix overlapping labels or reduce the guesswork of scanning 8 flat items.",
        },
        {
          id: "highlight-invoice-button",
          label:
            "Style Invoices as a bright primary button on the right while leaving the other 7 links and structure unchanged",
          correct: false,
          feedback:
            "Highlighting one link is a temporary patch; every new settings page will keep crowding the same flat bar.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "我们后台现在顶栏有 8 个平级入口，命名互相重叠。请先帮我梳理一份新的信息架构草案：按用户意图合并成不超过 4 个一级分组（工作区、团队与权限、账单与订阅、开发者），列出每个分组下的二级页面和对应路由，确认没有两个分组同时包含相似功能后再改导航代码。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Our dashboard top nav has 8 overlapping flat links. Before changing any code, propose a cleaner information architecture with at most 4 top-level groups (Workspace, Team & Access, Billing, Developer), list the sub-pages and routes under each group, and confirm no two groups cover overlapping tasks.",
    },
  },
  demo: `<div class="product-card product-card-information-architecture" style="display:grid;gap:8px;padding:10px">
  <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">
    <section style="display:grid;gap:4px;padding:7px 8px;border:1px solid var(--border);border-radius:7px;background:var(--bg-soft)">
      <strong style="color:var(--text)">工作区</strong>
      <small style="color:var(--text-3)">项目 · 模板</small>
    </section>
    <section style="display:grid;gap:4px;padding:7px 8px;border:1px solid var(--border);border-radius:7px;background:var(--brand-light)">
      <strong style="color:var(--brand)">账单</strong>
      <small style="color:var(--brand)">方案 · 发票</small>
    </section>
    <section style="display:grid;gap:4px;padding:7px 8px;border:1px solid var(--border);border-radius:7px;background:var(--bg-soft)">
      <strong style="color:var(--text)">开发者</strong>
      <small style="color:var(--text-3)">密钥 · 回调</small>
    </section>
  </div>
  <small style="text-align:center;color:var(--text-2)">同级分组互不重叠，找发票直接定位到「账单 → 发票」</small>
</div>`,
  modules: [
    {
      type: "concept-visual",
      title: "为什么入口越堆越难找，梳理信息架构后怎么一步定位",
      visualKind: "information-architecture",
    },
    {
      type: "plain-explanation",
      title: "梳理网站信息架构的三个关键判断",
      items: [
        {
          title: "按用户寻找意图归组，不按开发顺序平铺",
          text: "先列出用户常来做的事（找项目、管成员、查发票、配密钥），把属于同一意图的页面放进同一个栏目。",
        },
        {
          title: "同级栏目命名互不重叠",
          text: "如果顶栏同时出现“账号”“设置”“订单”，用户找发票时三处都想点。每个一级入口都应有清楚、互不打架的边界。",
        },
        {
          title: "用“找某个东西要几步”验收",
          text: "挑 3 到 5 个高频任务检查路径是否唯一，并确认页面标题、导航选中态和面包屑能告诉用户“我现在在哪”。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "信息架构不是把导航栏画漂亮，也不是只改一个页面里的排版。它决定的是全站内容怎么分类、取什么名字、页面层级有多深；结构先理顺，再交给 {c:navbar} 和单页布局去呈现。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["navbar", "breadcrumb", "prototype"],
    },
  ],
  en: {
    quote:
      "My site now has nine links stuffed into the top menu and users cannot even find invoices or pricing. How do I reorganize it?",
    tagline:
      "Organizing, grouping, and labeling a site or app's content and navigation hierarchy so users immediately know where things live and where they are.",
    desc: "When organizing a SaaS dashboard, grouping password changes, team invites, invoices, and API keys by user intent (Account, Team, Billing, Developer) beats piling every new page into the top bar. Good information architecture removes navigation guesswork, though it structures the site rather than designing a single screen's layout.",
    demo: `<div class="product-card product-card-information-architecture" style="display:grid;gap:8px;padding:10px">
  <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">
    <section style="display:grid;gap:4px;padding:7px 8px;border:1px solid var(--border);border-radius:7px;background:var(--bg-soft)">
      <strong style="color:var(--text)">Workspace</strong>
      <small style="color:var(--text-3)">Projects · Docs</small>
    </section>
    <section style="display:grid;gap:4px;padding:7px 8px;border:1px solid var(--border);border-radius:7px;background:var(--brand-light)">
      <strong style="color:var(--brand)">Billing</strong>
      <small style="color:var(--brand)">Plan · Invoices</small>
    </section>
    <section style="display:grid;gap:4px;padding:7px 8px;border:1px solid var(--border);border-radius:7px;background:var(--bg-soft)">
      <strong style="color:var(--text)">Developer</strong>
      <small style="color:var(--text-3)">Keys · Hooks</small>
    </section>
  </div>
  <small style="text-align:center;color:var(--text-2)">Mutually exclusive groups point straight to Billing → Invoices</small>
</div>`,
    learning: {
      assumes:
        "Your site has grown past a few pages and adding features with AI has left the navigation crowded with overlapping links.",
      outcome:
        "Organize pages into mutually exclusive groups by user intent before editing navigation, and verify findability with concrete lookup tasks.",
    },
    distinctions: [
      {
        targetId: "visual-hierarchy",
        label: "Visual Hierarchy",
        text: "{c:visual-hierarchy} guides the eye within a single screen through size, weight, and contrast; {c:information-architecture} defines how pages and content across the whole product are grouped, labeled, and connected.",
      },
      {
        targetId: "wireframe",
        label: "Wireframe",
        text: "A {c:wireframe} sketches where blocks sit on one screen; {c:information-architecture} decides the site tree, categories, and navigation relationships before laying out individual screens.",
      },
    ],
    modules: [
      {
        type: "concept-visual",
        title: "Why flat menus cause guesswork and how clear IA fixes lookup",
        visualKind: "information-architecture",
      },
      {
        type: "plain-explanation",
        title: "Three checks for clear information architecture",
        items: [
          {
            title: "Group by user intent, not build order",
            text: "Start from what visitors come to do—manage projects, invite teammates, download invoices, create keys—and group pages around those goals.",
          },
          {
            title: "Keep sibling labels mutually exclusive",
            text: "When a top bar has Account, Settings, and Orders side by side, users have to guess where invoices live. Each top-level bucket should have a clear boundary.",
          },
          {
            title: "Verify with concrete findability tasks",
            text: "Test 3 to 5 common tasks to confirm each has one clear path, and check that page headings, active nav states, and breadcrumbs show current location.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Information architecture is not visual styling or single-page layout. It defines how the whole site is categorized, named, and nested so components like {c:navbar} and individual screens have a clear structure to present.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["navbar", "breadcrumb", "prototype"],
      },
    ],
  },
});
