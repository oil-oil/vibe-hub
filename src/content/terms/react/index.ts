import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "react",
  name: "React",
  cn: "React",
  cat: "前端框架",
  detailKind: "technology",
  tagline: "React 是把网页拆成可复用部分，并让画面跟随数据变化的工具。",
  desc: "例如商品加入购物车后，右上角数量从 2 变成 3，React 会根据新数量更新这处画面。商品是否真的保存成功、刷新后还在不在，仍取决于保存数据的服务。",
  quote: "老听人说做网页要用 React，它到底比直接写页面强在哪？",
  lessonPractice: {
    title: "购物车数量会在商品卡、顶部徽标和结算区同时出现，修改后要一起更新。怎样组织更省事？",
    options: [
      {
        id: "shared-state-components",
        label: "让多个 React 组件读取同一份状态，数量变化后统一重新显示",
        correct: true,
        feedback: "共享状态作为唯一画面依据，能避免三个位置各自维护并逐个同步。",
      },
      {
        id: "manual-dom-updates",
        label: "分别查找三个 DOM 节点，每次点击后手工修改它们的文字",
        correct: false,
        feedback: "手工同步容易遗漏新位置，也把数据来源分散在多个操作步骤里。",
      },
      {
        id: "react-persists-data",
        label: "只更新 React 状态，并假设刷新页面后购物车会自动保留",
        correct: false,
        feedback: "React 负责当前画面更新，刷新后的数据仍需要本地或服务器持久化。",
      },
    ],
    en: {
      title:
        "Cart quantity appears in a product card, top badge, and checkout summary and must update together. How should it be organized?",
      options: [
        {
          id: "shared-state-components",
          label:
            "Have multiple React components read one state and render together when quantity changes",
          correct: true,
          feedback:
            "One state becomes the view source, avoiding separate values and manual synchronization across locations.",
        },
        {
          id: "manual-dom-updates",
          label: "Find three DOM nodes and manually rewrite each one's text after every click",
          correct: false,
          feedback:
            "Manual synchronization misses new locations easily and scatters the data source across operations.",
        },
        {
          id: "react-persists-data",
          label: "Update React state and assume the cart remains after a page refresh",
          correct: false,
          feedback:
            "React updates the current view; persistence after refresh still requires local or server storage.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请让商品卡、顶部徽标和结算区从同一份购物车状态读取数量，不要逐个修改 DOM。更新后同步三个位置；另行说明持久化方案，并用刷新页面验证数据是否真正保存。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Make the product card, top badge, and checkout summary read quantity from one cart state rather than editing DOM nodes. Update all three together, define persistence separately, and refresh to verify saved data.",
    },
  },
  references: [
    {
      title: "React 入门",
      title_en: "Getting started with React",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/React_getting_started",
    },
    {
      title: "React 快速开始",
      title_en: "Quick Start",
      source: "React",
      url: "https://react.dev/learn",
    },
  ],
  aliases: ["React.js"],
  learning: {
    assumes: "知道按钮上的数字会随点击增加。",
    outcome: "能说出 React 中一次点击怎样改变当前数值，并让相关界面重新显示。",
  },
  demo: '\n  <div class="tech-card-visual tc-react">\n    <div class="tc-react-code"><code>const [count, setCount] = useState(0)</code><code>&lt;button&gt;已加入 {count} 件&lt;/button&gt;</code></div>\n    <div class="tc-react-preview"><small>帆布包　¥79</small><button>已加入 <b>1</b> 件</button><span>count: 0 → 1</span></div>\n    <div class="tc-foot">状态改变 → React 只更新相关组件</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "点加号后，为什么只更新这块？",
      visualKind: "react",
    },
    {
      type: "plain-explanation",
      title: "状态变化怎样带来局部更新",
      items: [
        {
          title: "组件是一小块可传参的界面",
          text: "按钮、卡片都可以封装为独立组件。组件通过外部传入的参数（Props，如标题、价格）决定展示内容，从而能在不同页面复用同一套界面结构。",
        },
        {
          title: "状态记住当前值",
          text: "点击把计数从 0 改成 1；状态就是这块界面此刻要显示的值。",
        },
        {
          title: "React 按新值计算界面",
          text: "React 重新计算相关组件的输出，渲染器再按需更新实际 DOM，所以按钮文字变了。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "组件更新不等于整页重新加载；是否请求服务器、保存数据或切换网址，仍由项目里的其他代码决定。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["javascript", "typescript", "nextjs", "tailwind-css", "shadcn-ui"],
    },
  ],
  en: {
    quote:
      "People keep saying to use React for websites. What's better about it than writing the page directly?",
    tagline: "A JavaScript library for building interactive interfaces from components and state",
    desc: "After an item is added to a cart, React can update the count from 2 to 3. Whether the item was actually saved and remains after a refresh still depends on backend and data storage.",
    demo: '\n  <div class="tech-card-visual tc-react">\n    <div class="tc-react-code"><code>const [count, setCount] = useState(0)</code><code>&lt;button&gt;Added {count}&lt;/button&gt;</code></div>\n    <div class="tc-react-preview"><small>Canvas bag　$12</small><button>Added <b>1</b></button><span>count: 0 → 1</span></div>\n    <div class="tc-foot">State changes → React updates the related component</div>\n  </div>',
    learning: {
      assumes: "You know a number on a button can change after a click.",
      outcome:
        "You can explain how a click changes a React value and refreshes the related interface.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why does only this part update after a click?",
        visualKind: "react",
      },
      {
        type: "plain-explanation",
        title: "How a state change updates a component",
        items: [
          {
            title: "A component is an interface piece that accepts inputs",
            text: "Buttons and cards can be separate components. Components receive external parameters (Props, like title or price) to control content, allowing the same UI structure to be reused across pages.",
          },
          {
            title: "State holds the current value",
            text: "A click changes a counter from 0 to 1; state is what this part should show now.",
          },
          {
            title: "React recalculates the view",
            text: "React recalculates the related component and the renderer updates the needed DOM.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A component update is not a full-page reload. Requests, saved data, and URL changes are handled by other project code.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["javascript", "typescript", "nextjs", "tailwind-css", "shadcn-ui"],
      },
    ],
  },
  prerequisites: ["javascript"],
});
