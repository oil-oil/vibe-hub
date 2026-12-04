import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "dark-mode",
  name: "Dark Mode",
  cn: "深色模式",
  cat: "外观",
  quote: "给产品加真正的深色模式，文字、边框、图表和代码块都要跟着切换。",
  tagline: "深色模式是一套可切换的深色界面主题状态，而不只是把页面背景涂黑。",
  desc: "例如用户选择深色模式或系统偏好深色时，页面的背景、文字、边框、按钮、图表和聚焦状态都换成协调且足够对比的值。它服务于不同环境和偏好；一张黑色海报或深色视觉风格并不自动构成可切换主题。",
  references: [
    {
      title: "prefers-color-scheme",
      title_en: "prefers-color-scheme",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-color-scheme",
    },
  ],
  learning: {
    assumes: "用过应用或操作系统的浅色、深色外观切换。",
    outcome: "能检查深色模式是否覆盖关键界面状态和对比度，而不是只检查背景是否变黑。",
  },
  lessonPractice: {
    title: "背景改成深灰以后，输入框边界和错误提示几乎看不见。下一步应该检查什么？",
    options: [
      {
        id: "audit-states",
        label: "检查文字、边框、错误和焦点在深色背景上是否清楚",
        correct: true,
        feedback: "对。深色模式是整套界面状态，关键操作和反馈都必须继续清楚。",
      },
      {
        id: "more-black",
        label: "复用浅色模式的边框和错误色，只反转背景与正文颜色",
        correct: false,
        feedback: "背景更黑不会自动让边界、提示和焦点可辨认，反而可能降低可读性。",
      },
      {
        id: "remove-errors",
        label: "给所有输入框统一加白色描边，错误状态继续使用同一种边框",
        correct: false,
        feedback:
          "统一白边可能让输入框可见，却抹掉普通、错误和焦点状态的差异；这些状态需要分别检查对比度。",
      },
    ],
    en: {
      title:
        "After the team changes a page background to dark gray, input borders and error messages are almost invisible. What should happen next?",
      options: [
        {
          id: "audit-states",
          label:
            "Audit text, borders, inputs, errors, focus, and charts for contrast and state in the dark theme—not only the background",
          correct: true,
          feedback:
            "Correct. Dark mode is a full interface state, so key actions and feedback must remain clear.",
        },
        {
          id: "more-black",
          label: "Make the background even blacker; no other colors need change",
          correct: false,
          feedback:
            "A darker background does not automatically make borders, feedback, and focus discernible and may reduce readability.",
        },
        {
          id: "remove-errors",
          label: "Hide error messages to make the dark page cleaner",
          correct: false,
          feedback:
            "Errors remain feedback needed to complete a task; deleting them does not solve contrast.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请实现深色模式：默认可参考系统 `prefers-color-scheme`，并提供用户切换。背景、文字、边框、输入框、错误、焦点、图表和代码块都要有对应主题值；改完后检查浅色和深色下的默认、悬停、聚焦和错误状态。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Implement dark mode: use system `prefers-color-scheme` as a possible default and provide a user switch. Give background, text, borders, inputs, errors, focus, charts, and code blocks matching theme values. Then check default, hover, focus, and error states in both light and dark modes.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="foundation-card-visual fc-dark-mode">\n    <div class="fc-theme light"><small>浅色</small><b>周末旅行</b><span>目的地　杭州</span><button>保存</button></div>\n    <i>⇄</i>\n    <div class="fc-theme dark"><small>深色</small><b>周末旅行</b><span>目的地　杭州</span><button>保存</button></div>\n    <div class="fc-foot">背景、文字、边框、焦点与错误一起切换</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "从浅色到深色时，哪些界面值必须一起变化",
      visualKind: "dark-mode",
    },
    {
      type: "plain-explanation",
      title: "深色模式是一套主题状态",
      items: [
        {
          title: "颜色关系要整体切换",
          text: "背景变深后，正文、弱提示、边框、按钮、输入框、图表和代码块都要重新检查对比与层级；不能只反转一个底色。",
        },
        {
          title: "用户偏好需要被尊重",
          text: "产品可读取系统的 `prefers-color-scheme` 作为默认，也可提供明确切换并记住用户选择。切换后焦点、悬停、选中和错误状态仍必须可辨认。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "深色模式不等于深色视觉风格。后者可能是一个固定页面的艺术选择；深色模式是与浅色模式对应、可依据系统或用户偏好切换的整套界面状态。它也不保证所有设备都会省电。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["design-token", "browser-storage"],
    },
  ],
  en: {
    quote: "Add real dark mode: text, borders, charts, and code blocks must switch with the page.",
    tagline:
      "Dark mode is a switchable dark interface theme state, not merely a page with a black background.",
    desc: "When someone chooses dark mode or their system prefers it, backgrounds, text, borders, buttons, charts, and focus states need coordinated, sufficiently contrasting values. It serves different environments and preferences. A single dark poster or visual style is not automatically a switchable theme.",
    learning: {
      assumes: "You have used light and dark appearance switching in an app or operating system.",
      outcome:
        "You can check that dark mode covers important interface states and contrast instead of only checking whether the background became black.",
    },
    lessonPractice: {
      title:
        "After the team changes a page background to dark gray, input borders and error messages are almost invisible. What should happen next?",
      options: [
        {
          id: "audit-states",
          label:
            "Audit text, borders, inputs, errors, focus, and charts for contrast and state in the dark theme—not only the background",
          correct: true,
          feedback:
            "Correct. Dark mode is a full interface state, so key actions and feedback must remain clear.",
        },
        {
          id: "more-black",
          label: "Make the background even blacker; no other colors need change",
          correct: false,
          feedback:
            "A darker background does not automatically make borders, feedback, and focus discernible and may reduce readability.",
        },
        {
          id: "remove-errors",
          label: "Hide error messages to make the dark page cleaner",
          correct: false,
          feedback:
            "Errors remain feedback needed to complete a task; deleting them does not solve contrast.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Implement dark mode: use system `prefers-color-scheme` as a possible default and provide a user switch. Give background, text, borders, inputs, errors, focus, charts, and code blocks matching theme values. Then check default, hover, focus, and error states in both light and dark modes.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Which interface values must change together from light to dark",
        visualKind: "dark-mode",
      },
      {
        type: "plain-explanation",
        title: "Dark mode is a complete theme state",
        items: [
          {
            title: "Color relationships change together",
            text: "When backgrounds become dark, body text, muted hints, borders, buttons, inputs, charts, and code blocks all need contrast and hierarchy checks. Reversing one background alone is insufficient.",
          },
          {
            title: "Respect a person's preference",
            text: "A product can use `prefers-color-scheme` as a default and offer an explicit switch that remembers a choice. Focus, hover, selected, and error states must remain distinguishable after switching.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Dark mode is not the same as a dark visual style. The latter can be a fixed artistic choice for one page; dark mode is a full set of interface states that corresponds to light mode and can follow system or user preference. It also does not guarantee lower power use on every device.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["design-token", "browser-storage"],
      },
    ],
    demo: '\n  <div class="foundation-card-visual fc-dark-mode">\n    <div class="fc-theme light"><small>Light</small><b>Weekend trip</b><span>Destination　Hangzhou</span><button>Save</button></div>\n    <i>⇄</i>\n    <div class="fc-theme dark"><small>Dark</small><b>Weekend trip</b><span>Destination　Hangzhou</span><button>Save</button></div>\n    <div class="fc-foot">Background, text, border, focus, and errors switch together</div>\n  </div>',
    distinctions: [
      {
        targetId: "style-dark-tech",
        label: "Dark tech style",
        text: "{c:dark-mode} is a product theme that can be switched or follow the system. {c:style-dark-tech} is a visual style that consistently uses dark surfaces and technology-themed graphics.",
      },
    ],
  },
  aliases: ["暗色模式", "夜间模式", "深色主题", "Dark Theme"],
  distinctions: [
    {
      targetId: "style-dark-tech",
      label: "深色科技风",
      text: "{c:dark-mode} 是产品可切换或跟随系统的功能主题；{c:style-dark-tech} 是长期使用深色背景与科技视觉元素的一种设计风格。",
    },
  ],
  prerequisites: ["state", "design-token"],
});
