import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "css",
  name: "CSS",
  cn: "CSS",
  cat: "网页基础",
  aliases: ["层叠样式表", "Cascading Style Sheets"],
  tagline: "CSS 是用规则描述网页外观、布局和不同空间下变化方式的样式语言。",
  desc: "例如 HTML 已经有按钮，但按钮仍是灰色或在手机上挤出页面时，浏览器会根据 CSS 选择器匹配规则，并按优先级和书写顺序算出最终样式。CSS 负责呈现，不负责按钮点击后的业务逻辑。",
  quote: "按钮能点但颜色一直是灰色，帮我找出是哪条样式把主题色覆盖了。",
  references: [
    {
      title: "CSS 基础样式",
      title_en: "CSS styling basics",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics",
    },
    {
      title: "CSS 层叠与继承",
      title_en: "CSS cascading and inheritance",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade",
    },
  ],
  learning: {
    assumes: "看过一个网页的 HTML，也遇到过页面结构正确但颜色、间距或布局不对的情况。",
    outcome:
      "能根据页面现象检查 CSS 命中规则和最终计算值，区分样式问题与 HTML 结构、JavaScript 行为问题。",
  },
  lessonPractice: {
    title: "主按钮可以点击，但页面上仍显示灰色。下一步最应该检查什么？",
    options: [
      {
        id: "computed-style",
        label: "检查按钮命中的 CSS 规则和 Computed 最终颜色，找出覆盖来源",
        correct: true,
        feedback: "对。按钮行为已经存在，先看匹配和覆盖后的最终值，才能知道主题色在哪一步被替换。",
      },
      {
        id: "rewrite-click",
        label: "重写按钮的点击事件，让点击动作顺便设置主题色",
        correct: false,
        feedback:
          "点击逻辑和静态颜色是两件事；改事件可能掩盖 CSS 覆盖问题，还会让颜色依赖一次点击。",
      },
      {
        id: "replace-element",
        label: "把按钮换成另一个 HTML 元素，期待浏览器自动使用主题色",
        correct: false,
        feedback: "更换元素不会自动解决样式规则冲突；应先确认选择器是否命中以及哪条声明胜出。",
      },
    ],
    en: {
      title:
        "The primary button is clickable, but it still appears gray. What should you inspect first?",
      options: [
        {
          id: "computed-style",
          label: "Inspect the button's matched CSS rules and computed color to find the override",
          correct: true,
          feedback:
            "Correct. The button behavior already exists, so inspect matching and the final value to find where the theme color was replaced.",
        },
        {
          id: "rewrite-click",
          label: "Rewrite the click handler so the click also sets the theme color",
          correct: false,
          feedback:
            "Click behavior and a static color are separate. This can hide the CSS conflict and make the color depend on one click.",
        },
        {
          id: "replace-element",
          label:
            "Replace the button with another HTML element and expect the theme color automatically",
          correct: false,
          feedback:
            "Changing the element does not resolve a stylesheet conflict. Check selector matching and which declaration wins first.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查这个主按钮命中的 CSS 规则和最终 computed style，找出灰色声明覆盖主题色的来源。保留 HTML 结构和点击逻辑，只修正样式，并在桌面和 390px 宽度分别验收颜色、布局和是否溢出。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Inspect the CSS rules matched by this primary button and its final computed style. Find which gray declaration overrides the theme color. Preserve the HTML structure and click behavior, fix only the styling, and verify the color, layout, and overflow at desktop and 390px widths.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-css-card"><span>HTML 按钮</span><i>+ CSS 规则</i><strong>Computed：蓝色</strong></div>',
  modules: [
    {
      type: "concept-visual",
      title: "两条 CSS 规则怎样决定按钮的最终颜色",
      visualKind: "css",
    },
    {
      type: "plain-explanation",
      title: "浏览器怎样算出最终样式",
      items: [
        {
          title: "先看哪些规则匹配",
          text: '选择器决定一条规则是否作用于这个元素。AI 常在标签上写 class="card" 或 className="card"，CSS 里的 .card 就用来匹配它；像 Tailwind 则是直接把 p-4、flex 等原子类名写在标签上，每个类名对应一条具体样式规则。',
        },
        {
          title: "再看哪条声明胜出",
          text: "匹配范围、优先级和书写顺序共同影响结果。开发者工具里的 Styles 和 Computed 面板能显示被覆盖的声明与最后生效的值。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "CSS 负责外观、布局和响应式变化；HTML 负责内容结构，JavaScript 负责交互行为。Flex、Grid 和盒模型是 CSS 中的具体布局概念，不需要把整套布局教程重复放在这里。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["box-model", "responsive-design"],
    },
  ],
  en: {
    quote:
      "The button works, but its color stays gray. Help me find which style is overriding the theme color.",
    tagline:
      "CSS is a style language that describes a web page's appearance, layout, and changes across available space.",
    desc: "For example, HTML may already contain a button while the button is still gray or overflows on a phone. The browser matches CSS rules and calculates a final style from their priority and order. CSS controls presentation; it does not implement the business logic that runs after a click.",
    learning: {
      assumes:
        "You have seen a page's HTML and encountered a page whose structure is right but whose color, spacing, or layout is wrong.",
      outcome:
        "You can inspect matched CSS rules and final computed values from a visible symptom, and distinguish styling from HTML structure or JavaScript behavior.",
    },
    lessonPractice: {
      title:
        "The primary button is clickable, but it still appears gray. What should you inspect first?",
      options: [
        {
          id: "computed-style",
          label: "Inspect the button's matched CSS rules and computed color to find the override",
          correct: true,
          feedback:
            "Correct. The button behavior already exists, so inspect matching and the final value to find where the theme color was replaced.",
        },
        {
          id: "rewrite-click",
          label: "Rewrite the click handler so the click also sets the theme color",
          correct: false,
          feedback:
            "Click behavior and a static color are separate. This can hide the CSS conflict and make the color depend on one click.",
        },
        {
          id: "replace-element",
          label:
            "Replace the button with another HTML element and expect the theme color automatically",
          correct: false,
          feedback:
            "Changing the element does not resolve a stylesheet conflict. Check selector matching and which declaration wins first.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Inspect the CSS rules matched by this primary button and its final computed style. Find which gray declaration overrides the theme color. Preserve the HTML structure and click behavior, fix only the styling, and verify the color, layout, and overflow at desktop and 390px widths.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How two CSS rules determine a button's final color",
        visualKind: "css",
      },
      {
        type: "plain-explanation",
        title: "How the browser calculates the final style",
        items: [
          {
            title: "First check which rules match",
            text: 'A selector decides whether a rule applies to an element. AI often generates code with classes like class="card" or utility classes like p-4 and flex in Tailwind, where each class matches specific style rules.',
          },
          {
            title: "Then see which declaration wins",
            text: "Matching scope, priority, and source order all affect the result. DevTools Styles and Computed panels show crossed-out declarations and the final value.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "CSS controls appearance, layout, and responsive changes; HTML controls content structure, and JavaScript controls interaction behavior. Flex, Grid, and the box model are specific CSS layout concepts, not a second full course here.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["box-model", "responsive-design"],
      },
    ],
    demo: '<div class="wf-card wf-css-card"><span>HTML button</span><i>+ CSS rules</i><strong>Computed style → blue</strong></div>',
    distinctions: [
      {
        targetId: "html",
        label: "HTML",
        text: "{c:html} describes what the page contains and how it is structured; {c:css} describes how that structure looks and lays out.",
      },
      {
        targetId: "javascript",
        label: "JavaScript",
        text: "{c:css} changes presentation; {c:javascript} responds to actions and changes behavior or data.",
      },
    ],
  },
  distinctions: [
    {
      targetId: "html",
      label: "HTML",
      text: "{c:html} 描述页面包含什么以及怎样组织；{c:css} 描述这些结构怎样显示和布局。",
    },
    {
      targetId: "javascript",
      label: "JavaScript",
      text: "{c:css} 改变呈现；{c:javascript} 响应操作并改变行为或数据。",
    },
  ],
  prerequisites: ["html"],
});
