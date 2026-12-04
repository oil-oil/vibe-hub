import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "view-transition",
  name: "View Transition",
  cn: "视图过渡",
  cat: "动画",
  quote: "点卡片进详情页的时候总是硬生生闪一下换页，能不能让卡片封面图顺滑地放大变过去？",
  tagline:
    "浏览器在旧视图与新视图之间截取快照并平滑衔接的原生过渡机制（支持共享元素变形与页面切换）。",
  desc: "作品集列表点击缩略图进入详情页、或切换标签视图时，旧卡片节点已被卸载、新页面节点刚挂载，普通 CSS `transition` 接不上；View Transitions API（`document.startViewTransition` 与 `view-transition-name`）由浏览器截出新旧快照，把同名元素平滑位移缩放过去。同一时刻页面上不能有两个可见元素共用同一个 `view-transition-name`，且不支持该 API 的旧浏览器必须能直接正常切换。",
  aliases: [
    "View Transitions",
    "View Transitions API",
    "页面过渡",
    "共享元素过渡",
    "startViewTransition",
  ],
  prerequisites: ["transition", "fade"],
  references: [
    {
      title: "View Transition API 概览",
      title_en: "View Transition API",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API",
    },
    {
      title: "使用 View Transitions API 实现平滑页面切换",
      title_en: "Smooth transitions with the View Transition API",
      source: "Chrome for Developers",
      url: "https://developer.chrome.com/docs/web-platform/view-transitions",
    },
  ],
  distinctions: [
    {
      targetId: "transition",
      label: "过渡",
      text: "{c:transition} 只对同一个持续存在的 DOM 元素做属性渐变；一旦页面跳转或组件卸载重建，普通 {c:transition} 就会中断，此时需要 {c:view-transition} 用快照把旧画面和新画面衔接起来。",
    },
    {
      targetId: "layout-animation",
      label: "布局动画",
      text: "{c:layout-animation} 侧重同一页面内留存元素因筛选、排序换位时的平滑补位；{c:view-transition} 面向整个视图切换（如列表页进入详情页、跨页面导航），由浏览器原生合成新旧快照。",
    },
  ],
  learning: {
    assumes: "点过列表卡片进入详情页，见过画面生硬闪烁切换的情况。",
    outcome:
      "能判断是否该用视图过渡实现跨视图衔接，并验收共享名称唯一性、旧浏览器直接切换降级和减少动效处理。",
  },
  lessonPractice: {
    title:
      "给 6 张商品卡片都写了同样的 `view-transition-name: product-cover`，点击进入详情页时整段过渡突然失效了。原因是什么？",
    options: [
      {
        id: "duplicate-transition-name",
        label: "同一帧内多个可见元素重名，导致浏览器中止本次视图过渡",
        feedback:
          "对。规范要求同一快照画面里每个 `view-transition-name` 必须唯一；应按商品 ID 区分名称，或只给被点击的那张卡片临时赋予共享名。",
        correct: true,
      },
      {
        id: "need-z-index-upgrade",
        label: "封面图没有设置更高的 `z-index`，所以浏览器无法识别共享元素",
        feedback:
          "视图过渡由浏览器在独立的顶层伪元素树里合成，失效原因在于同页重名冲突，而不是缺少更高的 z-index。",
        correct: false,
      },
      {
        id: "must-replace-with-keyframe",
        label: "图片元素不能参与视图过渡，只能改成普通文字渐变或者无限关键帧",
        feedback: "图片和卡片正是共享元素视图过渡最典型的适用对象，修正名称唯一性后即可正常衔接。",
        correct: false,
      },
    ],
    en: {
      title:
        "All 6 product cards share `view-transition-name: product-cover`, and clicking into a detail view skips the transition completely. Why?",
      options: [
        {
          id: "duplicate-transition-name",
          label:
            "Multiple visible elements share the same name in one snapshot, so the browser aborts the transition",
          feedback:
            "Correct. Every active `view-transition-name` must be unique per snapshot—give each card a unique ID-based name or assign the shared name only to the clicked item.",
          correct: true,
        },
        {
          id: "need-z-index-upgrade",
          label: "The cover images need a higher `z-index` before the browser can track them",
          feedback:
            "View transitions composite snapshots in a dedicated top layer; the failure is caused by duplicate names, not z-index.",
          correct: false,
        },
        {
          id: "must-replace-with-keyframe",
          label:
            "Images cannot participate in view transitions and must fall back to plain keyframes",
          feedback:
            "Cover images are a primary use case for shared-element view transitions; making the name unique resolves the abort.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请用 View Transitions API（`document.startViewTransition`）给作品列表进入详情页加上共享封面过渡：只给当前点击的卡片封面和详情页头图配对唯一的 `view-transition-name`（避免列表里多张卡片重名导致过渡失效）；对不支持 `startViewTransition` 的浏览器直接执行普通跳转不报错；开启 prefers-reduced-motion 时改为极短淡化或直接切换。改完后验证前进、返回和不支持环境降级。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a shared-cover transition from the gallery list to the detail view using the View Transitions API (`document.startViewTransition`): pair a unique `view-transition-name` between the clicked card cover and the detail header image so duplicate names never abort the transition. Fall back cleanly to an immediate update in browsers without `startViewTransition`, and shorten or disable motion under prefers-reduced-motion. Verify forward navigation, back navigation, and fallback behavior.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="mex-card mex-vt"><div class="mex-vt-scene"><div class="mex-vt-pane is-list"><span class="mex-vt-pane-hd">画廊列表</span><div class="mex-vt-mini-grid"><span class="mex-vt-mcard is-active"><i class="c-a"></i><em></em></span><span class="mex-vt-mcard"><i class="c-b"></i><em></em></span><span class="mex-vt-mcard"><i class="c-c"></i><em></em></span></div></div><svg class="mex-vt-bridge" viewBox="0 0 38 72" aria-hidden="true"><path d="M2 22 C16 22 22 10 36 10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 2.5"/><path d="M2 46 C16 46 22 52 36 52" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 2.5"/><path d="M9 36 H29 M24 31.5 L29.5 36 L24 40.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="mex-vt-pane is-detail"><span class="mex-vt-pane-hd">详情头图</span><div class="mex-vt-hero-box"><span class="mex-vt-hero-banner"><i>shared-cover</i></span><span class="mex-vt-lines"><i></i><i style="width:65%"></i></span></div></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "点一张作品卡片进详情页，对比硬切、整页淡化和共享元素过渡",
      visualKind: "view-transition",
      example: {
        label: "列表进详情视图过渡对比演示",
        steps: [
          {
            id: "view-transition__shared",
            label: "共享元素过渡",
            demo: '<header class="record-header"><strong>卡片 → 详情页 · view-transition-name 配对</strong><span class="record-status is-success">封面平滑放大衔接</span></header><div class="record-content"><div class="record-row"><span>视觉连续性</span><strong class="is-success">视线跟着封面图自然过渡，知道详情来自哪张卡片</strong></div></div>',
            caption:
              "点开卡片时，旧缩略图快照平滑放大并滑到详情头图位置，返回时再原路缩回卡片槽位。",
            action: {
              label: "对比整页交叉淡化",
              target: "view-transition__crossfade",
            },
          },
          {
            id: "view-transition__crossfade",
            label: "整页淡化",
            demo: '<header class="record-header"><strong>默认 View Transition · 交叉淡入淡出</strong><span class="record-status">柔和但无空间配对</span></header><div class="record-content"><div class="record-row"><span>视觉效果</span><strong>整页旧快照淡出、新快照淡入，适合标签页或主题切换</strong></div></div>',
            caption:
              "不指定具体共享元素时，浏览器默认做整页交叉淡化，比硬切柔和，且在减少动效模式下也常作为降级方案。",
            action: {
              label: "对比无过渡（硬切）",
              target: "view-transition__instant",
            },
          },
          {
            id: "view-transition__instant",
            label: "硬切（无过渡）",
            demo: '<header class="record-header"><strong>直接替换 DOM · 无快照衔接</strong><span class="record-status is-error">画面瞬闪</span></header><div class="record-content"><div class="record-row"><span>视觉效果</span><strong class="is-error">列表瞬间消失、详情瞬间出现，空间关系断裂</strong></div></div>',
            caption:
              "没有视图过渡时，旧画面与新画面在一帧内直接硬切，用户需要重新定位刚点开的内容。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "接入视图过渡必须盯住哪三件事",
      items: [
        {
          title: "名称唯一，不能同页撞名",
          text: "同一帧画面里每个可见元素的 `view-transition-name` 必须唯一。列表里多张卡片如果写成同一个静态类名，浏览器会直接放弃整段过渡；通常用唯一 ID 或仅在点击瞬间赋予共享名。",
        },
        {
          title: "渐进增强，旧浏览器照常切换",
          text: "调用前检查 `document.startViewTransition` 是否存在；不存在就直接执行原来的状态更新或路由跳转，绝不因为没有动画而卡住核心导航。",
        },
        {
          title: "保持短促，不拖慢跳转手感",
          text: "视图过渡期间页面处于快照播放阶段，时长应控制在 200ms–350ms 左右；过长的页面转场反而会让用户觉得“点一下要等半天”。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "并非每次跳转都要做共享元素变形",
      text: "两个页面之间如果本来就没有对应的视觉对象（比如从设置页跳去首页），强行硬凑共享元素只会让画面乱飞，用默认轻量交叉淡化或直接切换更自然；并在 `{c:prefers-reduced-motion}` 下取消大位移变形。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["layout-animation", "fade", "easing", "prefers-reduced-motion"],
    },
  ],
  en: {
    quote:
      "Clicking a card to open its detail page flashes abruptly—can the cover image smoothly expand into the detail header?",
    tagline:
      "A native browser mechanism that snapshots the old and new views and smoothly transitions between them, including morphing shared elements.",
    desc: "When clicking a gallery card replaces the DOM with a detail page, plain CSS transitions break across unmounted nodes. The View Transitions API (`document.startViewTransition` + `view-transition-name`) snapshots both states and smoothly morphs matched elements into place. Every active `view-transition-name` must be unique on screen, and browsers without support must still navigate directly.",
    demo: '<div class="mex-card mex-vt"><div class="mex-vt-scene"><div class="mex-vt-pane is-list"><span class="mex-vt-pane-hd">Gallery</span><div class="mex-vt-mini-grid"><span class="mex-vt-mcard is-active"><i class="c-a"></i><em></em></span><span class="mex-vt-mcard"><i class="c-b"></i><em></em></span><span class="mex-vt-mcard"><i class="c-c"></i><em></em></span></div></div><svg class="mex-vt-bridge" viewBox="0 0 38 72" aria-hidden="true"><path d="M2 22 C16 22 22 10 36 10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 2.5"/><path d="M2 46 C16 46 22 52 36 52" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="3 2.5"/><path d="M9 36 H29 M24 31.5 L29.5 36 L24 40.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="mex-vt-pane is-detail"><span class="mex-vt-pane-hd">Detail hero</span><div class="mex-vt-hero-box"><span class="mex-vt-hero-banner"><i>shared-cover</i></span><span class="mex-vt-lines"><i></i><i style="width:65%"></i></span></div></div></div></div>',
    learning: {
      assumes:
        "You have clicked a list card into a detail view and noticed an abrupt screen flash.",
      outcome:
        "Decide when View Transitions fit cross-view navigation and verify unique transition names, progressive fallback, and reduced-motion behavior.",
    },
    distinctions: [
      {
        targetId: "transition",
        label: "Transition",
        text: "A {c:transition} animates property changes on one persistent DOM node. Once navigation unmounts the old component and mounts a new one, {c:view-transition} bridges the old and new views with browser snapshots.",
      },
      {
        targetId: "layout-animation",
        label: "Layout Animation",
        text: "{c:layout-animation} glides surviving nodes into new positions inside the same view after filtering or sorting. {c:view-transition} transitions entire views—such as list-to-detail or route changes—using native snapshots.",
      },
    ],
    lessonPractice: {
      title:
        "All 6 product cards share `view-transition-name: product-cover`, and clicking into a detail view skips the transition completely. Why?",
      options: [
        {
          id: "duplicate-transition-name",
          label:
            "Multiple visible elements share the same name in one snapshot, so the browser aborts the transition",
          feedback:
            "Correct. Every active `view-transition-name` must be unique per snapshot—give each card a unique ID-based name or assign the shared name only to the clicked item.",
          correct: true,
        },
        {
          id: "need-z-index-upgrade",
          label: "The cover images need a higher `z-index` before the browser can track them",
          feedback:
            "View transitions composite snapshots in a dedicated top layer; the failure is caused by duplicate names, not z-index.",
          correct: false,
        },
        {
          id: "must-replace-with-keyframe",
          label:
            "Images cannot participate in view transitions and must fall back to plain keyframes",
          feedback:
            "Cover images are a primary use case for shared-element view transitions; making the name unique resolves the abort.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a shared-cover transition from the gallery list to the detail view using the View Transitions API (`document.startViewTransition`): pair a unique `view-transition-name` between the clicked card cover and the detail header image so duplicate names never abort the transition. Fall back cleanly to an immediate update in browsers without `startViewTransition`, and shorten or disable motion under prefers-reduced-motion. Verify forward navigation, back navigation, and fallback behavior.",
    },
    modules: [
      {
        type: "concept-visual",
        title:
          "Click a card into the detail view to compare instant cut, cross-fade, and shared morph",
        visualKind: "view-transition",
        example: {
          label: "List-to-detail view transition demo",
          steps: [
            {
              id: "view-transition__shared",
              label: "Shared element",
              demo: '<header class="record-header"><strong>Card → Detail · Paired view-transition-name</strong><span class="record-status is-success">Cover morphs smoothly</span></header><div class="record-content"><div class="record-row"><span>Continuity</span><strong class="is-success">The cover scales from the card into the detail hero and returns on Back</strong></div></div>',
              caption:
                "The clicked card's cover snapshot morphs directly into the detail header, preserving spatial context.",
              action: {
                label: "Compare whole-view cross-fade",
                target: "view-transition__crossfade",
              },
            },
            {
              id: "view-transition__crossfade",
              label: "Cross-fade",
              demo: '<header class="record-header"><strong>Default View Transition · Cross-fade</strong><span class="record-status">Soft swap</span></header><div class="record-content"><div class="record-row"><span>Visual result</span><strong>Old snapshot fades out as new snapshot fades in—good for tabs or theme toggles</strong></div></div>',
              caption:
                "Without named shared elements, the browser cross-fades the whole view—gentle and useful for reduced-motion fallback.",
              action: {
                label: "Compare instant cut",
                target: "view-transition__instant",
              },
            },
            {
              id: "view-transition__instant",
              label: "Instant cut",
              demo: '<header class="record-header"><strong>Direct DOM swap · No snapshot</strong><span class="record-status is-error">Abrupt flash</span></header><div class="record-content"><div class="record-row"><span>Visual result</span><strong class="is-error">List vanishes and detail pops in with no spatial continuity</strong></div></div>',
              caption:
                "Without a transition, the view swaps in one frame and the user loses track of which card opened.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Three rules for reliable view transitions",
        items: [
          {
            title: "Keep transition names unique per view",
            text: "Two visible nodes with the same `view-transition-name` cause the browser to abort the transition. Generate ID-scoped names or assign the name only to the active card.",
          },
          {
            title: "Treat it as progressive enhancement",
            text: "Check for `document.startViewTransition` before calling it; when absent, run the state update or route change directly so navigation never breaks.",
          },
          {
            title: "Keep transitions brief",
            text: "Keep duration around 200–350ms so navigation feels brisk rather than locking the screen behind a slow theatrical wipe.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Do not force shared-element morphs between unrelated views",
        text: "When two pages share no real visual object (such as Settings to Home), a gentle cross-fade or instant switch is clearer than flying mismatched boxes across screen. Remove large travel under `{c:prefers-reduced-motion}`.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["layout-animation", "fade", "easing", "prefers-reduced-motion"],
      },
    ],
  },
});
