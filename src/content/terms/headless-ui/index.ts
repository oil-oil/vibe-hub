import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "headless-ui",
  name: "Headless UI",
  cn: "无头组件库",
  cat: "CSS 与组件",
  detailKind: "technology",
  aliases: ["无样式组件库", "Headless Components", "UI Primitives", "无头组件"],
  quote: "AI 装了个组件库原语，为什么弹窗点开完全没有背景和边框，看着像没写 CSS？",
  tagline: "只提供组件交互状态、键盘操作和无障碍语义，不自带固定视觉外观的组件库。",
  desc: "用 Tailwind CSS 定制下拉菜单或弹窗时，自己从零用普通 div 拼容易漏掉 Esc 关闭、焦点回到触发按钮和屏幕阅读器属性；无头组件库负责把这些行为做好，外观则完全由你用自己的 CSS 控制。装完后界面呈“素颜”是正常表现，不代表安装失败，但项目仍需自己编写完整样式。",
  learning: {
    assumes: "见过弹窗、下拉菜单这类交互组件，知道样式可以单独用 CSS 或 Tailwind 控制。",
    outcome:
      "能分辨无头组件库与带默认主题组件库的取舍，知道无样式输出是预期行为，验收时会同时检查样式和键盘无障碍交互。",
  },
  distinctions: [
    {
      targetId: "tailwind-css",
      label: "Tailwind CSS",
      text: "{c:tailwind-css}只提供控制间距、颜色和圆角的样式类名，不管弹窗焦点或键盘导航；{c:headless-ui}只提供交互状态与无障碍行为，不管视觉外观，两者经常搭配使用。",
    },
    {
      targetId: "shadcn-ui",
      label: "shadcn/ui",
      text: "{c:headless-ui}通常作为底层无样式行为原语（如 Radix UI、Base UI）安装使用；{c:shadcn-ui}常在这些无头原语外面包好默认 Tailwind 样式并把代码复制进你的项目。",
    },
  ],
  references: [
    {
      title: "WAI-ARIA 组件交互模式指南",
      title_en: "ARIA Authoring Practices Guide (APG) Patterns",
      source: "W3C WAI",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/",
    },
    {
      title: "Radix Primitives 介绍",
      title_en: "Introduction — Radix Primitives",
      source: "Radix UI",
      url: "https://www.radix-ui.com/primitives/docs/overview/introduction",
    },
  ],
  lessonPractice: {
    title:
      "你的品牌官网需要一套完全自定义外观的下拉菜单，同时必须支持键盘方向键切换、按 Esc 关闭和屏幕阅读器读出展开状态。哪种做法最合适？",
    options: [
      {
        id: "headless-plus-css",
        label: "用无头组件库接管展开状态、键盘导航与无障碍属性，再用项目 CSS 写品牌外观",
        correct: true,
        feedback:
          "对。无头组件库省去了最容易写漏的键盘与无障碍细节，同时不强加预设主题样式，适合高度定制的品牌界面。",
      },
      {
        id: "plain-div-onclick",
        label: "只用普通 div 加一个 onClick 开关显示列表，其他按键和焦点逻辑全部省略",
        correct: false,
        feedback:
          "普通 div 没有键盘导航、Esc 关闭和无障碍语义；自己从零补全这些交互边界既耗时又容易遗漏。",
      },
      {
        id: "override-heavy-theme",
        label: "引入重主题组件库后靠大量 !important 强行覆盖其全部默认颜色、圆角和动画",
        correct: false,
        feedback:
          "用 !important 对抗内置主题样式会让后续升级和维护很脆弱；需要完全自定义视觉时直接选无头原语更干净。",
      },
    ],
    en: {
      title:
        "Your brand site needs a fully custom-styled dropdown menu that still supports arrow-key navigation, Esc to close, and screen-reader expanded states. Which approach fits best?",
      options: [
        {
          id: "headless-plus-css",
          label:
            "Use a headless UI primitive for open state, keyboard handling, and ARIA attributes, then style it with your own CSS",
          correct: true,
          feedback:
            "Correct. A headless primitive handles tricky keyboard and accessibility edge cases while leaving every pixel of styling under your control.",
        },
        {
          id: "plain-div-onclick",
          label:
            "Toggle a plain div with a single onClick handler and leave out keyboard navigation and focus handling",
          correct: false,
          feedback:
            "A plain div lacks keyboard navigation, Esc dismissal, and ARIA semantics; rebuilding every edge case reliably is error-prone.",
        },
        {
          id: "override-heavy-theme",
          label:
            "Install a heavily themed component suite and override all its built-in colors, radii, and transitions with !important",
          correct: false,
          feedback:
            "Fighting a built-in theme with !important makes upgrades fragile; when you want full visual control, start from a headless primitive.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请用无头组件库实现这个下拉操作菜单，不要手写普通 div 模拟；外观完全复用我们现有的 Tailwind 设计样式。完成后不仅要检查菜单视觉和点击打开，还要实际验证键盘 Tab 聚焦、方向键切换和按 Esc 关闭后焦点是否回到触发按钮。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Build this dropdown menu with a headless UI primitive instead of faking it with a plain div, and style it with our existing Tailwind tokens. After implementing, verify both the visual layout and keyboard interaction: Tab focus, arrow-key navigation, and focus returning to the trigger after pressing Esc.",
    },
  },
  demo: '<div class="tech-card-visual tc-headless"><div class="tc-hl-stack"><section class="tc-hl-logic"><small>无头原语（不变）</small><code>aria-expanded · Esc · 焦点</code></section><i>+</i><section class="tc-hl-skin"><small>外观层（自由替换）</small><span>浅色风</span><span>深色风</span></section></div><div class="tc-foot">行为与无障碍托管 · 外观完全由项目决定</div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一套无头交互逻辑，切换不同外观层看看什么不变",
      visualKind: "headless-ui",
    },
    {
      type: "plain-explanation",
      title: "无头组件库替你做了什么，又把什么留给你",
      items: [
        {
          title: "接管难写又通用的交互边界",
          text: "弹窗的焦点锁在框内、按 Esc 关闭后焦点回到原按钮、菜单方向键切换、屏幕阅读器读出展开状态——这些看不见却很关键的细节由无头组件库统一处理。",
        },
        {
          title: "不强加默认皮肤，避免样式打架",
          text: "它默认几乎不带配色、阴影和圆角，所以你可以直接用 Tailwind CSS 或自己的样式系统精准还原设计稿，不用费力覆盖第三方内置主题。",
        },
        {
          title: "看到“没样式”不代表装坏了",
          text: "很多新手第一次用 Radix UI、Base UI 或 Headless UI 时，会以为页面样式丢失；其实只要点击和键盘状态能正常切换，剩下的外观本就该由你来加。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "如果项目追求尽快做出一套统一后台界面、并不打算自己定制每处像素，选用自带成熟主题的组件库或 shadcn/ui 封装好的样式会更省时间。无头组件库省的是交互与无障碍开发成本，不会替你完成视觉设计。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["tailwind-css", "shadcn-ui", "accessibility"],
    },
  ],
  en: {
    quote:
      "AI installed a component primitive, so why does the popup have no background or border—did the CSS fail to load?",
    tagline:
      "A component library that supplies interaction state, keyboard navigation, and accessibility semantics without forcing a built-in visual theme.",
    desc: "When building a custom dropdown or dialog with Tailwind CSS, faking it with plain div elements easily misses Esc dismissal, focus return, and screen-reader states. A headless UI library handles those interaction details while leaving all visual styling to your CSS; looking unstyled at first is expected, not a broken install.",
    demo: '<div class="tech-card-visual tc-headless"><div class="tc-hl-stack"><section class="tc-hl-logic"><small>Headless layer (shared)</small><code>aria-expanded · Esc · Focus</code></section><i>+</i><section class="tc-hl-skin"><small>Visual layer (yours)</small><span>Light</span><span>Dark</span></section></div><div class="tc-foot">Behavior &amp; accessibility handled · styling stays yours</div></div>',
    learning: {
      assumes:
        "You have seen interactive controls like dialogs and dropdowns and know CSS or Tailwind styles them separately.",
      outcome:
        "You can weigh headless UI libraries against pre-styled suites, recognize unstyled output as expected, and verify both visual styling and keyboard accessibility.",
    },
    distinctions: [
      {
        targetId: "tailwind-css",
        label: "Tailwind CSS",
        text: "{c:tailwind-css} provides utility classes for spacing, color, and borders without managing dialog focus or keyboard menus; {c:headless-ui} provides behavior and accessibility without styling, so teams often pair them.",
      },
      {
        targetId: "shadcn-ui",
        label: "shadcn/ui",
        text: "{c:headless-ui} supplies unstyled behavior primitives such as Radix UI or Base UI; {c:shadcn-ui} commonly wraps those primitives with editable Tailwind styles copied into your project.",
      },
    ],
    modules: [
      {
        type: "concept-visual",
        title: "Keep one headless interaction layer and swap visual skins",
        visualKind: "headless-ui",
      },
      {
        type: "plain-explanation",
        title: "What a headless UI library handles vs. what stays yours",
        items: [
          {
            title: "Handles subtle interaction and accessibility rules",
            text: "Trapping focus inside a modal, returning focus when Esc closes it, arrow-key menu traversal, and announcing aria-expanded states are built in so you do not have to reimplement them.",
          },
          {
            title: "Avoids fighting a baked-in theme",
            text: "Because no colors, shadows, or radii are forced on you, Tailwind CSS or your own design tokens apply cleanly without overriding opinionated theme rules.",
          },
          {
            title: "Unstyled output is normal, not a broken install",
            text: "Seeing plain text when first wiring Radix UI, Base UI, or Headless UI simply means the behavior layer is ready for your styles.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "If you want an out-of-the-box admin dashboard fast without designing every component yourself, a pre-styled UI kit or shadcn/ui templates save time. Headless UI removes interaction and accessibility boilerplate, not visual design work.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["tailwind-css", "shadcn-ui", "accessibility"],
      },
    ],
  },
  prerequisites: ["component", "accessibility", "tailwind-css"],
});
