import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "tailwind-css",
  name: "Tailwind CSS",
  cn: "Tailwind CSS",
  cat: "CSS 与组件",
  detailKind: "technology",
  tagline: "Tailwind CSS 是用一组现成短代码直接写网页外观的工具。",
  desc: "例如 `p-6`、`rounded-xl` 和 `border` 分别表示留白、圆角和边框。短代码很多时，可按留白、文字、边框和布局分组阅读；重复组合应收进同一个可复用界面部分。",
  quote: "调个样式还要专门开 CSS 文件，能不能在写结构的地方顺手就调了？",
  references: [
    {
      title: "使用工具类设置样式",
      title_en: "Styling with utility classes",
      source: "Tailwind CSS",
      url: "https://tailwindcss.com/docs/styling-with-utility-classes",
    },
  ],
  aliases: ["Tailwind"],
  learning: {
    assumes: "见过网页中的卡片、留白和边框。",
    outcome: "能看懂几条 Tailwind 类名分别在改变卡片的留白、圆角和边框。",
  },
  lessonPractice: {
    title: "给卡片加入一段更长的说明后，文字显得拥挤，离卡片边缘很近。应该先改哪类 Tailwind 类名？",
    options: [
      {
        id: "padding",
        label: "控制内边距的 p-* 类名",
        correct: true,
        feedback: "对。内容与卡片边缘的距离由 padding 控制，p-* 正是在调整内边距。",
      },
      {
        id: "radius",
        label: "控制外边距的 m-* 类名",
        correct: false,
        feedback: "外边距会改变卡片与邻居的距离，不能增加内容与自身边缘之间的空间。",
      },
      {
        id: "border",
        label: "控制圆角的 rounded-* 类名",
        correct: false,
        feedback: "rounded-* 只改变角的形状，不会把内容从边缘推开。",
      },
    ],
    en: {
      title:
        "After adding longer copy to a card, the text feels cramped against its edges. Which Tailwind utility should you change first?",
      options: [
        {
          id: "padding",
          label: "A p-* utility that controls padding",
          correct: true,
          feedback:
            "Correct. Padding controls the space between content and the card edge, and p-* utilities change that padding.",
        },
        {
          id: "radius",
          label: "An m-* utility that controls outer margin",
          correct: false,
          feedback:
            "Outer margin changes the card’s distance from neighbors, not the space between its content and edge.",
        },
        {
          id: "border",
          label: "A rounded-* utility that controls corner radius",
          correct: false,
          feedback:
            "rounded-* changes the corner shape, not the distance between content and the edge.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请只调整这张卡片的 Tailwind 类名，让内容有足够的内边距，同时保留现有圆角和边框。不要改其他组件。改完后分别看桌面和手机尺寸，并告诉我增加或删除了哪些类名。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Adjust only this card's Tailwind classes so the content has enough padding while keeping the existing radius and border. Do not change other components. Check both desktop and mobile afterward, then tell me which classes you added or removed.",
    },
  },
  demo: '\n  <div class="tech-card-visual tc-tailwind">\n    <div class="tc-tailwind-classes"><code>p-6</code><code>rounded-xl</code><code>border</code></div>\n    <div class="tc-tailwind-rules"><span><b>p-6</b><small>内边距 24px</small></span><span><b>rounded-xl</b><small>圆角 12px</small></span><span><b>border</b><small>边框 1px</small></span></div>\n    <article><small>产品更新</small><b>新版本已经上线</b><span>查看本次更新内容</span></article>\n    <div class="tc-foot">短类名组合成同一张卡片的外观</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "一串类名，怎样变成卡片外观？",
      visualKind: "tailwind-css",
    },
    {
      type: "plain-explanation",
      title: "类名怎样变成页面样式",
      items: [
        {
          title: "直接对应 CSS 属性",
          text: "每个工具类名就像一句微型指令，直接控制留白、排版等单一属性。例如 p-4 对应内边距 1rem，text-lg 对应较大的字号。",
        },
        {
          title: "响应式前缀控制断点",
          text: "通过添加 md:、lg: 或 sm: 前缀，可以指定样式在哪些屏幕尺寸下生效，从而在 HTML 里直接完成响应式设计。",
        },
        {
          title: "状态变体控制交互",
          text: "使用 hover:、focus: 或 dark: 变体，可以让元素在特定交互或主题下改变外观，无需写复杂的选择器。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "看到很长的一串类名时，先按“留白、文字、边框、布局”分组读；重复出现的整串样式应收进组件。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["css", "responsive-design", "shadcn-ui"],
    },
  ],
  en: {
    quote:
      "Do I really have to open a separate CSS file for every style change? Can I adjust styles right where I write the markup?",
    tagline: "A utility-first CSS framework that styles elements through small class names",
    desc: "Classes such as `p-6`, `rounded-xl`, and `border` give a card padding, rounded corners, and a border. Tailwind generates CSS rules; the same CSS layout rules still explain why something overlaps or crowds.",
    demo: '\n  <div class="tech-card-visual tc-tailwind">\n    <div class="tc-tailwind-classes"><code>p-6</code><code>rounded-xl</code><code>border</code></div>\n    <div class="tc-tailwind-rules"><span><b>p-6</b><small>padding 24px</small></span><span><b>rounded-xl</b><small>radius 12px</small></span><span><b>border</b><small>border 1px</small></span></div>\n    <article><small>Product update</small><b>The new version is live</b><span>View release details</span></article>\n    <div class="tc-foot">Small utilities combine into one card’s appearance</div>\n  </div>',
    learning: {
      assumes: "You have seen cards with spacing and borders.",
      outcome:
        "You can read a few Tailwind classes and identify which change padding, corners, and borders.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How do class names become a card?",
        visualKind: "tailwind-css",
      },
      {
        type: "plain-explanation",
        title: "How classes become page styles",
        items: [
          {
            title: "Map directly to CSS properties",
            text: "Each utility class acts as a micro-instruction controlling a single property. For example, p-4 applies 1rem of padding, and text-lg sets a larger font size.",
          },
          {
            title: "Responsive prefixes control breakpoints",
            text: "By adding prefixes like md:, lg:, or sm:, you specify at which screen sizes the styles apply, doing responsive design directly in HTML.",
          },
          {
            title: "State variants handle interactions",
            text: "Using variants like hover:, focus:, or dark: allows elements to change appearance on interaction or theme change without writing complex selectors.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "When a class list is long, group it by spacing, text, borders, and layout. Repeated combinations usually belong in a component.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["css", "responsive-design", "shadcn-ui"],
      },
    ],
  },
  prerequisites: ["html", "flex", "grid"],
});
