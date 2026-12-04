import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "container-query",
  name: "Container Query",
  cn: "容器查询",
  cat: "CSS 布局",
  quote: "同一张商品卡放在主内容区横排很好看，塞进窄侧边栏就挤成一团了，但电脑屏幕明明很宽。",
  tagline:
    "让组件根据自己所在父容器的实际宽度（而不是整个浏览器窗口宽度）自动切换排版的 CSS 规则。",
  desc: "例如同一张课程卡片同时放在 760px 主内容区和 240px 侧边栏里，媒体查询 `@media` 只看整个 1280px 桌面窗口，侧栏里的卡片仍会被强行横排挤乱；给父槽位加上 `container-type: inline-size` 再配合 `@container`，卡片放到窄槽位就能自动变竖排。容器查询负责组件级自适应，不替代整页导航与大框架的视口断点。",
  aliases: ["CSS 容器查询", "@container", "container-type", "组件级响应式", "Container Queries"],
  prerequisites: ["responsive-design", "card"],
  references: [
    {
      title: "CSS 容器查询",
      title_en: "CSS container queries",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries",
    },
    {
      title: "学习 CSS 容器查询",
      title_en: "Container queries",
      source: "web.dev",
      url: "https://web.dev/learn/css/container-queries",
    },
  ],
  distinctions: [
    {
      targetId: "responsive-design",
      label: "响应式设计",
      text: "{c:responsive-design} 常用的媒体查询（`@media`）按整个浏览器视口宽度切换整页结构；{c:container-query} 按组件直接父容器的宽度切换组件内部排版。",
    },
    {
      targetId: "flex",
      label: "弹性布局",
      text: "{c:flex} 的自动换行只能让子项被动折到下一行；{c:container-query} 可以在容器变窄时主动改图幅比例、切换上下结构或调整字号层级。",
    },
  ],
  learning: {
    assumes: "知道用媒体查询按手机和电脑屏幕宽度调整页面列数。",
    outcome: "遇到同一组件在宽主栏和窄侧栏复用时，能判断该用容器查询而不是反复调高媒体查询断点。",
  },
  lessonPractice: {
    title:
      "同一张“作者卡片”在 1440px 桌面页面里同时出现在 720px 主区和 260px 侧边栏。原本写了 `@media (max-width: 640px)` 切竖排，但桌面侧栏里的卡片依然横排并把文字挤成竖条。最合适的改法是什么？",
    options: [
      {
        id: "use-container",
        label: "给卡片外层槽位声明 container-type: inline-size，改用 @container 按容器宽切换",
        feedback:
          "对。容器查询直接读取卡片当前槽位宽度：720px 主区保持横排，260px 侧栏自动变竖排，互不干扰。",
        correct: true,
      },
      {
        id: "raise-media",
        label: "把 @media 断点改成 max-width: 1600px，让所有常见桌面屏都统一改用竖排",
        feedback:
          "把视口断点调高会连带着把 720px 主区里的宽卡片也强行压成竖排，破坏原本合理的主区展示。",
        correct: false,
      },
      {
        id: "duplicate-card",
        label: "复制一份一模一样的侧栏专用卡片组件，硬编码一套独立的窄版样式来维护",
        feedback:
          "复制组件会让后续改字段、改间距时必须同步改两处，且放到可拖拽分栏或弹窗里仍会再次失灵。",
        correct: false,
      },
    ],
    en: {
      title:
        "The same Author Card appears in a 720px main column and a 260px sidebar on a 1440px desktop screen. A `@media (max-width: 640px)` rule leaves the sidebar card cramped horizontally. What is the cleanest fix?",
      options: [
        {
          id: "use-container",
          label:
            "Set container-type: inline-size on the slot wrapper and switch layout with @container",
          feedback:
            "Correct. Container queries measure each card's own slot so the 720px main card stays horizontal while the 260px sidebar card stacks cleanly.",
          correct: true,
        },
        {
          id: "raise-media",
          label: "Raise the @media breakpoint to max-width: 1600px so every desktop card stacks",
          feedback:
            "Raising the viewport breakpoint forces the spacious 720px main-column card to stack vertically as well, wasting space.",
          correct: false,
        },
        {
          id: "duplicate-card",
          label: "Clone a second sidebar-only card component with hardcoded narrow layout classes",
          feedback:
            "Duplicating components doubles maintenance when fields change and still breaks if the card is reused in a resizable pane.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "这张卡片会同时用在宽主栏和窄侧边栏里，请改用 CSS 容器查询：在卡片外层槽位声明 `container-type: inline-size`，用 `@container (min-width: 380px)` 控制横排与竖排切换，不要再靠 `@media` 屏幕断点判断。改完后在桌面宽屏下同时检查主栏（宽槽位）和侧栏（窄槽位）的排版。",
    en: {
      title: "You can say this to an AI Agent",
      text: "This card is reused in both the wide main column and the narrow sidebar. Switch it to CSS container queries: add `container-type: inline-size` on the slot wrapper and use `@container (min-width: 380px)` to toggle between stacked and horizontal layouts instead of `@media`. Verify both the wide column and narrow sidebar on desktop afterward.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="fe-mini fe-cq-mini"><div class="fe-cq-mini-slot is-narrow"><small>240px 侧栏</small><div class="fe-cq-mini-card is-col"><i class="fe-cq-mini-pic"></i><div class="fe-cq-mini-txt"><b></b><span></span><em>查看</em></div></div></div><div class="fe-cq-mini-slot is-wide"><small>500px 主栏</small><div class="fe-cq-mini-card is-row"><i class="fe-cq-mini-pic"></i><div class="fe-cq-mini-txt"><b></b><span></span><em>查看</em></div></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "桌面窗口不变时，@media 和 @container 表现有什么不同",
      visualKind: "container-query",
    },
    {
      type: "plain-explanation",
      title: "启用容器查询必须配齐的两步",
      items: [
        {
          title: "先在父级声明查询容器，再在子级写 @container",
          text: "只写 `@container` 不会生效：必须先给组件外层包裹容器设置 `container-type: inline-size`（在 Tailwind 中可加 `@container` 类）。浏览器据此单独追踪该槽位的宽度，子组件就能按槽位宽度换样式。",
        },
        {
          title: "页面骨架用 @media，可复用组件用 @container",
          text: "整页顶部导航变汉堡菜单、双栏变单栏依然用 `@media` 最直接；放到卡片网格、侧边栏、抽屉或可拖拽面板里反复复用的组件，才最适合交给 `@container`。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "不要把 container-type 加在需要靠内容撑开宽度的元素上",
      text: "给元素设置 `container-type: inline-size` 后，它的宽度必须由外部布局（如 Grid 列宽、Flex 占比或固定宽度）决定，不能指望里面的子元素反过来把它撑宽，否则会出现容器塌成 0 宽的意外。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["responsive-design", "grid", "card"],
    },
  ],
  en: {
    quote:
      "The same product card looks great in the wide main column, but gets squished inside the narrow sidebar even though the desktop screen is wide.",
    tagline:
      "A CSS rule that lets a component adapt its layout to the width of its own parent container rather than the entire browser viewport.",
    desc: "When one card lives in both a 760px main column and a 240px sidebar, `@media` only sees the 1280px desktop window and cramps the sidebar copy. Declaring `container-type: inline-size` on the slot wrapper and styling with `@container` lets the card switch between stacked and horizontal layouts automatically. Container queries complement page-level viewport breakpoints rather than replacing full-page navigation rules.",
    demo: '<div class="fe-mini fe-cq-mini"><div class="fe-cq-mini-slot is-narrow"><small>240px Sidebar</small><div class="fe-cq-mini-card is-col"><i class="fe-cq-mini-pic"></i><div class="fe-cq-mini-txt"><b></b><span></span><em>View</em></div></div></div><div class="fe-cq-mini-slot is-wide"><small>500px Main</small><div class="fe-cq-mini-card is-row"><i class="fe-cq-mini-pic"></i><div class="fe-cq-mini-txt"><b></b><span></span><em>View</em></div></div></div></div>',
    learning: {
      assumes:
        "You already use media queries to adjust column counts between desktop and mobile screens.",
      outcome:
        "Choose container queries instead of raising viewport breakpoints whenever one reusable component lives in both wide and narrow slots.",
    },
    distinctions: [
      {
        targetId: "responsive-design",
        label: "Responsive Design",
        text: "{c:responsive-design} typically uses media queries (`@media`) to change page layout by browser viewport width. {c:container-query} adapts a component's internal layout to its immediate parent slot width.",
      },
      {
        targetId: "flex",
        label: "Flex",
        text: "{c:flex} wrapping only pushes overflowing items onto a new line. {c:container-query} lets a component deliberately change media aspect ratio, layout direction, or density at a slot threshold.",
      },
    ],
    lessonPractice: {
      title:
        "The same Author Card appears in a 720px main column and a 260px sidebar on a 1440px desktop screen. A `@media (max-width: 640px)` rule leaves the sidebar card cramped horizontally. What is the cleanest fix?",
      options: [
        {
          id: "use-container",
          label:
            "Set container-type: inline-size on the slot wrapper and switch layout with @container",
          feedback:
            "Correct. Container queries measure each card's own slot so the 720px main card stays horizontal while the 260px sidebar card stacks cleanly.",
          correct: true,
        },
        {
          id: "raise-media",
          label: "Raise the @media breakpoint to max-width: 1600px so every desktop card stacks",
          feedback:
            "Raising the viewport breakpoint forces the spacious 720px main-column card to stack vertically as well, wasting space.",
          correct: false,
        },
        {
          id: "duplicate-card",
          label: "Clone a second sidebar-only card component with hardcoded narrow layout classes",
          feedback:
            "Duplicating components doubles maintenance when fields change and still breaks if the card is reused in a resizable pane.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "This card is reused in both the wide main column and the narrow sidebar. Switch it to CSS container queries: add `container-type: inline-size` on the slot wrapper and use `@container (min-width: 380px)` to toggle between stacked and horizontal layouts instead of `@media`. Verify both the wide column and narrow sidebar on desktop afterward.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How @media and @container differ on a fixed desktop viewport",
        visualKind: "container-query",
      },
      {
        type: "plain-explanation",
        title: "Two pieces required for container queries",
        items: [
          {
            title: "Declare the container parent before writing @container",
            text: "An `@container` rule does nothing until an ancestor defines `container-type: inline-size` (or `@container` in Tailwind). The browser then tracks that slot's width independently for child rules.",
          },
          {
            title: "Use @media for page chrome, @container for reusable components",
            text: "Keep `@media` for top-level page structure such as collapsing a navbar or dropping a sidebar, and use `@container` for cards, panels, and widgets dropped into arbitrary slots.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Do not set container-type on intrinsic-width wrappers",
        text: "Because `container-type: inline-size` prevents children from sizing their container's width, the container itself must receive its width from outer layout rules (like Grid tracks, Flex sizing, or width: 100%) or it can collapse to 0px.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["responsive-design", "grid", "card"],
      },
    ],
  },
});
