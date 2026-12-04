import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "focus-trap",
  name: "Focus Trap",
  cn: "焦点陷阱",
  cat: "弹窗与提示",
  quote: "打开弹窗以后按 Tab 键，焦点怎么跑到后面灰掉的网页里去了？关掉弹窗光标也不见了。",
  tagline:
    "模态弹窗或抽屉打开期间，将键盘 Tab 焦点限制在弹层内部循环、关闭后再归还原触发按钮的交互约束。",
  desc: "例如确认删除弹窗打开后，焦点应自动进入弹窗，连续按 `Tab` 或 `Shift+Tab` 只在关闭、取消和确认按钮之间循环，不会穿过遮罩点到背景页面；按 `Esc` 关闭后焦点必须回到刚才打开它的按钮。焦点陷阱只适用于阻断背景操作的模态弹层，不能加在非模态提示或常驻侧栏上，否则会把键盘用户困在局部无法离开。",
  aliases: ["焦点锁定", "键盘焦点陷阱", "Focus Management", "模态焦点管理", "Tab 循环"],
  prerequisites: ["modal", "focus"],
  references: [
    {
      title: "Dialog（模态对话框）键盘交互模式",
      title_en: "Dialog (Modal) Pattern",
      source: "W3C WAI",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
    },
    {
      title: "HTML inert 属性",
      title_en: "inert global attribute",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert",
    },
  ],
  distinctions: [
    {
      targetId: "focus",
      label: "聚焦",
      text: "{c:focus} 是当前接住键盘输入的单个控件状态及外框提示；{c:focus-trap} 是在模态弹层打开时限制焦点移动范围、关闭时归还原位置的整套闭环规则。",
    },
    {
      targetId: "modal",
      label: "弹窗",
      text: "{c:modal} 是遮罩加对话框这套视觉组件形态；{c:focus-trap} 是让它在键盘和读屏器里也真正隔离背景的关键交互机制。",
    },
  ],
  learning: {
    assumes: "用键盘 Tab 键在网页按钮和弹窗之间切换过焦点。",
    outcome:
      "验收弹窗和抽屉时，能只用键盘检查焦点进入、Tab 循环不穿底以及 Esc 关闭后焦点归位三件事。",
  },
  lessonPractice: {
    title:
      "弹窗已经盖上了半透明黑色遮罩，鼠标点不到背景按钮了，但连续按 Tab 键发现焦点仍然跑到了背后的导航栏链接上。缺少了哪项关键能力？",
    options: [
      {
        id: "missing-trap",
        label: "缺少焦点陷阱，打开时未限制 Tab 循环范围也未隔离背景聚焦",
        feedback:
          "对。遮罩层只能拦住鼠标点击，不能自动拦住键盘 Tab；必须通过焦点陷阱（或给背景加 inert / 使用原生 showModal）把键盘焦点锁在弹窗内。",
        correct: true,
      },
      {
        id: "raise-backdrop",
        label: "半透明遮罩层的 z-index 还不够高，需要调大遮罩层级盖过顶部导航栏",
        feedback:
          "z-index 只影响视觉上下遮挡和鼠标命中，键盘 Tab 按 DOM 顺序遍历，调高遮罩层级依然拦不住焦点穿透。",
        correct: false,
      },
      {
        id: "disable-keyboard",
        label: "弹窗打开期间应该拦截并禁用所有键盘按键，只允许用户改用鼠标点击按钮",
        feedback:
          "禁用键盘会让纯键盘和屏幕阅读器用户完全无法操作弹窗；正确做法是保留 Tab、回车与 Esc，只限制焦点范围。",
        correct: false,
      },
    ],
    en: {
      title:
        "A modal shows a dimmed backdrop that blocks mouse clicks behind it, yet pressing Tab repeatedly still moves keyboard focus onto background navigation links. What is missing?",
      options: [
        {
          id: "missing-trap",
          label: "A focus trap to keep Tab cycling inside the modal and isolate background focus",
          feedback:
            "Correct. A visual backdrop only blocks pointer clicks, not keyboard Tab order; you need a focus trap (or native showModal / inert background) to contain focus.",
          correct: true,
        },
        {
          id: "raise-backdrop",
          label: "A higher z-index on the backdrop so it sits further above the page header",
          feedback:
            "z-index only affects visual stacking and pointer hit-testing; Tab follows DOM focus order regardless of backdrop z-index.",
          correct: false,
        },
        {
          id: "disable-keyboard",
          label: "A global listener that disables keyboard input until the modal is clicked closed",
          feedback:
            "Blocking all keyboard input locks out keyboard and screen-reader users; Tab, Enter, and Escape should stay active inside the dialog.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给这个弹窗补齐完整的焦点陷阱与焦点归位：打开时自动聚焦弹窗内首个交互控件（或关闭按钮）；按 `Tab` 与 `Shift+Tab` 只在弹窗内部循环，不要漏到背景页面；按 `Esc` 或点击关闭后，把焦点归还给打开弹窗的原触发按钮（优先使用原生 `<dialog>` 的 `showModal()` 或成熟无障碍弹窗原语）。改完后只用键盘完整测一遍打开、Tab 循环和 Esc 关闭。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a complete focus trap and focus restoration to this modal: move focus inside the dialog when it opens, wrap `Tab` and `Shift+Tab` strictly within the dialog so background links cannot be focused, and restore focus to the original trigger button on `Escape` or close (prefer native `<dialog>.showModal()` or an accessible dialog primitive). Verify open, Tab cycling, and Escape close using the keyboard only.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="fe-mini fe-ft-mini"><div class="fe-ft-mini-bg" aria-hidden="true"><div class="fe-ft-mini-nav"><i></i><i></i></div><div class="fe-ft-mini-lines"><i></i><i class="is-short"></i></div></div><div class="fe-ft-mini-modal"><div class="fe-ft-mini-mhead"><b>确认删除项目？</b><span class="fe-ft-mini-btn is-ring">×</span></div><div class="fe-ft-mini-mfoot"><em class="fe-ft-mini-loop">Tab ↻</em><div class="fe-ft-mini-btns"><span class="fe-ft-mini-btn">取消</span><span class="fe-ft-mini-btn is-danger">删除</span></div></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "按 Tab 和 Esc，看开启与未开启焦点陷阱的差异",
      visualKind: "focus-trap",
    },
    {
      type: "plain-explanation",
      title: "合格的焦点陷阱要完成哪三步",
      items: [
        {
          title: "打开进门、内部循环、关闭归位",
          text: "弹窗打开时焦点立即进入内部；`Tab` 走到最后一个按钮时跳回第一个，`Shift+Tab` 反向同理；关闭后把焦点准确还给打开它的那个按钮，避免用户被迫从页头重新按十几次 `Tab`。",
        },
        {
          title: "优先用成熟原语，不要手写脆弱的按键拦截",
          text: "浏览器原生 `<dialog>` 调用 `showModal()`，或成熟组件库（如 Radix Dialog、Headless UI）已内置焦点陷阱、`Esc` 关闭与背景 `inert` 隔离，比自己手写 `keydown` 查选择器可靠得多。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候绝不能用焦点陷阱",
      text: "轻提示（Toast）、悬浮气泡卡片（Tooltip / Popover）或常驻工具栏属于非模态内容，不应锁住焦点。凡是开启了焦点陷阱的弹层，都必须提供清晰且随时可用的键盘退出通道（如 `Esc` 键和可见关闭按钮）。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["modal", "drawer", "accessibility"],
    },
  ],
  en: {
    quote:
      "When the modal is open and I press Tab, keyboard focus wanders behind the dimmed backdrop—and disappears when I close it.",
    tagline:
      "An interaction guard that keeps keyboard Tab focus cycling inside an open modal or drawer and restores focus to the trigger control when closed.",
    desc: "When a delete-confirmation modal opens, focus should move inside it, wrap on `Tab` and `Shift+Tab` without leaking behind the backdrop, and return to the original trigger button on `Escape` or close. Focus traps belong strictly to blocking modal overlays—never to non-modal tooltips or persistent sidebars where users must stay free to reach the rest of the page.",
    demo: '<div class="fe-mini fe-ft-mini"><div class="fe-ft-mini-bg" aria-hidden="true"><div class="fe-ft-mini-nav"><i></i><i></i></div><div class="fe-ft-mini-lines"><i></i><i class="is-short"></i></div></div><div class="fe-ft-mini-modal"><div class="fe-ft-mini-mhead"><b>Delete project?</b><span class="fe-ft-mini-btn is-ring">×</span></div><div class="fe-ft-mini-mfoot"><em class="fe-ft-mini-loop">Tab ↻</em><div class="fe-ft-mini-btns"><span class="fe-ft-mini-btn">Cancel</span><span class="fe-ft-mini-btn is-danger">Delete</span></div></div></div></div>',
    learning: {
      assumes: "You have moved across web buttons and dialogs using the Tab key.",
      outcome:
        "Verify any modal or drawer using only the keyboard: focus enters on open, Tab wraps inside without leaking, and Escape restores focus to the trigger.",
    },
    distinctions: [
      {
        targetId: "focus",
        label: "Focus",
        text: "{c:focus} is the single active control receiving keyboard input and its visual ring. A {c:focus-trap} is the complete lifecycle rule that bounds focus inside an open modal and restores it on close.",
      },
      {
        targetId: "modal",
        label: "Modal",
        text: "A {c:modal} is the backdrop-and-dialog interface pattern. A {c:focus-trap} is the keyboard mechanism that makes the modal genuinely isolate background content for keyboard and screen-reader users.",
      },
    ],
    lessonPractice: {
      title:
        "A modal shows a dimmed backdrop that blocks mouse clicks behind it, yet pressing Tab repeatedly still moves keyboard focus onto background navigation links. What is missing?",
      options: [
        {
          id: "missing-trap",
          label: "A focus trap to keep Tab cycling inside the modal and isolate background focus",
          feedback:
            "Correct. A visual backdrop only blocks pointer clicks, not keyboard Tab order; you need a focus trap (or native showModal / inert background) to contain focus.",
          correct: true,
        },
        {
          id: "raise-backdrop",
          label: "A higher z-index on the backdrop so it sits further above the page header",
          feedback:
            "z-index only affects visual stacking and pointer hit-testing; Tab follows DOM focus order regardless of backdrop z-index.",
          correct: false,
        },
        {
          id: "disable-keyboard",
          label: "A global listener that disables keyboard input until the modal is clicked closed",
          feedback:
            "Blocking all keyboard input locks out keyboard and screen-reader users; Tab, Enter, and Escape should stay active inside the dialog.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a complete focus trap and focus restoration to this modal: move focus inside the dialog when it opens, wrap `Tab` and `Shift+Tab` strictly within the dialog so background links cannot be focused, and restore focus to the original trigger button on `Escape` or close (prefer native `<dialog>.showModal()` or an accessible dialog primitive). Verify open, Tab cycling, and Escape close using the keyboard only.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Press Tab and Escape to compare focus trap off vs on",
        visualKind: "focus-trap",
      },
      {
        type: "plain-explanation",
        title: "The three steps of a reliable focus trap",
        items: [
          {
            title: "Enter on open, wrap inside, restore on close",
            text: "Move focus into the dialog on open; wrap `Tab` from the last control back to the first (and reverse for `Shift+Tab`); on close, return focus to the trigger button so keyboard users never lose their place.",
          },
          {
            title: "Prefer native or proven dialog primitives",
            text: "Calling `showModal()` on a native HTML `<dialog>` or using an accessible primitive (such as Radix Dialog) handles focus containment, `Escape`, and background `inert` state far more reliably than ad-hoc keydown hacks.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When never to trap focus",
        text: "Non-modal elements such as toasts, tooltips, or persistent sidebars must never trap keyboard focus. Any overlay that does trap focus must always provide a clear keyboard exit via `Escape` and a reachable close button.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["modal", "drawer", "accessibility"],
      },
    ],
  },
});
