import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "responsive-design",
  name: "Responsive Design",
  cn: "响应式设计",
  cat: "页面布局",
  quote: "手机宽度下把三列改成一列，桌面的导航和卡片布局保持不变。",
  aliases: [
    "响应式",
    "自适应布局",
    "CSS Media Query",
    "媒体查询",
    "响应式网页设计",
    "自适应设计",
    "Responsive Web Design",
    "断点",
    "Breakpoint",
    "像素断点",
  ],
  tagline: "响应式设计是让同一界面根据可用空间和设备能力调整布局与交互的设计方法。",
  desc: "例如 1440px 宽度显示三列卡片和完整导航，390px 宽度改为一列、放大触控目标并折叠次要导航。断点和媒体查询是常见实现手段；目标不是把桌面页面等比例缩小，而是让任务仍可读、可点、可完成。",
  references: [
    {
      title: "媒体查询",
      title_en: "Media queries",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Media_queries",
    },
  ],
  learning: {
    assumes: "在手机和电脑上打开过同一网站。",
    outcome: "能提出一个具体屏幕宽度下的布局目标，并在桌面和手机宽度分别验收阅读、点击和溢出。",
  },
  lessonPractice: {
    title: "三列商品卡放到手机上以后，文字和按钮都挤在一起。应该先怎样调整？",
    options: [
      {
        id: "reflow",
        label: "改成单列或更少列，再检查文字和按钮是否容易使用",
        correct: true,
        feedback: "对。响应式先保证当前任务能完成，再决定是否保留所有桌面排列。",
      },
      {
        id: "scale",
        label: "把桌面页面整体缩小，继续保留三列",
        correct: false,
        feedback: "比例缩小会使文字和触控目标难用，不能保证手机上的任务可完成。",
      },
      {
        id: "hide-main",
        label: "保持三列宽度，改成横向滑动，让用户左右拖动浏览商品",
        correct: false,
        feedback:
          "横向滑动会隐藏后面的商品，也增加逐项比较成本。常规商品列表应先减少列数，保证内容和购买操作可见。",
      },
    ],
    en: {
      title:
        "Three desktop product-card columns make text cramped and buttons too small at 390px. What change should be proposed first?",
      options: [
        {
          id: "reflow",
          label:
            "Use one or fewer columns at mobile width and check that title, price, and button remain readable and tappable",
          correct: true,
          feedback:
            "Correct. Responsive work preserves the ability to complete the current task before preserving every desktop arrangement.",
        },
        {
          id: "scale",
          label:
            "Scale down the entire desktop page proportionally; three columns must stay unchanged",
          correct: false,
          feedback:
            "Scaling makes text and touch targets unusable and does not ensure a mobile task can be completed.",
        },
        {
          id: "hide-main",
          label: "Hide the title and purchase button, leaving only images to avoid crowding",
          correct: false,
          feedback:
            "That removes information and actions needed to buy rather than reorganizing the layout.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请在项目 CSS 中为卡片区加入 `@media (max-width: 720px)`：手机改为单列，桌面保持现有三列。改完后检查 390px 和 1440px，确认标题、价格、按钮和长文本都没有挤压或横向溢出。",
    en: {
      title: "You can say this to an AI Agent",
      text: "In the project CSS, add `@media (max-width: 720px)` for the card area: use one column on mobile while keeping the existing three columns on desktop. Check 390px and 1440px afterward and confirm titles, prices, buttons, and long text are not cramped or horizontally overflowing.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="foundation-card-visual fc-responsive">\n    <div class="fc-responsive-view desktop"><small>1440px</small><header>VibeHub　学习　搜索　关于</header><section><i></i><i></i><i></i></section></div>\n    <b>→ 重排 →</b>\n    <div class="fc-responsive-view mobile"><small>390px</small><header>VibeHub　☰</header><section><i></i><i></i><i></i></section></div>\n    <div class="fc-foot">同一内容 · 三列变一列 · 操作仍可完成</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一份内容在 1440px 和 390px 怎样重排",
      visualKind: "responsive-design",
    },
    {
      type: "plain-explanation",
      title: "响应式设计怎样保留任务",
      items: [
        {
          title: "先看空间和操作方式",
          text: "窄屏不只是更小：文字行长、触控目标、侧边栏和表格都可能需要重排，优先保留用户完成当前任务所需的信息和操作。",
        },
        {
          title: "用规则切换布局",
          text: "断点是在某个条件下切换规则的阈值，媒体查询是 CSS 表达这些条件的方式。例如把下面规则粘贴到项目 CSS：`@media (max-width: 720px) { .cards { grid-template-columns: 1fr; } }`。",
        },
        {
          title: "用浏览器模拟手机查看效果",
          text: "不需要真手机也能检查移动端布局。在 Chrome 开发者工具中，按 Cmd+Shift+M (Mac) 或 Ctrl+Shift+M (Windows) 即可切换设备模拟。你可以选择 iPhone 14 或 Samsung Galaxy 等常见手机尺寸。这是布局调整后最重要的验证步骤——在告诉 AI 你满意之前，一定要同时检查桌面端和移动端的效果。另外，Tailwind CSS 使用 sm:、md:、lg: 等响应式前缀来在不同屏幕宽度应用样式，所以当 AI 写出 md:grid-cols-3 时，它的意思是“在中等屏幕及以上使用 3 列”。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "响应式设计不等于媒体查询，也不等于只为手机做一份独立页面。媒体查询是常见技术手段；响应式的判断标准是不同空间下内容和操作是否仍可用。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["top-nav-layout", "card-grid-layout"],
    },
  ],
  en: {
    quote:
      "At mobile width, change three columns to one while keeping the desktop navigation and card layout intact.",
    tagline:
      "Responsive design is the practice of adapting one interface's layout and interaction to available space and device capabilities.",
    desc: "At 1440px, a site may show three card columns and full navigation; at 390px, it can use one column, larger touch targets, and collapsed secondary navigation. Breakpoints and media queries are common tools. The goal is not proportional desktop shrinkage but readable, tappable, completable tasks.",
    learning: {
      assumes: "You have opened the same site on a phone and a computer.",
      outcome:
        "You can state a layout goal at a specific screen width and verify reading, tapping, and overflow at both desktop and mobile widths.",
    },
    lessonPractice: {
      title:
        "Three desktop product-card columns make text cramped and buttons too small at 390px. What change should be proposed first?",
      options: [
        {
          id: "reflow",
          label:
            "Use one or fewer columns at mobile width and check that title, price, and button remain readable and tappable",
          correct: true,
          feedback:
            "Correct. Responsive work preserves the ability to complete the current task before preserving every desktop arrangement.",
        },
        {
          id: "scale",
          label:
            "Scale down the entire desktop page proportionally; three columns must stay unchanged",
          correct: false,
          feedback:
            "Scaling makes text and touch targets unusable and does not ensure a mobile task can be completed.",
        },
        {
          id: "hide-main",
          label: "Hide the title and purchase button, leaving only images to avoid crowding",
          correct: false,
          feedback:
            "That removes information and actions needed to buy rather than reorganizing the layout.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "In the project CSS, add `@media (max-width: 720px)` for the card area: use one column on mobile while keeping the existing three columns on desktop. Check 390px and 1440px afterward and confirm titles, prices, buttons, and long text are not cramped or horizontally overflowing.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How the same content reflows at 1440px and 390px",
        visualKind: "responsive-design",
      },
      {
        type: "plain-explanation",
        title: "How responsive design preserves a task",
        items: [
          {
            title: "Start with space and interaction",
            text: "A narrow screen is not merely smaller: line length, touch targets, sidebars, and tables may need reflow. Keep the information and actions required for the current task first.",
          },
          {
            title: "Rules switch the layout",
            text: "A breakpoint is a threshold for switching rules, and a media query is CSS syntax for expressing the condition. For example, paste this into project CSS: `@media (max-width: 720px) { .cards { grid-template-columns: 1fr; } }`.",
          },
          {
            title: "Use browser to simulate mobile views",
            text: "You don't need a real phone to check mobile layout. In Chrome DevTools, press Cmd+Shift+M (Mac) or Ctrl+Shift+M (Windows) to toggle device simulation. You can select common phone sizes like iPhone 14 or Samsung Galaxy. This is the most important verification step after any layout change - always check both desktop and mobile views before telling the AI you're satisfied. Additionally, Tailwind CSS uses responsive prefixes like sm:, md:, lg: to apply styles at different screen widths, so when AI writes md:grid-cols-3, it means 'use 3 columns from medium screens and up'.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Responsive design is neither identical to media queries nor a separate page only for phones. Media queries are one common tool; the test for responsiveness is whether content and actions remain usable in different spaces.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["top-nav-layout", "card-grid-layout"],
      },
    ],
    demo: '\n  <div class="foundation-card-visual fc-responsive">\n    <div class="fc-responsive-view desktop"><small>1440px</small><header>VibeHub　Learn　Search　About</header><section><i></i><i></i><i></i></section></div>\n    <b>→ reflow →</b>\n    <div class="fc-responsive-view mobile"><small>390px</small><header>VibeHub　☰</header><section><i></i><i></i><i></i></section></div>\n    <div class="fc-foot">Same content · three columns become one · task stays usable</div>\n  </div>',
  },
  prerequisites: ["flex", "grid"],
});
