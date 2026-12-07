import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "damped-drawer",
  name: "Damped Drawer",
  cn: "阻尼抽屉",
  cat: "动画",
  quote: "底部弹出的抽屉能不能跟手拖动，往上拽过头时有橡皮筋一样的阻力，松手再顺滑弹回去或收起？",
  tagline:
    "支持跟手拖拽，并在越界拉伸时施加非线性阻力、松手后按位移和速度弹性归位或收起的抽屉动效。",
  desc: "移动端底部面板、分享菜单或侧边筛选栏常采用阻尼抽屉（如 Vaul / iOS Bottom Sheet 手感）。手指往下拖时面板 1:1 跟随，超过关闭阈值或快速下甩时自然收起；若反向超拉，位移会被阻尼函数衰减，既给出边界触感又不露底部穿帮。实现时应全程驱动 `transform: translate3d()`，避免修改 `height` 或 `top`，并在减少动效下改为快速淡入收起。",
  aliases: ["Rubber-Band Drawer", "跟手阻尼抽屉", "阻尼底部弹窗", "橡皮筋抽屉", "Draggable Sheet"],
  prerequisites: ["drawer", "spring"],
  references: [
    {
      title: "Pointer Events 指针事件与跟手拖拽",
      title_en: "Pointer events",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events",
    },
    {
      title: "Apple Human Interface Guidelines — Sheets 交互规范",
      title_en: "Apple HIG: Sheets",
      source: "Apple Developer",
      url: "https://developer.apple.com/design/human-interface-guidelines/sheets",
    },
  ],
  distinctions: [
    {
      targetId: "drawer",
      label: "抽屉",
      text: "{c:drawer} 是从屏幕边缘滑出的容器组件本身；{c:damped-drawer} 特指赋予它跟手拖拽、越界橡皮筋阻尼和速度判定收起的物理手感。",
    },
    {
      targetId: "spring",
      label: "弹簧动效",
      text: "{c:spring} 是描述松手后回弹曲线的物理模型；{c:damped-drawer} 把跟手位移、越界衰减阻尼、速度阈值与弹簧回弹整合成完整的抽屉手势闭环。",
    },
  ],
  learning: {
    assumes: "在手机 App 里上下拖动过底部弹出面板。",
    outcome:
      "能向 AI 描述跟手 1:1 位移、越界阻尼衰减、距离/速度双阈值收起与只动 transform 的性能要求。",
  },
  lessonPractice: {
    title:
      "用户把底部抽屉往下轻甩了一小段距离（位移只占抽屉高度的 20%，但下甩速度很快），阻尼抽屉最合理的反应是什么？",
    options: [
      {
        id: "velocity-dismiss",
        label: "结合位移阈值和甩动速度判定，识别到快速下甩后顺势平滑收起抽屉",
        feedback:
          "对。好用的阻尼抽屉同时参考“拖过一定距离”和“快速甩动速度”，让用户单手轻轻一划就能关掉，不必费力拖到底部。",
        correct: true,
      },
      {
        id: "strict-distance-only",
        label: "忽略速度，只要没拖过 80% 高度就强制弹回原位",
        feedback: "只看极高位移阈值会让单手轻甩经常关不掉，手感非常生硬。",
        correct: false,
      },
      {
        id: "instant-disappear",
        label: "手指刚碰到抽屉就立刻销毁隐藏，省去拖拽和回弹动画",
        feedback: "缺少跟手反馈和松手惯性会让用户误以为误触闪退，完全丧失可逆的操控感。",
        correct: false,
      },
    ],
    en: {
      title:
        "A user flicks a bottom drawer downward quickly, moving only 20% of its height before lifting their finger. What should a damped drawer do?",
      options: [
        {
          id: "velocity-dismiss",
          label:
            "Combine distance and release velocity so a quick downward flick smoothly dismisses it",
          feedback:
            "Correct. Evaluating both displacement and flick velocity lets users dismiss sheets effortlessly with one thumb instead of dragging all the way down.",
          correct: true,
        },
        {
          id: "strict-distance-only",
          label: "Ignore velocity and snap back unless dragged past 80% of the height",
          feedback:
            "Relying solely on a high distance threshold makes quick flicks bounce back frustratingly.",
          correct: false,
        },
        {
          id: "instant-disappear",
          label: "Hide the drawer the moment a pointer touches it to skip dragging math",
          feedback:
            "Removing direct manipulation breaks reversibility and feels like an accidental crash.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给移动端底部抽屉加上阻尼拖拽手感（damped drawer）：向下拖拽时面板与手指 1:1 跟随（全程只改 `transform: translate3d()`，禁止改 `height/top`），向上越界超拉时用阻尼函数衰减位移防止底部露空；松手时若下滑超过 35% 高度或下甩速度超过阈值就平滑收起，否则用微过冲弹簧弹回原位。背景遮罩透明度随拖拽进度联动，并在 `prefers-reduced-motion` 下改为无拖拽位移的简洁淡入淡出。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add damped drag physics to the bottom drawer: track downward drags 1:1 using `transform: translate3d()` only (never animating `height` or `top`), apply rubber-band damping when over-pulled upward so the bottom edge never detaches, and dismiss on release when drag distance exceeds 35% or downward velocity passes a flick threshold—otherwise spring back smoothly. Sync backdrop opacity with progress and fall back to a clean fade under `prefers-reduced-motion`.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wm-card wm-drawer"><div class="wm-drawer-viewport"><div class="wm-drawer-bg"><span class="wm-drawer-curve">k = 0.28</span></div><div class="wm-drawer-sheet"><span class="wm-drawer-handle" aria-hidden="true"></span><div class="wm-drawer-row"><strong>导出清晰度</strong><span>4K · 60fps</span></div><div class="wm-drawer-row is-muted"><strong>背景虚化</strong><span>跟随阻尼</span></div></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "按住抽屉手柄上下拖拽，感受越界阻尼衰减与松手弹性归位",
      visualKind: "damped-drawer",
      example: {
        label: "阻尼抽屉真实拖拽与阈值演示",
        steps: [
          {
            id: "damped-drawer__interactive",
            label: "阻尼跟手模式",
            demo: '<header class="record-header"><strong>底部抽屉 · 橡皮筋阻尼</strong><span class="record-status is-success">越界衰减 + 速度收起</span></header><div class="record-content"><div class="record-row"><span>物理表现</span><strong class="is-success">向上超拉平滑减速，下滑过线自动收起</strong></div></div>',
            caption:
              "向下拖动超过阈值会顺势收起，向上拉过顶部边界时位移按阻尼衰减，松手后自然弹回。",
            action: {
              label: "对比无阻尼硬撞边",
              target: "damped-drawer__rigid",
            },
          },
          {
            id: "damped-drawer__rigid",
            label: "无阻尼硬停",
            demo: '<header class="record-header"><strong>底部抽屉 · 硬截断</strong><span class="record-status is-error">生硬卡死</span></header><div class="record-content"><div class="record-row"><span>物理表现</span><strong class="is-error">顶到边界瞬间锁死，缺少弹性缓冲与跟手惯性</strong></div></div>',
            caption: "没有阻尼与弹簧过渡时，抽屉碰到边界立刻僵硬停住，手感像网页弹窗而非原生面板。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "阻尼抽屉为什么让人觉得“像原生 App”",
      items: [
        {
          title: "正向 1:1 跟手，越界非线性衰减",
          text: "往关闭方向拖时面板紧跟指尖；往反方向拉过上限时，用类似 `Δ / (1 + |Δ| × k)` 的衰减公式把位移慢慢收紧，让用户“摸”到边界却不生硬卡死。",
        },
        {
          title: "位移与速度双阈值判定",
          text: "慢拖看位移是否超过约 35% 高度，快甩看松手瞬间的速度。两者满足其一就收起，否则无缝弹回，并随时允许中途接住继续拖。",
        },
        {
          title: "遮罩同步与合成层渲染",
          text: "遮罩透明度随抽屉位移比例实时变化，抽屉本身只更新 `transform` 与 `opacity`，确保中低端手机也能稳定保持 60fps。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "别让内部滚动和抽屉下拉互相打架",
      text: "当抽屉内部有长列表时，必须先判断内部滚动条是否已经回到顶部（`scrollTop === 0`），再把下拉手势交接给抽屉；同时用 `touch-action: none` 锁定手柄区域，避免触发浏览器自带的下拉刷新。开启 `{c:prefers-reduced-motion}` 时保留按钮关闭与简洁淡出。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["drawer", "spring", "easing", "prefers-reduced-motion"],
    },
  ],
  en: {
    quote:
      "Can this bottom drawer follow my finger as I drag it, resist like a rubber band if pulled past the top, and spring smoothly back or dismiss on release?",
    tagline:
      "A draggable drawer motion pattern with 1:1 tracking, rubber-band over-pull resistance, and velocity-aware spring settling.",
    desc: "Mobile bottom sheets, share menus, and filter drawers feel native when they track pointer movement 1:1 toward dismissal, apply non-linear rubber-band damping when pulled past the open boundary, and settle via spring physics based on both distance and release velocity. Animate `transform: translate3d()` exclusively and provide a clean non-sliding fade under reduced motion.",
    demo: '<div class="wm-card wm-drawer"><div class="wm-drawer-viewport"><div class="wm-drawer-bg"><span class="wm-drawer-curve">k = 0.28</span></div><div class="wm-drawer-sheet"><span class="wm-drawer-handle" aria-hidden="true"></span><div class="wm-drawer-row"><strong>Export quality</strong><span>4K · 60fps</span></div><div class="wm-drawer-row is-muted"><strong>Backdrop dim</strong><span>Synced drag</span></div></div></div></div>',
    learning: {
      assumes: "You have dragged a bottom sheet up and down in a mobile app.",
      outcome:
        "Specify 1:1 drag tracking, rubber-band over-pull damping, distance/velocity dismiss thresholds, and transform-only rendering.",
    },
    distinctions: [
      {
        targetId: "drawer",
        label: "Drawer",
        text: "{c:drawer} is the edge-sliding panel component itself. {c:damped-drawer} specifically adds direct-manipulation dragging, rubber-band over-pull resistance, and velocity-based spring settling.",
      },
      {
        targetId: "spring",
        label: "Spring",
        text: "{c:spring} is the physics curve used when an element settles after release. {c:damped-drawer} combines live pointer tracking, boundary damping, dismiss thresholds, and spring settling into one gesture loop.",
      },
    ],
    lessonPractice: {
      title:
        "A user flicks a bottom drawer downward quickly, moving only 20% of its height before lifting their finger. What should a damped drawer do?",
      options: [
        {
          id: "velocity-dismiss",
          label:
            "Combine distance and release velocity so a quick downward flick smoothly dismisses it",
          feedback:
            "Correct. Evaluating both displacement and flick velocity lets users dismiss sheets effortlessly with one thumb instead of dragging all the way down.",
          correct: true,
        },
        {
          id: "strict-distance-only",
          label: "Ignore velocity and snap back unless dragged past 80% of the height",
          feedback:
            "Relying solely on a high distance threshold makes quick flicks bounce back frustratingly.",
          correct: false,
        },
        {
          id: "instant-disappear",
          label: "Hide the drawer the moment a pointer touches it to skip dragging math",
          feedback:
            "Removing direct manipulation breaks reversibility and feels like an accidental crash.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add damped drag physics to the bottom drawer: track downward drags 1:1 using `transform: translate3d()` only (never animating `height` or `top`), apply rubber-band damping when over-pulled upward so the bottom edge never detaches, and dismiss on release when drag distance exceeds 35% or downward velocity passes a flick threshold—otherwise spring back smoothly. Sync backdrop opacity with progress and fall back to a clean fade under `prefers-reduced-motion`.",
    },
    modules: [
      {
        type: "concept-visual",
        title:
          "Drag the drawer handle up or down to test rubber-band resistance and snap thresholds",
        visualKind: "damped-drawer",
        example: {
          label: "Interactive damped drawer physics",
          steps: [
            {
              id: "damped-drawer__interactive",
              label: "Damped physics",
              demo: '<header class="record-header"><strong>Bottom sheet · rubber-band</strong><span class="record-status is-success">Damped + flick</span></header><div class="record-content"><div class="record-row"><span>Feel</span><strong class="is-success">Over-pull tapers off smoothly; past threshold dismisses</strong></div></div>',
              caption:
                "Pulling upward resists with rubber-band damping while pulling past the dismiss threshold closes smoothly.",
              action: {
                label: "Compare rigid clamp",
                target: "damped-drawer__rigid",
              },
            },
            {
              id: "damped-drawer__rigid",
              label: "Rigid clamp",
              demo: '<header class="record-header"><strong>Bottom sheet · hard stop</strong><span class="record-status is-error">Abrupt clamp</span></header><div class="record-content"><div class="record-row"><span>Feel</span><strong class="is-error">Hits a brick wall at the top with no elastic feedback</strong></div></div>',
              caption:
                "Clamping displacement sharply feels stiff and loses the tactile cues of native sheets.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Why damped drawers feel native",
        items: [
          {
            title: "1:1 toward close, tapered past open",
            text: "Track downward gestures 1:1 so the sheet feels glued to the pointer, while over-pulling upward passes through a damping curve like `Δ / (1 + |Δ| × k)` to signal the boundary softly.",
          },
          {
            title: "Distance plus velocity thresholds",
            text: "Dismiss when either displacement exceeds ~35% of sheet height or downward release velocity passes a flick threshold; otherwise spring back and stay interruptible mid-flight.",
          },
          {
            title: "Synced backdrop on the compositor",
            text: "Tie backdrop opacity to drag progress and update only `transform` and `opacity` to keep 60fps across mobile hardware.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Coordinate inner scrolling with drawer drag",
        text: "When a drawer contains a scrollable list, hand off downward drags only when the inner container is at `scrollTop === 0`, and set `touch-action: none` on the grab handle so mobile browsers do not trigger pull-to-refresh. Under `{c:prefers-reduced-motion}`, keep crisp fade open/close controls.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["drawer", "spring", "easing", "prefers-reduced-motion"],
      },
    ],
  },
});
