import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "layout-animation",
  name: "Layout Animation",
  cn: "布局动画",
  cat: "动画",
  quote:
    "筛选卡片或者把列表从双列切回单列时，剩下的卡片总是瞬间瞬移到新位置，能不能让它们自己平滑滑过去？",
  tagline:
    "当元素因排序、筛选或排版改变而换了位置或尺寸时，让它平滑过渡到新布局的动效方法（常用 FLIP 原理）。",
  desc: "任务看板置顶某张卡片、删掉一条待办或切换“网格 / 列表”视图时，普通 CSS `transition` 接不住 DOM 顺序和网格轨道的跳变；布局动画会先记录元素旧位置（First）、让浏览器算好新位置（Last）、用 `transform` 暂时拉回旧位（Invert），再平滑回到新位置（Play）。验收时要检查内部文字和图片有没有在变形时被压扁拉伸，以及长列表重排是否流畅。",
  aliases: ["FLIP 动画", "FLIP", "重排动画", "自动补位动画", "Layout Transition"],
  prerequisites: ["transition", "flex", "grid"],
  references: [
    {
      title: "FLIP 布局动画原理解析（First, Last, Invert, Play）",
      title_en: "FLIP Your Animations",
      source: "Chrome for Developers (Aerotwist)",
      url: "https://aerotwist.com/blog/flip-your-animations/",
    },
    {
      title: "Element.getBoundingClientRect() 位置测量 API",
      title_en: "Element.getBoundingClientRect()",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect",
    },
  ],
  distinctions: [
    {
      targetId: "transition",
      label: "过渡",
      text: "{c:transition} 用于单个元素明确的 CSS 属性变化（如颜色或透明度）；当 Flex/Grid 列数切换或列表重排导致元素换位置时，普通 {c:transition} 不会自动补间，需要 {c:layout-animation} 计算前后坐标差再平滑移动。",
    },
    {
      targetId: "view-transition",
      label: "视图过渡",
      text: "{c:layout-animation} 聚焦于同一页面内因增删、筛选或排版变化引起的节点移动补位；{c:view-transition} 由浏览器截取整张旧视图与新视图快照做衔接，常用于跨页面或跨不同 DOM 结构的切换。",
    },
  ],
  learning: {
    assumes: "见过列表筛选、删项或切换排版时卡片瞬间跳动的情况。",
    outcome:
      "能向 AI 说清何时需要布局动画（FLIP）替代直接过渡宽和高，并能验收重排流畅度与文字不变形。",
  },
  lessonPractice: {
    title: "点击“置顶”把列表第 4 张卡片移到第 1 位后，其余卡片瞬间跳位，怎么改既平滑又不卡顿？",
    options: [
      {
        id: "flip-transform",
        label: "用 FLIP 布局动画或现有动效库的 layout 能力，通过 transform 补间位置差",
        feedback:
          "对。先算清前后位置差，再用 transform 平滑移动到新位置，既能接住列表重排，又避免每帧触发布局重算。",
        correct: true,
      },
      {
        id: "transition-all-box",
        label: "只给卡片加上 `transition: all 0.3s`，让浏览器自动补间重排后的新顺序",
        feedback:
          "DOM 节点顺序改变属于排版重新流式放置，普通 CSS transition 无法自动给新旧顺序之间补出滑移动画。",
        correct: false,
      },
      {
        id: "animate-top-height",
        label: "在每帧定时器里反复读写每张卡片的 `top` 和 `height` 像素值来挪动位置",
        feedback:
          "每帧读写并修改布局几何属性会反复触发重排（layout thrashing），在长列表和手机端很容易掉帧卡顿。",
        correct: false,
      },
    ],
    en: {
      title:
        "Pinning the 4th card to the top makes the remaining cards snap instantly to their new slots. How should you animate the reorder smoothly?",
      options: [
        {
          id: "flip-transform",
          label:
            "Use FLIP layout animation (or a library layout prop) to animate the position delta with transform",
          feedback:
            "Correct. Measuring old and new bounds and animating the offset via transform handles DOM reordering smoothly without per-frame layout recalculation.",
          correct: true,
        },
        {
          id: "transition-all-box",
          label:
            "Add `transition: all 0.3s` to the cards so CSS automatically interpolates the new DOM order",
          feedback:
            "Changing DOM order reflows elements immediately; plain CSS transitions cannot interpolate a node moving between flex or grid slots.",
          correct: false,
        },
        {
          id: "animate-top-height",
          label:
            "Update every card's `top` and `height` pixel values on each timer tick to slide them",
          feedback:
            "Repeatedly reading and writing layout geometry per frame causes layout thrashing and visible jank on longer lists or mobile devices.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给这个任务卡片列表加上布局动画（FLIP 或项目现有的 Framer Motion layout 能力）：当切换筛选标签、置顶卡片或切“双列 / 单列”视图时，保留的卡片用 transform 平滑滑到新位置，不要瞬间瞬移。注意避免文字和圆角在尺寸变化时被压扁拉伸，并在开启 prefers-reduced-motion 时直接落位。改完后测试筛选、置顶和切列三种操作。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add layout animation (using FLIP or the project's existing Framer Motion layout support) to this task list: when filtering, pinning an item, or switching between 2-column grid and 1-column list, glide surviving cards smoothly via transform instead of snapping. Keep text and border-radius from stretching during resize, jump directly under prefers-reduced-motion, and test filter, pin, and layout toggle afterward.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="mex-card mex-flip"><div class="mex-flip-shell"><div class="mex-flip-head"><span class="mex-flip-pill is-on">2×2 网格</span><span class="mex-flip-pill">置顶重排 ↗</span></div><div class="mex-flip-canvas"><span class="mex-flip-ghost" aria-hidden="true"></span><svg class="mex-flip-arc" viewBox="0 0 240 66" aria-hidden="true"><path d="M180 50 C140 50 105 16 62 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3" stroke-linecap="round"/><path d="M68 12 L60 16 L67 21" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="mex-flip-tile is-t1"><i class="mex-dot d-blue"></i><span>视觉走查</span><em>UI</em></div><div class="mex-flip-tile is-t2"><i class="mex-dot d-teal"></i><span>接口联调</span><em>API</em></div><div class="mex-flip-tile is-t3"><i class="mex-dot d-amber"></i><span>深色配色</span><em>Token</em></div><div class="mex-flip-tile is-t4"><i class="mex-dot d-violet"></i><span>置顶任务</span><em>FLIP</em></div></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "试试筛选、换序和切列：看布局动画怎样接住位置跳变",
      visualKind: "layout-animation",
      example: {
        label: "布局动画（FLIP）交互演示",
        steps: [
          {
            id: "layout-animation__flip",
            label: "布局动画（FLIP）",
            demo: '<header class="record-header"><strong>卡片重排 · FLIP 补间开启</strong><span class="record-status is-success">平滑滑入新位置</span></header><div class="record-content"><div class="record-row"><span>执行步骤</span><strong class="is-success">First 测旧位 → Last 落新位 → Invert 反拉 → Play 归零</strong></div></div>',
            caption:
              "点击筛选、置顶或切换单双列时，保留的卡片沿最短路径平滑滑到新槽位，视线不会跟丢。",
            action: {
              label: "关闭布局动画对比瞬移",
              target: "layout-animation__snap",
            },
          },
          {
            id: "layout-animation__snap",
            label: "无动画（瞬移）",
            demo: '<header class="record-header"><strong>卡片重排 · 普通排版更新</strong><span class="record-status is-error">瞬间跳位</span></header><div class="record-content"><div class="record-row"><span>视觉结果</span><strong class="is-error">卡片在一帧内瞬移，难以看出谁去了哪</strong></div></div>',
            caption:
              "没有布局动画时，筛选或置顶会让所有卡片瞬间跳到新格子里，用户需要重新扫一遍找目标。",
            action: {
              label: "慢放观察 FLIP 位移过程",
              target: "layout-animation__slow",
            },
          },
          {
            id: "layout-animation__slow",
            label: "慢放看轨迹",
            demo: '<header class="record-header"><strong>FLIP 慢放（0.9s）</strong><span class="record-status">仅动画 transform</span></header><div class="record-content"><div class="record-row"><span>性能关键</span><strong>真正变动在底层已落位，画面只用 transform 补间</strong></div></div>',
            caption:
              "放慢后能清楚看到每张卡片从旧坐标滑到新坐标的过程，全程依赖 GPU 友好的 transform。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "FLIP 四步到底做了什么",
      items: [
        {
          title: "先记旧位置，再让布局落定（First & Last）",
          text: "更新列表前记录每张卡片的位置尺寸（First），立刻把 DOM 改成新状态并读出浏览器算好的新位置（Last），避免动画期间反复重排。",
        },
        {
          title: "用 transform 拉回旧位再滑向终点（Invert & Play）",
          text: "算清旧位减新位的偏移差，先用 `transform` 把卡片瞬间拉回旧位置（Invert），再平滑过渡到 `transform: none`（Play），肉眼看到的就是卡片丝滑挪过去。",
        },
        {
          title: "为什么不直接过渡 width / top",
          text: "直接改宽高或定位坐标会让浏览器每一帧重新排版相邻元素，极易卡顿；用 `transform` 补间性能更稳，也不易影响周围文档流。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "两个常见踩坑：文字压扁与列表过长",
      text: "如果卡片尺寸剧烈变化且直接对整块做 `scale` 缩放，里面的文字、图标和圆角可能会在动画中途短暂被压扁拉伸，需要做反缩放校正或只对位置做补间；另外不要对上百条列表同时开启重排动画，并在 `{c:prefers-reduced-motion}` 下直接落位。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["view-transition", "stagger", "spring", "prefers-reduced-motion"],
    },
  ],
  en: {
    quote:
      "When I filter cards or switch from a two-column grid to a list, the remaining cards snap instantly—can they glide smoothly to their new spots?",
    tagline:
      "Smoothly moving elements from their old position and size to a new layout after sorting, filtering, or container reflow—commonly via FLIP.",
    desc: "When you pin a card, delete a task, or toggle between grid and list views, plain CSS transitions cannot animate DOM reordering or track switches. Layout animation measures old bounds (First), applies the new layout (Last), pulls elements back with `transform` (Invert), and animates them smoothly to zero (Play). Always check that inner text and border-radius do not squash or stretch during resize.",
    demo: '<div class="mex-card mex-flip"><div class="mex-flip-shell"><div class="mex-flip-head"><span class="mex-flip-pill is-on">2x2 Grid</span><span class="mex-flip-pill">Pin reorder ↗</span></div><div class="mex-flip-canvas"><span class="mex-flip-ghost" aria-hidden="true"></span><svg class="mex-flip-arc" viewBox="0 0 240 66" aria-hidden="true"><path d="M180 50 C140 50 105 16 62 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3" stroke-linecap="round"/><path d="M68 12 L60 16 L67 21" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="mex-flip-tile is-t1"><i class="mex-dot d-blue"></i><span>Visual QA</span><em>UI</em></div><div class="mex-flip-tile is-t2"><i class="mex-dot d-teal"></i><span>API sync</span><em>API</em></div><div class="mex-flip-tile is-t3"><i class="mex-dot d-amber"></i><span>Dark mode</span><em>Theme</em></div><div class="mex-flip-tile is-t4"><i class="mex-dot d-violet"></i><span>Pinned</span><em>FLIP</em></div></div></div></div>',
    learning: {
      assumes:
        "You have seen cards jump abruptly when a list is filtered, sorted, or switched between layouts.",
      outcome:
        "Explain when layout animation (FLIP) is needed instead of transitioning width/top, and verify smooth reflow without squashed text.",
    },
    distinctions: [
      {
        targetId: "transition",
        label: "Transition",
        text: "A {c:transition} animates explicit CSS property changes on one element (such as color or opacity). When flex/grid tracks or DOM order change, plain {c:transition} snaps immediately; {c:layout-animation} computes the coordinate delta and glides elements smoothly.",
      },
      {
        targetId: "view-transition",
        label: "View Transition",
        text: "{c:layout-animation} smoothly repositions surviving elements inside the same view after filtering, reordering, or layout toggles. {c:view-transition} captures browser snapshots between whole old and new views, often across routes or separate DOM trees.",
      },
    ],
    lessonPractice: {
      title:
        "Pinning the 4th card to the top makes the remaining cards snap instantly to their new slots. How should you animate the reorder smoothly?",
      options: [
        {
          id: "flip-transform",
          label:
            "Use FLIP layout animation (or a library layout prop) to animate the position delta with transform",
          feedback:
            "Correct. Measuring old and new bounds and animating the offset via transform handles DOM reordering smoothly without per-frame layout recalculation.",
          correct: true,
        },
        {
          id: "transition-all-box",
          label:
            "Add `transition: all 0.3s` to the cards so CSS automatically interpolates the new DOM order",
          feedback:
            "Changing DOM order reflows elements immediately; plain CSS transitions cannot interpolate a node moving between flex or grid slots.",
          correct: false,
        },
        {
          id: "animate-top-height",
          label:
            "Update every card's `top` and `height` pixel values on each timer tick to slide them",
          feedback:
            "Repeatedly reading and writing layout geometry per frame causes layout thrashing and visible jank on longer lists or mobile devices.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add layout animation (using FLIP or the project's existing Framer Motion layout support) to this task list: when filtering, pinning an item, or switching between 2-column grid and 1-column list, glide surviving cards smoothly via transform instead of snapping. Keep text and border-radius from stretching during resize, jump directly under prefers-reduced-motion, and test filter, pin, and layout toggle afterward.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Filter, reorder, and toggle columns to see layout animation work",
        visualKind: "layout-animation",
        example: {
          label: "FLIP layout animation playground",
          steps: [
            {
              id: "layout-animation__flip",
              label: "FLIP enabled",
              demo: '<header class="record-header"><strong>Card reorder · FLIP active</strong><span class="record-status is-success">Glides to new slots</span></header><div class="record-content"><div class="record-row"><span>Pipeline</span><strong class="is-success">First measure → Last layout → Invert transform → Play to 0</strong></div></div>',
              caption:
                "Filtering, pinning, or toggling columns glides surviving cards smoothly so your eye tracks where each item went.",
              action: {
                label: "Compare without animation",
                target: "layout-animation__snap",
              },
            },
            {
              id: "layout-animation__snap",
              label: "No animation (snap)",
              demo: '<header class="record-header"><strong>Card reorder · Plain reflow</strong><span class="record-status is-error">Instant jump</span></header><div class="record-content"><div class="record-row"><span>Visual result</span><strong class="is-error">Cards teleport in one frame; hard to track what moved</strong></div></div>',
              caption:
                "Without layout animation, cards teleport instantly and users have to re-scan the list to find their item.",
              action: {
                label: "Slow down FLIP motion",
                target: "layout-animation__slow",
              },
            },
            {
              id: "layout-animation__slow",
              label: "Slow motion",
              demo: '<header class="record-header"><strong>FLIP slow motion (0.9s)</strong><span class="record-status">Transform-only tween</span></header><div class="record-content"><div class="record-row"><span>Performance key</span><strong>Final DOM layout is already settled; only transform animates</strong></div></div>',
              caption:
                "Slowing the tween reveals how each card glides cleanly from its old bounding box to its new slot.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What the four FLIP steps do",
        items: [
          {
            title: "Measure before and after (First & Last)",
            text: "Record each card's bounding box before the change (First), apply the new DOM state so the browser computes final positions once (Last), and avoid per-frame reflow.",
          },
          {
            title: "Pull back and release with transform (Invert & Play)",
            text: "Apply an instant `transform` offset equal to old minus new position (Invert), then transition that transform smoothly back to zero (Play).",
          },
          {
            title: "Why not transition width or top directly",
            text: "Animating layout geometry forces the browser to recalculate surrounding elements every frame; `transform` stays compositor-friendly and smoother.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Two pitfalls: distorted text and huge lists",
        text: "Scaling a container aggressively can squash inner text, icons, or rounded corners mid-flight unless counter-scaled or limited to translation. Avoid animating hundreds of items at once, and snap directly when `{c:prefers-reduced-motion}` is enabled.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["view-transition", "stagger", "spring", "prefers-reduced-motion"],
      },
    ],
  },
});
