import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "component",
  name: "Component",
  cn: "组件",
  cat: "网页基础",
  quote: "把这个重复出现的商品区做成组件，改一个地方就能同步更新。",
  tagline: "组件是把一块可复用的界面和它负责的行为组织在一起的单元。",
  desc: "例如商品卡在首页、搜索结果和收藏页都显示图片、价格和购买按钮时，可以共用同一个组件；表单输入框也能作为组件复用。它划分的是界面责任，不等于页面里每一个小标签都必须单独成为组件。",
  references: [
    {
      title: "你的第一个组件",
      title_en: "Your First Component",
      source: "React",
      url: "https://react.dev/learn/your-first-component",
    },
  ],
  learning: {
    assumes: "见过同一类卡片或按钮在一个网站的多个位置出现。",
    outcome: "能在页面中找出应共享修改的一块界面，并把它与整页布局或一次性内容区分开。",
  },
  lessonPractice: {
    title: "三个页面都要显示同一种“活动卡片”，以后还会一起修改。怎样组织才能统一维护？",
    options: [
      {
        id: "shared-card",
        label: "做成一个可复用的活动卡片，由各页面传入内容",
        correct: true,
        feedback: "对。卡片的共同责任集中在一起，改卡片样式或行为后，三个页面会得到同一套结果。",
      },
      {
        id: "copy-markup",
        label: "在三个页面各复制一份卡片，再用全局 CSS 保持外观一致",
        correct: false,
        feedback: "复制可以暂时显示内容，但共同规则会分散，后续容易漏改或出现不一致。",
      },
      {
        id: "whole-site",
        label: "做成一个高度可配置的通用卡片，把三个页面的差异都变成参数",
        correct: false,
        feedback:
          "参数越多不代表复用越好。组件应集中稳定的共同责任；把所有差异都塞成开关，会让调用和维护同样复杂。",
      },
    ],
    en: {
      title:
        "The event page, homepage, and search page all need cards with the same rules. Which approach makes later changes consistent?",
      options: [
        {
          id: "shared-card",
          label:
            "Put the image, title, state, and click behavior in one event-card component, with each page passing its own data",
          correct: true,
          feedback:
            "Correct. The card's shared responsibility lives in one place, so a style or behavior change reaches all three pages.",
        },
        {
          id: "copy-markup",
          label: "Copy the card code into every page, then edit titles and buttons separately",
          correct: false,
          feedback:
            "It can show content initially, but shared rules become scattered and will drift or be missed later.",
        },
        {
          id: "whole-site",
          label: "Put every page and feature into one component named Website",
          correct: false,
          feedback:
            "That does not separate responsibilities. A component should make one reasonably independent part of the interface easier to understand and maintain.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把重复出现的活动卡整理成组件。首页、活动页和搜索结果都使用它，但保留各自传入的图片、标题和状态。改完后检查三个页面的卡片外观和点击行为一致。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Turn the repeated event card into a component. Use it on the home, event, and search pages while keeping each page's image, title, and state as inputs. Afterward, check that the card looks and behaves consistently on all three pages.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="foundation-card-visual fc-component">\n    <div class="fc-component-source"><small>共享组件</small><b>ProductCard</b><code>action=\"加入清单\"</code></div>\n    <div class="fc-component-pages"><span><small>首页</small><b>&lt;ProductCard /&gt;</b></span><i></i><span><small>搜索结果</small><b>&lt;ProductCard /&gt;</b></span></div>\n    <div class="fc-foot">组件改一次 → 两个页面一起更新</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一种商品卡怎样在不同页面共用",
      visualKind: "component",
    },
    {
      type: "plain-explanation",
      title: "组件负责哪一块界面",
      items: [
        {
          title: "把重复责任放在一起",
          text: "卡片的结构、样式和点击后的行为可以一起维护；价格格式或按钮文案改变时，不必在三个页面分别修改。",
        },
        {
          title: "组合后才成为完整页面",
          text: "导航、商品卡、筛选区等组件由页面按当前场景排列；同一组件可接收不同商品数据，却保持一致的交互和外观。",
        },
        {
          title: "用参数控制组件显示什么",
          text: "组件可以接收外部传入的参数（在 React 中叫 Props）来控制显示内容。例如，商品卡片组件从外部接收商品名称、价格和图片。当你告诉 AI “让这个组件接收一个 title 参数”时，你描述的就是 Props。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "组件不是框架专属概念，也不是整张页面的同义词。React、Vue 或原生网页都可以有组件；只有一次出现、没有独立责任的简单文字，不必为了复用而强行拆分。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["state", "responsive-design"],
    },
  ],
  en: {
    quote: "Turn this repeated product area into a component so one change updates every instance.",
    tagline:
      "A component is a unit that groups a reusable piece of interface with the behavior it owns.",
    desc: "For example, a product card can be shared by the home page, search results, and saved items when all show an image, price, and purchase action. An input field can also be a component. Components divide interface responsibility; not every tiny label needs to become one.",
    learning: {
      assumes:
        "You have seen the same kind of card or button appear in several places on one site.",
      outcome:
        "You can identify an interface area that should change together and distinguish it from a whole-page layout or one-off content.",
    },
    lessonPractice: {
      title:
        "The event page, homepage, and search page all need cards with the same rules. Which approach makes later changes consistent?",
      options: [
        {
          id: "shared-card",
          label:
            "Put the image, title, state, and click behavior in one event-card component, with each page passing its own data",
          correct: true,
          feedback:
            "Correct. The card's shared responsibility lives in one place, so a style or behavior change reaches all three pages.",
        },
        {
          id: "copy-markup",
          label: "Copy the card code into every page, then edit titles and buttons separately",
          correct: false,
          feedback:
            "It can show content initially, but shared rules become scattered and will drift or be missed later.",
        },
        {
          id: "whole-site",
          label: "Put every page and feature into one component named Website",
          correct: false,
          feedback:
            "That does not separate responsibilities. A component should make one reasonably independent part of the interface easier to understand and maintain.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Turn the repeated event card into a component. Use it on the home, event, and search pages while keeping each page's image, title, and state as inputs. Afterward, check that the card looks and behaves consistently on all three pages.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How one product card is shared across pages",
        visualKind: "component",
      },
      {
        type: "plain-explanation",
        title: "What a component owns",
        items: [
          {
            title: "Keep repeated responsibility together",
            text: "A card's structure, styles, and click behavior can be maintained together, so a price format or button-label change does not require edits on three pages.",
          },
          {
            title: "Pages compose components",
            text: "A page arranges navigation, cards, and filters for its current task. The same component can receive different product data while retaining consistent interaction and appearance.",
          },
          {
            title: "Control what components display with parameters",
            text: 'Components accept parameters (called Props in React) to control what they display. For example, a product card component receives product name, price, and image from the outside. When you tell AI "make this component accept a title parameter", you\'re describing Props.',
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "A component is not exclusive to a framework, nor is it another word for a whole page. React, Vue, and plain web pages can all use components. One-off plain text with no independent responsibility does not need forced extraction.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["state", "responsive-design"],
      },
    ],
    demo: '\n  <div class="foundation-card-visual fc-component">\n    <div class="fc-component-source"><small>Shared component</small><b>ProductCard</b><code>action=\"Add to list\"</code></div>\n    <div class="fc-component-pages"><span><small>Home</small><b>&lt;ProductCard /&gt;</b></span><i></i><span><small>Search results</small><b>&lt;ProductCard /&gt;</b></span></div>\n    <div class="fc-foot">One component change → both pages update</div>\n  </div>',
    distinctions: [
      {
        targetId: "state",
        label: "State",
        text: "A {c:component} defines one piece of UI structure and responsibility. {c:state} records changing information such as whether that component is open or saving.",
      },
      {
        label: "Element & Section",
        text: "An HTML element is a single tag such as `<button>` or `<img>`, and a section is one page area such as a hero or FAQ. A {c:component} is a reusable UI unit that can combine elements and be placed inside one or more sections.",
      },
    ],
  },
  aliases: ["UI 组件", "界面组件", "UI Component"],
  distinctions: [
    {
      targetId: "state",
      label: "状态",
      text: "{c:component} 划分一块界面的结构与责任；{c:state} 记录这块界面当前会变化的信息，例如是否展开、是否正在保存。",
    },
    {
      label: "元素 / 页面区块（Element / Section）",
      text: "元素指单个 HTML 标签（如 `<button>`、`<img>`），区块指页面里的一个功能分区（如首屏或常见问题）；{c:component} 是可复用的界面单元，既可以由多个元素组成，也可以放进不同区块里复用。",
    },
  ],
  prerequisites: ["html"],
});
