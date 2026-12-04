import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "viewport",
  name: "Viewport",
  cn: "视口",
  cat: "页面布局",
  quote: "手机打开全屏页面时，最底下的按钮被浏览器地址栏挡住了，还要往下滑一点才露出来。",
  tagline: "浏览器当前用来显示网页内容的可视窗口区域，在手机上会随地址栏展开与收起动态变化。",
  desc: "例如把手机全屏欢迎页或聊天页写成 `height: 100vh`，地址栏展开时底部主按钮会被压在工具栏后面，改用动态视口单位 `100dvh` 才能贴合当前可见高度。视口既不是整张网页的文档总高度，也不是手机屏幕的物理分辨率，验收移动端满屏页面时要同时检查地址栏展开和收起两种状态。",
  aliases: ["可视区", "动态视口", "100vh", "100dvh", "dvh", "svh", "lvh", "Viewport Meta"],
  prerequisites: ["responsive-design"],
  references: [
    {
      title: "Viewport 术语说明",
      title_en: "Viewport",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Glossary/Viewport",
    },
    {
      title: "动态视口单位（svh / lvh / dvh）",
      title_en: "The large, small, and dynamic viewport units",
      source: "web.dev",
      url: "https://web.dev/blog/viewport-units",
    },
  ],
  distinctions: [
    {
      targetId: "responsive-design",
      label: "响应式设计",
      text: "{c:responsive-design} 关注页面在不同宽度下如何重排列数与导航；{c:viewport} 是浏览器当下露出来的可视窗口本身，直接决定满屏高度（`100vh` / `100dvh`）会不会被手机地址栏遮住。",
    },
    {
      targetId: "overflow",
      label: "内容溢出",
      text: "{c:overflow} 处理内容超出某个容器边框后是裁切还是滚动；{c:viewport} 是整块浏览器可见区域，即便容器未裁切，按错视口高度也会把底部按钮顶到地址栏后面。",
    },
  ],
  learning: {
    assumes: "在手机和电脑浏览器上打开过满屏网页或聊天页面。",
    outcome:
      "能区分静态视口（100vh）与动态视口（100dvh），并在手机地址栏展开和收起两种状态下验收满屏页面。",
  },
  lessonPractice: {
    title:
      "手机浏览器刚打开全屏欢迎页时，底部“立即开始”按钮被 Safari 地址栏挡住一半，下滑收起地址栏后按钮才完整露出来。下一步最该改哪里？",
    options: [
      {
        id: "use-dvh",
        label: "把满屏容器的 100vh 改为 min-height: 100dvh，让高度跟随当前可视视口",
        feedback:
          "对。100vh 按地址栏收起后的最大视口计算，展开时就会超出可视区；改用 100dvh 即可随地址栏收展保持按钮完整可见。",
        correct: true,
      },
      {
        id: "shrink-copy",
        label: "把欢迎页标题和按钮整体调小，让它们尽量挤到页面上半部分避免碰到底边",
        feedback:
          "缩小字号和按钮会让首屏层次和触控体验变差，而且在不同高度的手机屏幕上依然无法保证底边位置正确。",
        correct: false,
      },
      {
        id: "lock-overflow",
        label: "给页面最外层加上 overflow: hidden，禁止用户在手机上继续向下滚动",
        feedback:
          "禁止滚动只会把原本被地址栏盖住的按钮彻底锁死在可视区外面，用户连下滑补救都做不到。",
        correct: false,
      },
    ],
    en: {
      title:
        "When a full-screen mobile welcome page first opens, the bottom Get Started button sits half behind the Safari address bar until you scroll. What should you change first?",
      options: [
        {
          id: "use-dvh",
          label:
            "Replace 100vh with min-height: 100dvh so the layout tracks the live visible viewport",
          feedback:
            "Correct. 100vh matches the collapsed-bar height and overflows while the bar is visible; 100dvh adjusts dynamically so the button stays in view.",
          correct: true,
        },
        {
          id: "shrink-copy",
          label: "Shrink the hero headline and button size so everything stays in the upper half",
          feedback:
            "Shrinking typography and touch targets hurts readability and still does not align the footer reliably across screen heights.",
          correct: false,
        },
        {
          id: "lock-overflow",
          label:
            "Add overflow: hidden to the outer page wrapper to stop vertical scrolling on mobile",
          feedback:
            "Locking scroll traps the clipped button behind the address bar permanently so users cannot even scroll to reach it.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "手机打开这个满屏页面时，底部主按钮被浏览器地址栏挡住了。请检查全屏高度写法，把固定 `100vh` 改为 `min-height: 100dvh`（可保留 `100vh` 作为旧浏览器回退），不要用 `overflow: hidden` 裁掉底部。改完后在手机尺寸下分别验证地址栏展开和收起时底部按钮都完整可见。",
    en: {
      title: "You can say this to an AI Agent",
      text: "On mobile, the bottom primary button on this full-screen page sits behind the browser address bar. Replace fixed `100vh` with `min-height: 100dvh` (keeping `100vh` as a fallback if needed) without hiding overflow. Verify on mobile width that the button stays fully visible with the address bar both expanded and collapsed.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="fe-mini fe-vp-mini"><div class="fe-vp-mini-phone is-bad"><div class="fe-vp-mini-top"><span>100vh</span><em>遮挡</em></div><div class="fe-vp-mini-scr"><div class="fe-vp-mini-lines"><i></i><i class="is-short"></i></div><div class="fe-vp-mini-cta is-cut">立即开始</div><div class="fe-vp-mini-bar">地址栏</div></div></div><div class="fe-vp-mini-phone is-ok"><div class="fe-vp-mini-top"><span>100dvh</span><em>贴合</em></div><div class="fe-vp-mini-scr"><div class="fe-vp-mini-lines"><i></i><i class="is-short"></i></div><div class="fe-vp-mini-cta">立即开始</div><div class="fe-vp-mini-bar">地址栏</div></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "为什么 100vh 在手机上会挡住底部按钮",
      visualKind: "viewport",
    },
    {
      type: "plain-explanation",
      title: "写移动端满屏页面时要注意什么",
      items: [
        {
          title: "区分 svh、lvh 和 dvh",
          text: "在现代 CSS 里，`svh` 是地址栏展开时的最小视口高度，`lvh` 是地址栏收起时的最大高度，`dvh` 会随地址栏状态动态切换。聊天页、登录页或全屏首屏通常优先用 `min-height: 100dvh`，既贴合当前可视区，内容变长时也允许正常滚动。",
        },
        {
          title: "确认 viewport meta 标签没有被改坏",
          text: "网页头部需要保留 `width=device-width, initial-scale=1`，浏览器才会按真实设备宽度渲染；不要为了防止误触写 `user-scalable=no`，那会剥夺视力较弱用户的双指放大能力。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "视口不等于设备硬件安全区",
      text: "改用 `100dvh` 能避开浏览器地址栏，但若页面运行在全屏 PWA 或小程序里，仍要配合安全区（`env(safe-area-inset-*)`）避开手机顶部刘海和底部系统手势条。另外，软键盘弹起时不同手机浏览器对视口缩放的处理也有差异，含底部输入框的页面应在真机上实测打字状态。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["safe-area", "responsive-design", "overflow"],
    },
  ],
  en: {
    quote:
      "On mobile, my full-screen page's bottom button sits behind the browser address bar until I scroll down.",
    tagline:
      "The visible browser window area currently displaying a web page, which shrinks and expands on mobile as the address bar appears or hides.",
    desc: "Setting a mobile hero or chat screen to `height: 100vh` pushes its bottom button behind the browser toolbar when the address bar is expanded; using `100dvh` tracks the live visible height instead. The viewport is neither the full document height nor physical screen resolution, so verify mobile full-screen layouts with the address bar both expanded and collapsed.",
    demo: '<div class="fe-mini fe-vp-mini"><div class="fe-vp-mini-phone is-bad"><div class="fe-vp-mini-top"><span>100vh</span><em>Clipped</em></div><div class="fe-vp-mini-scr"><div class="fe-vp-mini-lines"><i></i><i class="is-short"></i></div><div class="fe-vp-mini-cta is-cut">Get started</div><div class="fe-vp-mini-bar">Address bar</div></div></div><div class="fe-vp-mini-phone is-ok"><div class="fe-vp-mini-top"><span>100dvh</span><em>Fits</em></div><div class="fe-vp-mini-scr"><div class="fe-vp-mini-lines"><i></i><i class="is-short"></i></div><div class="fe-vp-mini-cta">Get started</div><div class="fe-vp-mini-bar">Address bar</div></div></div></div>',
    learning: {
      assumes:
        "You have opened full-screen landing or chat pages on both desktop and mobile browsers.",
      outcome:
        "Distinguish static 100vh from dynamic 100dvh and verify full-screen mobile layouts with the address bar expanded and collapsed.",
    },
    distinctions: [
      {
        targetId: "responsive-design",
        label: "Responsive Design",
        text: "{c:responsive-design} governs how columns and navigation reflow across widths. {c:viewport} is the live visible browser window itself, deciding whether full-height layouts (`100vh` vs `100dvh`) clear the mobile address bar.",
      },
      {
        targetId: "overflow",
        label: "Overflow",
        text: "{c:overflow} controls whether content exceeding a container is clipped or scrolled. {c:viewport} is the browser's visible window area; even with no container clipping, the wrong viewport unit pushes bottom controls under browser chrome.",
      },
    ],
    lessonPractice: {
      title:
        "When a full-screen mobile welcome page first opens, the bottom Get Started button sits half behind the Safari address bar until you scroll. What should you change first?",
      options: [
        {
          id: "use-dvh",
          label:
            "Replace 100vh with min-height: 100dvh so the layout tracks the live visible viewport",
          feedback:
            "Correct. 100vh matches the collapsed-bar height and overflows while the bar is visible; 100dvh adjusts dynamically so the button stays in view.",
          correct: true,
        },
        {
          id: "shrink-copy",
          label: "Shrink the hero headline and button size so everything stays in the upper half",
          feedback:
            "Shrinking typography and touch targets hurts readability and still does not align the footer reliably across screen heights.",
          correct: false,
        },
        {
          id: "lock-overflow",
          label:
            "Add overflow: hidden to the outer page wrapper to stop vertical scrolling on mobile",
          feedback:
            "Locking scroll traps the clipped button behind the address bar permanently so users cannot even scroll to reach it.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "On mobile, the bottom primary button on this full-screen page sits behind the browser address bar. Replace fixed `100vh` with `min-height: 100dvh` (keeping `100vh` as a fallback if needed) without hiding overflow. Verify on mobile width that the button stays fully visible with the address bar both expanded and collapsed.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why 100vh hides bottom buttons on mobile browsers",
        visualKind: "viewport",
      },
      {
        type: "plain-explanation",
        title: "What to watch when building full-screen mobile views",
        items: [
          {
            title: "Know svh, lvh, and dvh",
            text: "Modern CSS defines `svh` (smallest height with address bar open), `lvh` (largest height with bar hidden), and `dvh` (dynamic height that tracks live chrome). Prefer `min-height: 100dvh` for full-screen heroes or chat views so content can still scroll if it grows taller.",
          },
          {
            title: "Keep the viewport meta tag healthy",
            text: "Keep `width=device-width, initial-scale=1` in the document head so phones render at native CSS width. Avoid adding `user-scalable=no`, which prevents people with low vision from pinch-zooming.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Viewport does not replace device safe areas",
        text: "Switching to `100dvh` clears the browser address bar, but fullscreen PWAs and mini programs still need safe area insets (`env(safe-area-inset-*)`) to clear notches and home gesture bars. Also test virtual keyboard opening on a real phone when placing fixed inputs at the bottom.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["safe-area", "responsive-design", "overflow"],
      },
    ],
  },
});
