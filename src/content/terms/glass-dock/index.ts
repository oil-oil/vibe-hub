import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "glass-dock",
  name: "Glass Dock",
  cn: "磨砂悬浮坞",
  cat: "导航",
  quote:
    "想在页面底部放一条像 macOS Dock 那样的半透明毛玻璃悬浮胶囊，鼠标滑过图标微微放大，点中的图标底下有个小圆点。",
  tagline: "悬浮在视口底部（或侧边）、带半透明磨砂背景与高光描边、用于高频入口切换的胶囊导航栏。",
  desc: "作品集站点、创意画布工具或 Web 桌面常把 4–7 个核心入口收进底部悬浮的磨砂胶囊，用 `backdrop-filter: blur()` 透出下方画布色彩，配合 `1px` 顶部高光边框与激活圆点，鼠标悬停时图标平滑放大。它只适合放极少数高频图标并必须配文字提示或标签，且页面底部要留出安全间距，避免一直挡住正文按钮或触发移动端安全区遮挡。",
  aliases: [
    "悬浮毛玻璃 Dock",
    "毛玻璃悬浮栏",
    "Floating Glass Dock",
    "底部悬浮坞",
    "macOS Dock 导航",
  ],
  prerequisites: ["backdrop-blur", "style-glass"],
  references: [
    {
      title: "CSS backdrop-filter 规范与用法",
      title_en: "backdrop-filter (MDN)",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter",
    },
    {
      title: "Apple 人机界面指南：材质与半透明层级",
      title_en: "Materials — Human Interface Guidelines",
      source: "Apple Developer",
      url: "https://developer.apple.com/design/human-interface-guidelines/materials",
    },
  ],
  distinctions: [
    {
      targetId: "style-glass",
      label: "毛玻璃风格",
      text: "{c:style-glass} 是把半透明模糊、高光描边与层次光影应用到卡片、弹窗等整站组件的视觉风格；{c:glass-dock} 特指悬浮在视口边缘、承载核心导航图标的胶囊式交互组件。",
    },
    {
      targetId: "backdrop-blur",
      label: "背景模糊",
      text: "{c:backdrop-blur} 是让元素背后像素变模糊的单一 CSS 属性；{c:glass-dock} 把背景模糊、半透明底色、1px 边缘高光、图标放大反馈与激活指示点组合成完整导航组件。",
    },
  ],
  learning: {
    assumes: "用过 macOS 底部 Dock 或移动端悬浮工具栏，想在网页里做出精致又好点的悬浮胶囊导航。",
    outcome:
      "能向 AI 说清悬浮坞的图标数量上限、毛玻璃对比度兜底、鼠标放大波浪、文字提示、减少动效降级与底部安全间距。",
  },
  lessonPractice: {
    title:
      "页面底部加了磨砂悬浮坞后，滚动到白底文字区时浅色图标几乎看不见，而且页脚最底下的提交按钮正好被悬浮坞挡住点不到。应该怎么修？",
    options: [
      {
        id: "contrast-and-padding",
        label:
          "给胶囊增加足够不透明度的磨砂底色与细描边，同时给页面底部留出不小于悬浮坞高度的内边距（含安全区）",
        feedback:
          "对。可靠的半透明底色 + 1px 描边保证图标在任何背景上都清晰可读，给页面主体加 `padding-bottom`（含 `env(safe-area-inset-bottom)`）则能彻底避免遮挡页脚按钮。",
        correct: true,
      },
      {
        id: "remove-bg",
        label: "把胶囊背景改成完全透明、只留图标，这样就不会挡住页脚按钮",
        feedback:
          "完全透明会让图标直接和下方正文混在一起更看不清，且图标依然会拦截下方按钮的点击事件。",
        correct: false,
      },
      {
        id: "pack-15-icons",
        label: "把页脚按钮也塞进悬浮坞里，一共放 15 个小图标",
        feedback: "悬浮坞图标过多会导致单个点击热区过窄、窄屏溢出，也破坏了高频核心入口的清晰度。",
        correct: false,
      },
    ],
    en: {
      title:
        "After adding a bottom Glass Dock, its light icons vanish over white content sections and the dock covers the footer submit button. What is the right fix?",
      options: [
        {
          id: "contrast-and-padding",
          label:
            "Give the dock a tinted frosted surface with a subtle border for contrast, and add bottom page padding (plus safe-area inset)",
          feedback:
            "Correct. A tinted frosted surface and 1px hairline keep icons legible over any background, while bottom padding ensures footer controls can scroll cleanly above the dock.",
          correct: true,
        },
        {
          id: "remove-bg",
          label: "Make the dock background 100% transparent so the footer stays visible behind it",
          feedback:
            "Removing the surface makes icons collide with scrolling text and still blocks pointer clicks underneath.",
          correct: false,
        },
        {
          id: "pack-15-icons",
          label: "Move every footer link into the dock so it holds 15 small icons",
          feedback:
            "Overcrowding a dock shrinks tap targets, overflows mobile screens, and turns a focused shortcut bar into clutter.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请在页面底部实现一个「磨砂悬浮坞（Glass Dock）」：居中悬浮，距离底部 `16px + env(safe-area-inset-bottom)`，最多放 5 个高频入口图标；胶囊使用半透明底色、`backdrop-filter: blur(16px) saturate(160%)`、1px 半透明高光描边与柔和阴影，确保浅色/深色背景下图标都清晰可读。桌面端鼠标滑过时图标与相邻项平滑轻微放大并显示悬停标签，激活项底部带小圆点；开启 prefers-reduced-motion 或触摸屏时关闭放大波浪，并给页面主体底部留足 `padding-bottom` 避免遮挡内容。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a bottom floating Glass Dock centered `16px + env(safe-area-inset-bottom)` above the viewport edge with up to 5 core navigation icons. Style the pill with a tinted translucent surface, `backdrop-filter: blur(16px) saturate(160%)`, a 1px specular border, and soft elevation so icons stay legible over both light and dark content. On desktop hover, smoothly magnify the hovered icon and neighbors with a tooltip label, show an active dot below the selected item, disable magnification for touch or prefers-reduced-motion, and add sufficient `padding-bottom` to the page so footer actions are never covered.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="lex-card lex-dock"><div class="lex-dk-bg"><span class="lex-dk-blob is-a" aria-hidden="true"></span><span class="lex-dk-blob is-b" aria-hidden="true"></span><div class="lex-dk-pill"><span class="lex-dk-ic is-1"></span><span class="lex-dk-ic is-2"></span><span class="lex-dk-ic is-3 is-active"><i></i></span><span class="lex-dk-ic is-4"></span><span class="lex-dk-ic is-5"></span></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "把鼠标移到磨砂悬浮坞上体验波浪放大，并切换浅/深壁纸检查清晰度",
      visualKind: "glass-dock",
      example: {
        label: "磨砂悬浮坞交互与对比度演示",
        steps: [
          {
            id: "glass-dock__light",
            label: "浅色壁纸",
            demo: '<header class="record-header"><strong>磨砂胶囊 · 浅色画布</strong><span class="record-status is-success">通透且可读</span></header><div class="record-content"><div class="record-row"><span>质感层次</span><strong class="is-success">半透明白底 + blur(16px) + 1px 高光边，色彩柔透不刺眼</strong></div></div>',
            caption:
              "在明亮多彩壁纸上，浅色半透明底色叠加 `backdrop-filter: blur()` 与 1px 顶部高光边，既有玻璃通透感又保住图标边界。",
            action: {
              label: "切换深色壁纸",
              target: "glass-dock__dark",
            },
          },
          {
            id: "glass-dock__dark",
            label: "深色壁纸",
            demo: '<header class="record-header"><strong>磨砂胶囊 · 深色画布</strong><span class="record-status is-success">暗棚高光边</span></header><div class="record-content"><div class="record-row"><span>质感层次</span><strong class="is-success">深色半透明底 + 微弱白高光描边，激活圆点清晰利落</strong></div></div>',
            caption:
              "深色模式下换成深灰半透明胶囊，靠顶部 1px 柔和白高光勾出轮廓，避免整条悬浮坞糊进黑背景里。",
            action: {
              label: "检查无底色反例",
              target: "glass-dock__contrast",
            },
          },
          {
            id: "glass-dock__contrast",
            label: "缺少底色（反例）",
            demo: '<header class="record-header"><strong>过度透明 · 缺乏底色兜底</strong><span class="record-status is-error">图标与背景混糊</span></header><div class="record-content"><div class="record-row"><span>风险后果</span><strong class="is-error">文字和花哨背景直接穿透，图标难以辨认且失去边界</strong></div></div>',
            caption:
              "如果只加微弱模糊而不给足够不透明度的着色底色和描边，滚动到高对比图文上方时图标会立刻糊成一团。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "磨砂悬浮坞好用的 2 条硬标准",
      items: [
        {
          title: "控制入口数量，图标必须有可发现的标签",
          text: "悬浮坞一般放 4–7 个核心入口；纯图形图标在桌面端应配悬停 Tooltip 和 `aria-label`，不要把十几项二级菜单全塞进一条胶囊里。",
        },
        {
          title: "留足页面底部内边距，并适配手机安全区",
          text: "固定悬浮在底部会永久占掉一块视口区域。必须给页面主体底部加上足够 `padding-bottom`，并在 iOS 等全面屏设备上叠加 `env(safe-area-inset-bottom)`。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "别在滚动列表里滥用 backdrop-filter",
      text: "`backdrop-filter: blur()` 适合页面上 1–2 个常驻悬浮层（如悬浮坞或顶栏）；如果在几十张列表卡片上同时开启实时模糊，会明显增加 GPU 合成开销并导致滚动掉帧。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["backdrop-blur", "style-glass", "safe-area"],
    },
  ],
  en: {
    quote:
      "Put a frosted-glass floating pill dock at the bottom like macOS—icons gently magnify on hover and the active item has a tiny dot underneath.",
    tagline:
      "A floating frosted-glass pill navigation bar anchored near the viewport edge with translucent blur, specular border, and compact icon triggers.",
    desc: "Portfolios, creative canvases, and web desktops often float 4–7 primary shortcuts in a bottom capsule using `backdrop-filter: blur()`, a 1px specular border, hover magnification, and active indicator dots. Keep the icon count small with accessible labels, and reserve bottom page padding plus safe-area insets so the dock never covers footer controls.",
    demo: '<div class="lex-card lex-dock"><div class="lex-dk-bg"><span class="lex-dk-blob is-a" aria-hidden="true"></span><span class="lex-dk-blob is-b" aria-hidden="true"></span><div class="lex-dk-pill"><span class="lex-dk-ic is-1"></span><span class="lex-dk-ic is-2"></span><span class="lex-dk-ic is-3 is-active"><i></i></span><span class="lex-dk-ic is-4"></span><span class="lex-dk-ic is-5"></span></div></div></div>',
    learning: {
      assumes:
        "You have used the macOS Dock or floating toolbars and want a crisp frosted navigation pill on the web.",
      outcome:
        "Specify icon count limits, contrast-safe translucent tinting, hover magnification, reduced-motion fallbacks, and bottom safe-area clearance.",
    },
    distinctions: [
      {
        targetId: "style-glass",
        label: "Glassmorphism",
        text: "{c:style-glass} is a broad aesthetic applying frosted translucency across cards, modals, and panels. {c:glass-dock} is specifically the floating edge-anchored pill navigation component.",
      },
      {
        targetId: "backdrop-blur",
        label: "Backdrop Blur",
        text: "{c:backdrop-blur} is the single CSS property that blurs pixels behind an element. {c:glass-dock} combines blur, tinted surface, 1px specular highlight, hover magnification, and active-dot feedback into a navigation pattern.",
      },
    ],
    lessonPractice: {
      title:
        "After adding a bottom Glass Dock, its light icons vanish over white content sections and the dock covers the footer submit button. What is the right fix?",
      options: [
        {
          id: "contrast-and-padding",
          label:
            "Give the dock a tinted frosted surface with a subtle border for contrast, and add bottom page padding (plus safe-area inset)",
          feedback:
            "Correct. A tinted frosted surface and 1px hairline keep icons legible over any background, while bottom padding ensures footer controls can scroll cleanly above the dock.",
          correct: true,
        },
        {
          id: "remove-bg",
          label: "Make the dock background 100% transparent so the footer stays visible behind it",
          feedback:
            "Removing the surface makes icons collide with scrolling text and still blocks pointer clicks underneath.",
          correct: false,
        },
        {
          id: "pack-15-icons",
          label: "Move every footer link into the dock so it holds 15 small icons",
          feedback:
            "Overcrowding a dock shrinks tap targets, overflows mobile screens, and turns a focused shortcut bar into clutter.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a bottom floating Glass Dock centered `16px + env(safe-area-inset-bottom)` above the viewport edge with up to 5 core navigation icons. Style the pill with a tinted translucent surface, `backdrop-filter: blur(16px) saturate(160%)`, a 1px specular border, and soft elevation so icons stay legible over both light and dark content. On desktop hover, smoothly magnify the hovered icon and neighbors with a tooltip label, show an active dot below the selected item, disable magnification for touch or prefers-reduced-motion, and add sufficient `padding-bottom` to the page so footer actions are never covered.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Hover across the frosted dock to test wave magnification and light/dark legibility",
        visualKind: "glass-dock",
        example: {
          label: "Glass dock magnification and contrast demo",
          steps: [
            {
              id: "glass-dock__light",
              label: "Light canvas",
              demo: '<header class="record-header"><strong>Frosted pill · Light backdrop</strong><span class="record-status is-success">Crisp &amp; legible</span></header><div class="record-content"><div class="record-row"><span>Surface craft</span><strong class="is-success">Tinted white glass + blur(16px) + 1px highlight keeps icons clear</strong></div></div>',
              caption:
                "Over bright colorful artwork, a softly tinted frosted pill with a 1px top highlight lets color bleed through while preserving icon edges.",
              action: {
                label: "Switch to dark canvas",
                target: "glass-dock__dark",
              },
            },
            {
              id: "glass-dock__dark",
              label: "Dark canvas",
              demo: '<header class="record-header"><strong>Frosted pill · Dark backdrop</strong><span class="record-status is-success">Specular rim</span></header><div class="record-content"><div class="record-row"><span>Surface craft</span><strong class="is-success">Smoked translucent fill with a subtle light rim defines the silhouette</strong></div></div>',
              caption:
                "In dark scenes, a smoked translucent fill paired with a delicate light border prevents the pill from vanishing into the backdrop.",
              action: {
                label: "Inspect low-contrast pitfall",
                target: "glass-dock__contrast",
              },
            },
            {
              id: "glass-dock__contrast",
              label: "Too clear (pitfall)",
              demo: '<header class="record-header"><strong>Over-transparent · No tint</strong><span class="record-status is-error">Icons blend into noise</span></header><div class="record-content"><div class="record-row"><span>Consequence</span><strong class="is-error">Busy background text shows straight through and washes out icons</strong></div></div>',
              caption:
                "Skipping surface tint and border leaves icons fighting directly against scrolling text and high-contrast imagery underneath.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Two rules for a reliable Glass Dock",
        items: [
          {
            title: "Keep shortcuts focused and labeled",
            text: "Limit the dock to 4–7 high-frequency items, attach hover tooltips and `aria-label` names, and avoid stuffing secondary menus into the pill.",
          },
          {
            title: "Reserve bottom clearance and safe-area insets",
            text: "A fixed bottom bar permanently claims screen space. Add matching `padding-bottom` to the main layout and factor in `env(safe-area-inset-bottom)` for notched phones.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Avoid backdrop-filter on dozens of scrolling cards",
        text: "Real-time `backdrop-filter: blur()` works best on 1–2 persistent overlays like a dock or header; applying it to every card in a long scrolling grid strains GPU compositing and drops frame rate.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["backdrop-blur", "style-glass", "safe-area"],
      },
    ],
  },
});
