import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "design-token",
  name: "Design Token",
  cn: "设计令牌",
  cat: "外观",
  quote: "把主色、间距和圆角整理成设计令牌，别在每个组件里重复写一组数值。",
  tagline: "设计令牌是集中命名和复用颜色、间距、字体等设计值的变量。",
  desc: "例如把主按钮颜色命名为 `color.brand.primary`、常用间距命名为 `space.16`，组件引用名称而不是各自硬写色值和像素。改主题或统一调整时，令牌能让同一规则在网页、组件库或其他界面保持一致；它不是任意 CSS 变量的别名，也不替代设计决定本身。",
  references: [
    {
      title: "Design Tokens Format Module",
      title_en: "Design Tokens Format Module",
      source: "W3C Design Tokens Community Group",
      url: "https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/",
    },
  ],
  learning: {
    assumes: "见过多个页面使用同一种品牌色、间距或圆角。",
    outcome:
      "能把重复的设计值提炼为有语义的共享令牌，并判断何时应新增令牌而不是给单个页面随意硬编码。",
  },
  lessonPractice: {
    title: "三个页面的主按钮都要换成新的品牌色。怎样修改更不容易遗漏？",
    options: [
      {
        id: "shared-token",
        label: "让按钮共用一个命名颜色，只修改这个颜色的值",
        correct: true,
        feedback: "对。共同设计决定有一个来源，改品牌色时不会遗漏分散写死的值。",
      },
      {
        id: "replace-literals",
        label: "在每个组件里分别查找并替换色值",
        correct: false,
        feedback: "短期可行，但相同蓝色可能有不同含义，也容易漏掉某个组件或状态。",
      },
      {
        id: "one-off-token",
        label: "为三个页面分别创建一份按钮颜色变量，再逐页修改",
        correct: false,
        feedback: "令牌应承载可共享的设计决定；每个实例各有一份不会带来一致性。",
      },
    ],
    en: {
      title:
        "Primary buttons on three pages all need to change from blue to a new brand color. Which implementation is easier to maintain?",
      options: [
        {
          id: "shared-token",
          label:
            "Have buttons reference one semantic primary-brand token, change that token's value once, and check every button",
          correct: true,
          feedback:
            "Correct. The shared design decision has one source, so a brand-color change does not miss scattered hard-coded values.",
        },
        {
          id: "replace-literals",
          label: "Manually find and replace blue hex values in every component",
          correct: false,
          feedback:
            "This can work briefly, but the same blue may mean different things and it is easy to miss a component or state.",
        },
        {
          id: "one-off-token",
          label: "Create a different color token for every button used once",
          correct: false,
          feedback:
            "Tokens should carry reusable design decisions; one isolated token per instance does not create consistency.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把重复使用的品牌主色、错误色、间距和圆角整理为有语义的设计令牌，并让按钮、输入框和卡片引用它们。不要把只出现一次的临时值都建成令牌；改完后修改一个品牌色令牌，检查所有相关组件和深色主题是否同步。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Organize repeatedly used primary-brand color, error color, spacing, and radius values as semantic design tokens, then have buttons, inputs, and cards reference them. Do not create tokens for every one-off temporary value. Afterward, change one brand-color token and check that related components and dark theme update together.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="foundation-card-visual fc-design-token">\n    <div class="fc-token-source"><small>tokens.css</small><code>--color-action: #3156d3</code></div>\n    <div class="fc-token-links"><i></i><i></i><i></i></div>\n    <div class="fc-token-components"><button>查看行程</button><label>目的地<input value=\"杭州\" readonly></label><article><small>已选中</small><b>海边路线</b></article></div>\n    <div class="fc-foot">三个组件引用同一个命名值</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "一个品牌色怎样从令牌流向多个组件",
      visualKind: "design-token",
    },
    {
      type: "plain-explanation",
      title: "设计令牌怎样保持一致",
      items: [
        {
          title: "先命名稳定的设计决定",
          text: "令牌应表达角色或尺度，例如品牌主色、危险提示色、卡片圆角和间距等级；名称比单个 `#` 色值或像素更能说明它为什么存在。",
        },
        {
          title: "组件引用同一个来源",
          text: "按钮、链接和选中状态从共享令牌读取值，主题或品牌调整时可集中更新。单个例外应先判断是否真是新的可复用规则。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "设计令牌不是设计系统的全部，也不是每一个 CSS 变量都值得成为令牌。令牌保存共享设计决定；组件、版式和内容规则仍要另行设计。把只出现一次的临时补丁命名成令牌，反而会制造噪声。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["component"],
    },
  ],
  en: {
    quote:
      "Organize the main color, spacing, and radius as design tokens instead of repeating values in every component.",
    tagline:
      "A design token is a named variable that centrally stores and reuses design values such as color, spacing, and typography.",
    desc: "A primary button color can be named `color.brand.primary` and a common gap `space.16`; components reference those names rather than each hard-coding a color or pixel value. Tokens help a shared rule stay consistent across a site, component library, or other interfaces when themes or brands change. They are not a synonym for every CSS variable and do not replace the design decision itself.",
    learning: {
      assumes: "You have seen several pages use the same brand color, spacing, or corner radius.",
      outcome:
        "You can extract repeated values into a semantic shared token and judge when a new token is warranted instead of hard-coding one page.",
    },
    lessonPractice: {
      title:
        "Primary buttons on three pages all need to change from blue to a new brand color. Which implementation is easier to maintain?",
      options: [
        {
          id: "shared-token",
          label:
            "Have buttons reference one semantic primary-brand token, change that token's value once, and check every button",
          correct: true,
          feedback:
            "Correct. The shared design decision has one source, so a brand-color change does not miss scattered hard-coded values.",
        },
        {
          id: "replace-literals",
          label: "Manually find and replace blue hex values in every component",
          correct: false,
          feedback:
            "This can work briefly, but the same blue may mean different things and it is easy to miss a component or state.",
        },
        {
          id: "one-off-token",
          label: "Create a different color token for every button used once",
          correct: false,
          feedback:
            "Tokens should carry reusable design decisions; one isolated token per instance does not create consistency.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Organize repeatedly used primary-brand color, error color, spacing, and radius values as semantic design tokens, then have buttons, inputs, and cards reference them. Do not create tokens for every one-off temporary value. Afterward, change one brand-color token and check that related components and dark theme update together.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How one brand color flows from a token to several components",
        visualKind: "design-token",
      },
      {
        type: "plain-explanation",
        title: "How design tokens preserve consistency",
        items: [
          {
            title: "Name stable design decisions first",
            text: "Tokens should express a role or scale such as primary brand color, danger color, card radius, or spacing step. A name explains why a value exists better than one hex color or pixel count.",
          },
          {
            title: "Components reference one source",
            text: "Buttons, links, and selected states read a shared token, so theme or brand changes can update centrally. For a one-off exception, first decide whether it is truly a new reusable rule.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Design tokens are not the whole design system, and not every CSS variable deserves to become a token. Tokens store shared design decisions; components, layout, and content rules still need separate design. Naming a one-time patch as a token creates noise.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["component"],
      },
    ],
    demo: '\n  <div class="foundation-card-visual fc-design-token">\n    <div class="fc-token-source"><small>tokens.css</small><code>--color-action: #3156d3</code></div>\n    <div class="fc-token-links"><i></i><i></i><i></i></div>\n    <div class="fc-token-components"><button>View trip</button><label>Destination<input value=\"Hangzhou\" readonly></label><article><small>Selected</small><b>Coastal route</b></article></div>\n    <div class="fc-foot">Three components reference one named value</div>\n  </div>',
    distinctions: [
      {
        targetId: "component",
        label: "Component",
        text: "A {c:design-token} stores a named value for color, spacing, radius, or another design decision. A {c:component} uses those values to form reusable, interactive UI.",
      },
    ],
  },
  aliases: ["设计变量", "Design Tokens"],
  distinctions: [
    {
      targetId: "component",
      label: "组件",
      text: "{c:design-token} 保存颜色、间距、圆角等命名值；{c:component} 使用这些值组成可以操作和复用的界面结构。",
    },
  ],
  prerequisites: ["space", "border-radius"],
});
