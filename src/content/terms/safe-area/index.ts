import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "safe-area",
  name: "Safe Area",
  cn: "安全区",
  cat: "页面布局",
  quote: "手机最底下的提交按钮和苹果底部那根小白条叠在一起了，一不留神就滑回桌面。",
  tagline: "移动设备屏幕上避开刘海、灵动岛、圆角和底部手势条后，可安全摆放文字与按钮的内缩区域。",
  desc: "例如手机全屏网页、PWA 或小程序里的吸底结算栏，用 `env(safe-area-inset-bottom)` 把按钮抬高到手势条上方，同时让底栏背景自然铺满屏幕底边。在网页里通常需要先声明 `viewport-fit=cover` 才能读到非零安全区；不要用写死的固定像素硬顶，否则在无手势条的机型上会凭空多出一截大空白。",
  aliases: ["安全区域", "刘海屏适配", "底部安全区", "safe-area-inset", "viewport-fit=cover"],
  prerequisites: ["viewport", "padding"],
  references: [
    {
      title: "CSS env() 环境变量函数",
      title_en: "env()",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/env",
    },
    {
      title: "为全面屏与刘海屏设计网页",
      title_en: "Designing Websites for iPhone X",
      source: "WebKit",
      url: "https://webkit.org/blog/7929/designing-websites-for-iphone-x/",
    },
  ],
  distinctions: [
    {
      targetId: "viewport",
      label: "视口",
      text: "{c:viewport} 是浏览器提供给网页的整块可视窗口尺寸；{c:safe-area} 是视口内部进一步避开设备刘海、屏幕圆角和底部手势条后的可点击范围。",
    },
    {
      targetId: "padding",
      label: "内边距",
      text: "{c:padding} 是组件自身设定的固定视觉留白；{c:safe-area} 是设备硬件与系统指示条占据的动态内缩值，通常通过 `calc()` 叠加在原有内边距之上。",
    },
  ],
  learning: {
    assumes: "在全面屏手机上用过带底栏的网页、App 或小程序。",
    outcome:
      "能判断何时需要安全区适配，向 AI 说清 viewport-fit=cover 与 env(safe-area-inset-*) 的配合方式，并在竖屏和横屏分别验收。",
  },
  lessonPractice: {
    title:
      "全面屏手机上的吸底购买栏已经写了 `padding-bottom: env(safe-area-inset-bottom)`，但真机预览时按钮依然紧贴系统手势条，测得该变量一直是 0。最先该检查什么？",
    options: [
      {
        id: "viewport-fit",
        label: "确认页面 viewport meta 是否开启了 viewport-fit=cover，并把安全区与基础留白相加",
        feedback:
          "对。默认 viewport-fit 下浏览器不把页面铺进硬件边缘区，env(safe-area-inset-*) 会保持 0；加上 viewport-fit=cover 并用 calc() 叠加基础内边距才会生效。",
        correct: true,
      },
      {
        id: "hardcode-34px",
        label: "放弃 env() 变量，直接给所有手机底栏写死 padding-bottom: 34px 保持统一高度",
        feedback:
          "不同手机底部手势条高度各不相同，老机型或桌面窄屏甚至为 0，写死 34px 会在其他设备留下多余空白或仍不够高。",
        correct: false,
      },
      {
        id: "remove-bottom-bar",
        label: "把吸底购买栏改成放进页面最上方，因为全面屏底部区域不能放任何固定按钮",
        feedback:
          "吸底操作栏在拇指热区很适合下单与导航；只要预留底部安全区即可正常使用，不必为了避让手势条放弃底栏布局。",
        correct: false,
      },
    ],
    en: {
      title:
        "A mobile sticky checkout bar already uses `padding-bottom: env(safe-area-inset-bottom)`, yet the button still touches the home indicator and the inset reads 0. What should you check first?",
      options: [
        {
          id: "viewport-fit",
          label:
            "Verify the viewport meta tag sets viewport-fit=cover and add base padding with calc()",
          feedback:
            "Correct. Without viewport-fit=cover, the page stays inside default bounds and safe-area insets stay 0; enabling it and combining with base padding fixes overlap.",
          correct: true,
        },
        {
          id: "hardcode-34px",
          label:
            "Drop env() and hardcode padding-bottom: 34px on every mobile device for consistency",
          feedback:
            "Gesture-bar heights vary by phone and are 0 on older phones or desktop narrow windows, so hardcoding 34px leaves awkward gaps or clips taller bars.",
          correct: false,
        },
        {
          id: "remove-bottom-bar",
          label:
            "Move the checkout bar to the top of the page because bottom edges cannot hold buttons",
          feedback:
            "Bottom bars sit comfortably in thumb reach and work reliably once safe-area padding keeps buttons clear of the gesture bar.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给移动端吸顶导航和吸底操作栏加上安全区适配：确认 viewport meta 包含 `viewport-fit=cover`，底栏用 `padding-bottom: calc(12px + env(safe-area-inset-bottom))`，横屏侧边导航兼顾 `env(safe-area-inset-left)` 与 `right`，保证背景色延伸到屏幕边缘而按钮停在安全区内。改完后检查全面屏竖屏和横屏效果。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add safe-area support to the fixed mobile header and bottom bar: ensure the viewport meta tag includes `viewport-fit=cover`, use `padding-bottom: calc(12px + env(safe-area-inset-bottom))` on the bottom bar, and apply left/right insets for landscape notches so backgrounds reach the edge while buttons stay clear. Verify in both portrait and landscape.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="fe-mini fe-sa-mini"><div class="fe-sa-mini-phone"><div class="fe-sa-mini-island"></div><div class="fe-sa-mini-content"><div class="fe-sa-mini-row"><i></i><b></b><span>¥98</span></div><div class="fe-sa-mini-row"><i></i><b class="is-short"></b><span>¥30</span></div></div><div class="fe-sa-mini-bar"><div class="fe-sa-mini-bar-row"><b>¥128</b><em>立即结算</em></div><div class="fe-sa-mini-inset"><code>env(safe-area-inset-bottom)</code></div><div class="fe-sa-mini-home"></div></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "安全区怎样让按钮避开手势条和刘海",
      visualKind: "safe-area",
    },
    {
      type: "plain-explanation",
      title: "做安全区适配时记住两条规则",
      items: [
        {
          title: "背景铺到底，交互缩进安全区",
          text: "吸底栏或顶部导航的底色、边框应该延伸到物理屏幕边缘，看起来才不会出现一条生硬的白边或黑边；但里面的文字、图标和按钮必须通过 `padding` 缩进安全区内。",
        },
        {
          title: "用 calc() 叠加基础留白，不要只写 env()",
          text: "在没有手势条的桌面浏览器或旧手机上，`env(safe-area-inset-bottom)` 会返回 `0px`。写成 `padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px))`，才能在所有设备上都保留至少 12px 的舒适底距。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "不要只测竖屏底部，忘了横屏左右两侧",
      text: "手机横屏时，刘海或灵动岛会转到屏幕左侧或右侧。如果全屏视频页、横向标签栏或侧边抽屉没有考虑 `safe-area-inset-left` 和 `safe-area-inset-right`，返回按钮和第一项标题就会直接被刘海切掉。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["viewport", "sticky", "mini-program"],
    },
  ],
  en: {
    quote:
      "My mobile bottom bar overlaps the iPhone home indicator, so tapping it often swipes me out of the app.",
    tagline:
      "The inset region of a mobile screen that stays clear of notches, Dynamic Island, rounded corners, and the home indicator bar.",
    desc: "Fixed bottom bars in mobile web apps, PWAs, or mini programs use `env(safe-area-inset-bottom)` so backgrounds extend to the screen edge while buttons remain above the home indicator. On the web, non-zero inset values require `viewport-fit=cover` in the viewport meta tag; hardcoding a fixed pixel offset breaks on phones with different notch or gesture-bar dimensions.",
    demo: '<div class="fe-mini fe-sa-mini"><div class="fe-sa-mini-phone"><div class="fe-sa-mini-island"></div><div class="fe-sa-mini-content"><div class="fe-sa-mini-row"><i></i><b></b><span>$98</span></div><div class="fe-sa-mini-row"><i></i><b class="is-short"></b><span>$30</span></div></div><div class="fe-sa-mini-bar"><div class="fe-sa-mini-bar-row"><b>$128</b><em>Checkout</em></div><div class="fe-sa-mini-inset"><code>env(safe-area-inset-bottom)</code></div><div class="fe-sa-mini-home"></div></div></div></div>',
    learning: {
      assumes:
        "You have used full-screen web apps or mini programs with fixed bottom bars on modern phones.",
      outcome:
        "Know when safe-area insets are required, pair viewport-fit=cover with env(safe-area-inset-*), and inspect both portrait and landscape edges.",
    },
    distinctions: [
      {
        targetId: "viewport",
        label: "Viewport",
        text: "{c:viewport} is the full visible browser window given to the page. {c:safe-area} is the inner region inside that viewport that avoids notches, curved corners, and system gesture bars.",
      },
      {
        targetId: "padding",
        label: "Padding",
        text: "{c:padding} is a component's own fixed inner spacing. {c:safe-area} is a device-supplied inset for hardware cutouts and gesture bars, usually added on top of base padding via `calc()`.",
      },
    ],
    lessonPractice: {
      title:
        "A mobile sticky checkout bar already uses `padding-bottom: env(safe-area-inset-bottom)`, yet the button still touches the home indicator and the inset reads 0. What should you check first?",
      options: [
        {
          id: "viewport-fit",
          label:
            "Verify the viewport meta tag sets viewport-fit=cover and add base padding with calc()",
          feedback:
            "Correct. Without viewport-fit=cover, the page stays inside default bounds and safe-area insets stay 0; enabling it and combining with base padding fixes overlap.",
          correct: true,
        },
        {
          id: "hardcode-34px",
          label:
            "Drop env() and hardcode padding-bottom: 34px on every mobile device for consistency",
          feedback:
            "Gesture-bar heights vary by phone and are 0 on older phones or desktop narrow windows, so hardcoding 34px leaves awkward gaps or clips taller bars.",
          correct: false,
        },
        {
          id: "remove-bottom-bar",
          label:
            "Move the checkout bar to the top of the page because bottom edges cannot hold buttons",
          feedback:
            "Bottom bars sit comfortably in thumb reach and work reliably once safe-area padding keeps buttons clear of the gesture bar.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add safe-area support to the fixed mobile header and bottom bar: ensure the viewport meta tag includes `viewport-fit=cover`, use `padding-bottom: calc(12px + env(safe-area-inset-bottom))` on the bottom bar, and apply left/right insets for landscape notches so backgrounds reach the edge while buttons stay clear. Verify in both portrait and landscape.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How safe areas keep controls clear of gesture bars and notches",
        visualKind: "safe-area",
      },
      {
        type: "plain-explanation",
        title: "Two practical rules for safe-area layout",
        items: [
          {
            title: "Bleed backgrounds, inset controls",
            text: "Let the bar's background color or blur run all the way to the physical edge of the screen so there is no awkward strip, while pushing text and interactive controls inside the safe area with padding.",
          },
          {
            title: "Add env() to base padding with calc()",
            text: "On desktop browsers or phones without gesture bars, `env(safe-area-inset-bottom)` evaluates to `0px`. Writing `padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px))` preserves a comfortable minimum gap everywhere.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Check landscape sides, not only the bottom edge",
        text: "When a phone rotates to landscape, the notch or Dynamic Island sits on the left or right edge. Full-screen players, side drawers, and headers should also apply `safe-area-inset-left` and `safe-area-inset-right` so back buttons are not clipped.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["viewport", "sticky", "mini-program"],
      },
    ],
  },
});
