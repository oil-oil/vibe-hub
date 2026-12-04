import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "scrollbar",
  name: "Scrollbar",
  cn: "滚动条",
  cat: "外观",
  quote: "打开弹窗或者切换长短页面时，右边滚动条一出现整个页面就跟着晃一下，而且太粗了想调细一点。",
  tagline: "内容超出容器可视区域时，用来指示当前阅读位置并支持拖动的轨道与滑块控件。",
  desc: "例如在固定高度的侧边目录或表格中，滚动条告诉用户底下或右侧还有更多内容；在桌面系统里，传统占位滚动条突然出现或消失会让页面内容左右跳动，可以用 `scrollbar-gutter: stable` 预留槽位。调整外观时应保留可滚动提示，不能盲目隐藏导致桌面用户找不到折叠内容。",
  aliases: ["滚动槽", "自定义滚动条", "细滚动条", "scrollbar-gutter", "scrollbar-width"],
  prerequisites: ["overflow"],
  references: [
    {
      title: "CSS 滚动条样式（scrollbar-width 与 scrollbar-color）",
      title_en: "CSS scrollbars styling",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scrollbars_styling",
    },
    {
      title: "scrollbar-gutter 属性",
      title_en: "scrollbar-gutter",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-gutter",
    },
  ],
  distinctions: [
    {
      targetId: "overflow",
      label: "内容溢出",
      text: "{c:overflow} 决定内容超出容器后是裁切、显示还是允许滚动；{c:scrollbar} 是允许滚动后出现的指示与拖动控件本身，涉及槽位占位、粗细和配色。",
    },
    {
      targetId: "slider",
      label: "滑块",
      text: "{c:slider} 用于选择音量、价格等输入数值；{c:scrollbar} 用于浏览超出容器的内容区域并指示当前位置。",
    },
  ],
  learning: {
    assumes: "在长网页、侧边栏或弹窗里拖动或滚动过内容。",
    outcome: "能区分滚动条占位抖动、粗细调整与隐藏风险，并向 AI 准确提出滚动条设定和验收条件。",
  },
  lessonPractice: {
    title:
      "在 Windows 桌面浏览器里，从短页面切换到长页面时，顶部导航文字整体往左跳了十几像素。最应先检查什么？",
    options: [
      {
        id: "scrollbar-gutter",
        label: "经典滚动条出现占用了视口宽度，可检查是否预留 `scrollbar-gutter`",
        feedback:
          "对。页面从无滚动条变成有滚动条时，可用宽度变窄导致居中内容左移；预留滚动条槽位即可消除跳动。",
        correct: true,
      },
      {
        id: "hide-scrollbar",
        label: "直接把整页滚动条设为隐藏，并禁止页面出现纵向滚动",
        feedback:
          "禁止滚动会让长页面底部内容无法到达，彻底隐藏滚动条也会让桌面用户失去位置指示和拖动入口。",
        correct: false,
      },
      {
        id: "fixed-margin",
        label: "只给长页面的导航栏额外加一段固定的右边距来抵消偏移",
        feedback:
          "不同系统和浏览器滚动条宽度并不相同（例如 macOS 悬浮滚动条不占位），硬写像素边距会在其他设备错位。",
        correct: false,
      },
    ],
    en: {
      title:
        "In a Windows desktop browser, switching from a short page to a tall page shifts the centered header left by ~15px. What should you check first?",
      options: [
        {
          id: "scrollbar-gutter",
          label:
            "A classic scrollbar appeared and narrowed viewport width; check `scrollbar-gutter`",
          feedback:
            "Correct. Switching from no scrollbar to a classic scrollbar shrinks available width and shifts centered content; reserving the gutter stops the jump.",
          correct: true,
        },
        {
          id: "hide-scrollbar",
          label: "Hide the page scrollbar completely and disable vertical scrolling on tall pages",
          feedback:
            "Disabling scrolling makes lower content unreachable, and hiding the scrollbar removes position cues and drag access for desktop users.",
          correct: false,
        },
        {
          id: "fixed-margin",
          label: "Add a fixed right margin to the header only on tall pages to offset the shift",
          feedback:
            "Scrollbar widths vary by OS and browser (macOS overlay scrollbars take 0px), so a hardcoded margin breaks alignment elsewhere.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请优化这个侧边目录和整页的滚动条设定：整页预留 `scrollbar-gutter: stable` 防止长短页或弹窗切换时横向晃动；侧边目录改用细滚动条（`scrollbar-width: thin`）并适配当前浅色与深色模式配色，不要隐藏滚动条导致看不出还有内容。改完后分别检查短页切长页、深浅模式和手机宽度。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Refine the scrollbar settings for the page and sidebar: add `scrollbar-gutter: stable` so switching between short and tall pages or opening modals does not shift layout horizontally, and use `scrollbar-width: thin` with light/dark theme colors on the sidebar without hiding scrollbars where users need a cue. Verify short-to-tall transitions, both color modes, and mobile width afterward.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="record-preview"><header class="record-header"><strong>侧边目录 · 滚动条设定</strong><span class="record-status">scrollbar-gutter: stable</span></header><div class="record-content"><div class="record-row"><span>长短页切换</span><strong class="is-success">宽度稳定 · 不左右晃动</strong></div><div class="record-row"><span>外观设定</span><strong>细滚动条 · 保留位置提示</strong></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "滚动条怎样影响布局稳定和可发现性",
      visualKind: "scrollbar",
      example: {
        label: "滚动条设定分步示例",
        steps: [
          {
            id: "shift",
            label: "出现抖动",
            demo: '<header class="record-header"><strong>页面切换 · 未预留槽位</strong><span class="record-status is-error">内容左移 15px</span></header><div class="record-content"><div class="record-row"><span>短页面（无滚动条）</span><strong>内容可用宽度：1200px</strong></div><div class="record-row"><span>长页面（出现经典滚动条）</span><strong class="is-error">可用宽度缩为 1185px · 标题跳动</strong></div><div class="record-log">打开锁定滚动的弹窗时，也会因为滚动条突然消失引起反向跳动</div></div>',
            caption:
              "在显示经典占位滚动条的桌面系统里，内容一变长或弹窗锁住滚动时，滚动条出现与消失会挤压页面宽度。",
            action: {
              label: "加上 scrollbar-gutter: stable",
              target: "stable",
            },
          },
          {
            id: "stable",
            label: "预留槽位",
            demo: '<header class="record-header"><strong>页面切换 · scrollbar-gutter: stable</strong><span class="record-status is-success">不再左右晃动</span></header><div class="record-content"><div class="record-row"><span>短页面</span><strong>提前保留槽位 · 内容对齐不变</strong></div><div class="record-row"><span>长页面</span><strong class="is-success">滚动条落进槽位 · 导航不跳动</strong></div></div>',
            caption:
              "设置 `scrollbar-gutter: stable` 后，经典滚动条会提前留出固定轨道，长短页面切换和弹窗开关时文字保持原地不动。",
            action: {
              label: "调整侧栏滚动条粗细与配色",
              target: "thin",
            },
          },
          {
            id: "thin",
            label: "调细样式",
            demo: '<header class="record-header"><strong>侧边目录 · 细滚动条</strong><span class="record-status is-success">克制且可辨认</span></header><div class="record-content"><div class="record-row"><span>CSS 规则</span><strong>scrollbar-width: thin</strong></div><div class="record-row"><span>颜色对比</span><strong>scrollbar-color 跟随浅色 / 深色主题</strong></div><div class="record-log">保留滚动位置指示和鼠标拖动，避免粗灰色原生条抢走界面焦点</div></div>',
            caption:
              "用标准的 `scrollbar-width` 和 `scrollbar-color` 可以把内部列表滚动条调细，并与明暗主题保持清晰对比。",
            action: {
              label: "看盲目隐藏滚动条的后果",
              target: "hidden-risk",
            },
          },
          {
            id: "hidden-risk",
            label: "隐藏风险",
            demo: '<header class="record-header"><strong>横向标签栏 · 彻底隐藏滚动条</strong><span class="record-status is-error">看不出还能滚</span></header><div class="record-content"><div class="record-row"><span>桌面鼠标用户</span><strong class="is-error">以为只剩 4 项，找不到后面的菜单</strong></div><div class="record-row"><span>合理做法</span><strong>保留细滚动条，或配左右翻页按钮与边缘渐隐提示</strong></div></div>',
            caption:
              "把滚动条设成 `none` 只是藏住了提示，不会解决内容放不下的问题；如确实要隐藏，必须提供其他明确的可滚动线索。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "设置滚动条时要顾及什么",
      items: [
        {
          title: "不同系统的默认行为不同",
          text: "macOS 触控板常使用不占宽度的悬浮滚动条，而 Windows 桌面和外接鼠标模式常显示占位滚动条。只在自己电脑上看不晃，不代表别人机器上不晃。",
        },
        {
          title: "优先用标准属性并保证对比度",
          text: "现代浏览器已支持 `scrollbar-width`、`scrollbar-color` 和 `scrollbar-gutter` 标准属性。调整颜色时，浅色与深色模式下滑块都要清晰可见，不能调淡到几乎看不见。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "不要用滚动条掩盖布局问题",
      text: "如果页面意外出现整页横向滚动条，应排查哪块元素超出宽度并修复布局，而不是用 `overflow-x: hidden` 硬藏起来。局部可滚动区域（如宽表格、侧边目录）也应支持键盘聚焦滚动。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["overflow", "responsive-design", "sticky"],
    },
  ],
  en: {
    quote:
      "Whenever a modal opens or I switch between short and tall pages, the scrollbar makes the whole layout jump sideways—and it looks too thick.",
    tagline:
      "The track and thumb control that shows reading position and lets users drag when content exceeds a container.",
    desc: "In a bounded sidebar or table, a scrollbar signals that more content exists below or to the side. On desktop systems with classic scrollbars, appearing or disappearing scrollbars shift layout width unless you reserve space with `scrollbar-gutter: stable`. Styling a scrollbar should keep scrollability discoverable rather than hiding overflow blindly.",
    demo: '<div class="record-preview"><header class="record-header"><strong>Sidebar · Scrollbar settings</strong><span class="record-status">scrollbar-gutter: stable</span></header><div class="record-content"><div class="record-row"><span>Short ↔ tall switch</span><strong class="is-success">Stable width · No horizontal jump</strong></div><div class="record-row"><span>Visual style</span><strong>Thin thumb · Clear position cue</strong></div></div></div>',
    learning: {
      assumes: "You have scrolled long pages, sidebars, or modals.",
      outcome:
        "Distinguish scrollbar layout shift, slim styling, and hiding risks, and give AI clear scrollbar requirements and checks.",
    },
    distinctions: [
      {
        targetId: "overflow",
        label: "Overflow",
        text: "{c:overflow} decides whether exceeding content is clipped, visible, or scrollable. A {c:scrollbar} is the visible track and thumb control itself, covering gutter stability, width, and color.",
      },
      {
        targetId: "slider",
        label: "Slider",
        text: "A {c:slider} lets users choose an input value such as volume or price. A {c:scrollbar} navigates overflowing content and shows current scroll position.",
      },
    ],
    lessonPractice: {
      title:
        "In a Windows desktop browser, switching from a short page to a tall page shifts the centered header left by ~15px. What should you check first?",
      options: [
        {
          id: "scrollbar-gutter",
          label:
            "A classic scrollbar appeared and narrowed viewport width; check `scrollbar-gutter`",
          feedback:
            "Correct. Switching from no scrollbar to a classic scrollbar shrinks available width and shifts centered content; reserving the gutter stops the jump.",
          correct: true,
        },
        {
          id: "hide-scrollbar",
          label: "Hide the page scrollbar completely and disable vertical scrolling on tall pages",
          feedback:
            "Disabling scrolling makes lower content unreachable, and hiding the scrollbar removes position cues and drag access for desktop users.",
          correct: false,
        },
        {
          id: "fixed-margin",
          label: "Add a fixed right margin to the header only on tall pages to offset the shift",
          feedback:
            "Scrollbar widths vary by OS and browser (macOS overlay scrollbars take 0px), so a hardcoded margin breaks alignment elsewhere.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Refine the scrollbar settings for the page and sidebar: add `scrollbar-gutter: stable` so switching between short and tall pages or opening modals does not shift layout horizontally, and use `scrollbar-width: thin` with light/dark theme colors on the sidebar without hiding scrollbars where users need a cue. Verify short-to-tall transitions, both color modes, and mobile width afterward.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How scrollbar settings affect stability and discoverability",
        visualKind: "scrollbar",
        example: {
          label: "Scrollbar settings step-by-step example",
          steps: [
            {
              id: "shift",
              label: "Layout jump",
              demo: '<header class="record-header"><strong>Page switch · No gutter reserved</strong><span class="record-status is-error">Content shifts 15px left</span></header><div class="record-content"><div class="record-row"><span>Short page (no scrollbar)</span><strong>Available width: 1200px</strong></div><div class="record-row"><span>Tall page (classic scrollbar)</span><strong class="is-error">Width shrinks to 1185px · Header jumps</strong></div><div class="record-log">Opening a scroll-locked modal triggers the reverse jump when the scrollbar disappears</div></div>',
              caption:
                "On systems with classic scrollbars, appearing or disappearing scrollbars change viewport width and make centered layouts jump.",
              action: {
                label: "Apply scrollbar-gutter: stable",
                target: "stable",
              },
            },
            {
              id: "stable",
              label: "Stable gutter",
              demo: '<header class="record-header"><strong>Page switch · scrollbar-gutter: stable</strong><span class="record-status is-success">No horizontal shift</span></header><div class="record-content"><div class="record-row"><span>Short page</span><strong>Gutter reserved · Alignment stays fixed</strong></div><div class="record-row"><span>Tall page</span><strong class="is-success">Scrollbar fills the gutter · Header stays still</strong></div></div>',
              caption:
                "`scrollbar-gutter: stable` reserves space for classic scrollbars ahead of time so switching pages or opening modals does not jolt the layout.",
              action: {
                label: "Style a thin sidebar scrollbar",
                target: "thin",
              },
            },
            {
              id: "thin",
              label: "Thin style",
              demo: '<header class="record-header"><strong>Sidebar list · Thin scrollbar</strong><span class="record-status is-success">Restrained and clear</span></header><div class="record-content"><div class="record-row"><span>CSS property</span><strong>scrollbar-width: thin</strong></div><div class="record-row"><span>Contrast</span><strong>scrollbar-color adapts to light and dark modes</strong></div><div class="record-log">Keeps position cues and mouse dragging without a heavy default bar</div></div>',
              caption:
                "Standard `scrollbar-width` and `scrollbar-color` slim down internal panel scrollbars while preserving contrast in both themes.",
              action: {
                label: "Inspect hiding risks",
                target: "hidden-risk",
              },
            },
            {
              id: "hidden-risk",
              label: "Hiding risk",
              demo: '<header class="record-header"><strong>Horizontal tab bar · Scrollbar hidden</strong><span class="record-status is-error">Hidden items look missing</span></header><div class="record-content"><div class="record-row"><span>Desktop mouse user</span><strong class="is-error">Sees only 4 tabs and misses the rest</strong></div><div class="record-row"><span>Safer design</span><strong>Keep a thin scrollbar or add arrow controls and edge cues</strong></div></div>',
              caption:
                "Setting scrollbar width to `none` only removes the visual cue; if hidden, provide another clear affordance so users know they can scroll.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to account for when styling scrollbars",
        items: [
          {
            title: "Operating systems behave differently",
            text: "macOS trackpads often show floating overlay scrollbars that take 0px width, while Windows and external-mouse settings show classic scrollbars. Seeing no jump on macOS does not mean Windows is jump-free.",
          },
          {
            title: "Use standard properties and keep contrast",
            text: "Modern browsers support `scrollbar-width`, `scrollbar-color`, and `scrollbar-gutter`. Check that the thumb stays clearly visible in both light and dark modes.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Do not hide layout overflow bugs",
        text: "If an unexpected horizontal scrollbar appears on the full page, find and fix the overflowing element rather than hiding it with `overflow-x: hidden`. Intentionally scrollable regions should also remain keyboard accessible.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["overflow", "responsive-design", "sticky"],
      },
    ],
  },
});
