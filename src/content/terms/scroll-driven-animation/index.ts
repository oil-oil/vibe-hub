import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "scroll-driven-animation",
  name: "Scroll-driven Animation",
  cn: "滚动驱动动画",
  cat: "动画",
  quote:
    "想让文章顶部的阅读进度条跟着我往下滚一点点变长，往回滚还能退回去，不要滚到位置就自己播完。",
  tagline: "把动画进度直接绑定到滚动位置而非时间流逝的动效方式，滚多少播多少、回滚即倒放。",
  desc: "长文章顶部的阅读进度条，或产品介绍页随滚动逐步放大的展图，都适合滚动驱动动画（CSS 中可用 `animation-timeline: scroll()` 或 `view()`）。它和“滚进视口后按时间自动播完”不同：手指停住画面就停在当前帧，往回滚就会原路倒退；不要拿它绑死正文可读性，并要考虑旧浏览器降级和减少动效设置。",
  aliases: ["滚动联动动画", "跟滚动画", "animation-timeline", "Scroll Timeline", "Scrub 动画"],
  prerequisites: ["animation", "keyframe"],
  references: [
    {
      title: "CSS 滚动驱动动画（Scroll-driven animations）",
      title_en: "CSS scroll-driven animations",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations",
    },
    {
      title: "使用滚动驱动动画为元素添加动画",
      title_en: "Animate elements on scroll with Scroll-driven animations",
      source: "Chrome for Developers",
      url: "https://developer.chrome.com/docs/css-ui/scroll-driven-animations",
    },
  ],
  distinctions: [
    {
      targetId: "parallax",
      label: "视差滚动",
      text: "{c:scroll-driven-animation} 是把任意动效进度（如进度条伸缩、旋转、透明度变化）绑定到滚动位置的总机制；{c:parallax} 只是其中专门靠背景与前景不同移速营造景深层次的一类效果。",
    },
    {
      targetId: "sticky",
      label: "吸顶",
      text: "{c:sticky} 让导航或表头在滚到指定位置后固定停留，本身不改变元素样式进度；{c:scroll-driven-animation} 是让元素属性随滚动距离连续变化。",
    },
  ],
  learning: {
    assumes: "刷过带顶部阅读进度条或随滚动展开画面的长网页。",
    outcome:
      "能明确区分“随滚动条精确同步（滚动驱动）”和“滚到视口按时间播一次（滚动触发）”，并验收回滚、停滚与降级状态。",
  },
  lessonPractice: {
    title:
      "长文章顶部的阅读进度条需要随时反映当前读到百分之几，用户往上回看时也要跟着缩短。哪种机制更准确？",
    options: [
      {
        id: "bind-scroll-progress",
        label: "用滚动驱动动画，把进度条宽度比例直接绑定到滚动进度",
        feedback:
          "对。滚动驱动把动画进度和滚动条 1:1 绑定，停滚就停在当前比例，回滚自动缩短，始终如实反映阅读位置。",
        correct: true,
      },
      {
        id: "time-based-trigger",
        label: "滚过首屏后触发一次 2 秒的定时动画，让进度条自动走满到 100%",
        feedback:
          "按时间自动播完的动画和用户实际阅读位置脱节，停在半路也会走满，往上回滚也不会退回。",
        correct: false,
      },
      {
        id: "infinite-keyframe",
        label: "给进度条加一个无限循环的关键帧动画，持续来回伸缩提示页面可滚动",
        feedback: "无限循环无法表达真实阅读进度，反而会在页面顶部持续晃动分散阅读注意力。",
        correct: false,
      },
    ],
    en: {
      title:
        "A reading progress bar at the top of an article must always reflect how far down the reader is, shrinking again when they scroll back up. Which mechanism fits?",
      options: [
        {
          id: "bind-scroll-progress",
          label:
            "Use a scroll-driven animation that binds the bar's scale directly to scroll progress",
          feedback:
            "Correct. Scroll-driven animation links progress 1:1 with scroll position, pausing when scrolling stops and reversing automatically when scrolling up.",
          correct: true,
        },
        {
          id: "time-based-trigger",
          label:
            "Trigger a 2-second time-based animation once past the fold so the bar fills to 100%",
          feedback:
            "A time-based animation disconnects from real reading position—it finishes even if the user stops halfway and will not shrink when scrolling back up.",
          correct: false,
        },
        {
          id: "infinite-keyframe",
          label:
            "Add an infinite looping keyframe that stretches back and forth to hint the page scrolls",
          feedback:
            "A looping bar never reflects actual position and creates distracting constant movement at the top of reading content.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请用滚动驱动动画给文章页顶部做一个阅读进度条：进度严格跟着页面纵向滚动位置从 0% 到 100% 伸缩，优先使用 CSS `animation-timeline: scroll()`（对不支持的浏览器做轻量平滑降级），用 `transform: scaleX()` 避免重排。改完后验证往下滚、停在中间、往上回滚以及在 prefers-reduced-motion 下的显示效果。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a reading progress bar at the top of the article page using a scroll-driven animation: map vertical scroll progress 0%–100% directly to `transform: scaleX()` via CSS `animation-timeline: scroll()` with a lightweight fallback for unsupported browsers. Verify scrolling down, pausing midway, scrolling back up, and behavior under prefers-reduced-motion.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="mex-card mex-scroll"><div class="mex-browser"><div class="mex-browser-bar"><span class="mex-browser-dots"><i></i><i></i><i></i></span><span class="mex-browser-url">article / release-notes</span><span class="mex-browser-pct">scroll()</span></div><div class="mex-scroll-track"><i class="mex-c-scroll-fill"></i></div><div class="mex-browser-body"><div class="mex-browser-content"><div class="mex-c-scroll-hero"><span class="mex-scroll-thumb"></span><div class="mex-scroll-meta"><b>2026 发布手记</b><i></i></div></div><div class="mex-c-scroll-para"><i style="width:94%"></i><i style="width:78%"></i><i style="width:62%"></i></div></div><div class="mex-scrollbar"><i class="mex-scrollbar-thumb"></i></div></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "拖动滚动条，对比“滚动驱动”和“滚动触发”的差别",
      visualKind: "scroll-driven-animation",
      example: {
        label: "滚动驱动 vs 滚动触发交互对照",
        steps: [
          {
            id: "scroll-driven-animation__scrub",
            label: "滚动驱动（绑进度）",
            demo: '<header class="record-header"><strong>阅读进度与展图 · animation-timeline</strong><span class="record-status is-success">1:1 跟随滚动条</span></header><div class="record-content"><div class="record-row"><span>行为特征</span><strong class="is-success">滚多少播多少 · 停住即停 · 回滚即倒放</strong></div></div>',
            caption:
              "拖动滑块或滚动页面时，进度条和展图缩放严格跟着当前滚动百分比走，往回滚会立刻退回。",
            action: {
              label: "对比滚动触发（按时间播完）",
              target: "scroll-driven-animation__trigger",
            },
          },
          {
            id: "scroll-driven-animation__trigger",
            label: "滚动触发（按时间播）",
            demo: '<header class="record-header"><strong>视口触发 · IntersectionObserver</strong><span class="record-status">过线后自动播完</span></header><div class="record-content"><div class="record-row"><span>行为特征</span><strong>滚到阈值就按固定时长播到 100%，不会随回滚倒退</strong></div></div>',
            caption:
              "滚动触发只是用滚动“按一下播放键”，一旦触发就按时间自己播完，适合区块一次性淡入，不适合进度条。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "滚动驱动和滚动触发怎么选",
      items: [
        {
          title: "要“跟手同步”选滚动驱动",
          text: "阅读进度条、随滚动收缩的页头、产品展示图按滚动进度缩放，需要“滚到哪停在哪、回滚能倒回去”，应把动画时间线绑定到滚动进度（CSS `scroll()` / `view()`）。",
        },
        {
          title: "只需“出现一次”选滚动触发",
          text: "普通文字块或卡片滚入屏幕后淡入一次，用视口进入触发（IntersectionObserver）按正常时长播完即可；若强绑滚动，用户滚一半停下时文字可能一直卡在半透明。",
        },
        {
          title: "优先用合成层属性并保留降级",
          text: "尽量只驱动 `transform` 和 `opacity`，避免每滚一像素都触发布局重算；同时用 `@supports (animation-timeline: scroll())` 保证旧浏览器仍能正常看清全部内容。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "不要让正文内容“不滚到头就看不见”",
      text: "把正文透明度或大段位移绑死在滚动进度上，很容易出现用户停在半屏时内容模糊、倾斜或只露一半的尴尬。还要尊重 `{c:prefers-reduced-motion}`，在减少动效开启时去掉大幅缩放位移，只保留进度条这类静态信息指示。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["parallax", "sticky", "keyframe", "prefers-reduced-motion"],
    },
  ],
  en: {
    quote:
      "I want the article's top progress bar to grow as I scroll down and shrink back when I scroll up, rather than playing on a timer once triggered.",
    tagline:
      "An animation whose playback progress is tied directly to scroll position instead of elapsed time—pausing when you stop and reversing when you scroll back.",
    desc: "Article reading progress bars and hero visuals that scale smoothly as you scroll down a product page are classic scroll-driven animations (using CSS `animation-timeline: scroll()` or `view()`). Unlike scroll-triggered animations that play to completion on a timer once visible, scroll-driven motion tracks scroll position 1:1. Always keep core text readable at every scroll offset, provide graceful fallback, and honor reduced motion.",
    demo: '<div class="mex-card mex-scroll"><div class="mex-browser"><div class="mex-browser-bar"><span class="mex-browser-dots"><i></i><i></i><i></i></span><span class="mex-browser-url">article / release-notes</span><span class="mex-browser-pct">scroll()</span></div><div class="mex-scroll-track"><i class="mex-c-scroll-fill"></i></div><div class="mex-browser-body"><div class="mex-browser-content"><div class="mex-c-scroll-hero"><span class="mex-scroll-thumb"></span><div class="mex-scroll-meta"><b>2026 Release Notes</b><i></i></div></div><div class="mex-c-scroll-para"><i style="width:94%"></i><i style="width:78%"></i><i style="width:62%"></i></div></div><div class="mex-scrollbar"><i class="mex-scrollbar-thumb"></i></div></div></div></div>',
    learning: {
      assumes:
        "You have scrolled long articles with a progress bar or product pages whose visuals respond to scrolling.",
      outcome:
        "Distinguish scroll-driven (position-scrubbed) from scroll-triggered (time-played) motion and verify pause, reverse, and fallback states.",
    },
    distinctions: [
      {
        targetId: "parallax",
        label: "Parallax",
        text: "{c:scroll-driven-animation} is the broader mechanism binding any animated property (progress bar, scale, rotation) to scroll position. {c:parallax} is one specific depth effect created by moving background and foreground layers at different speeds.",
      },
      {
        targetId: "sticky",
        label: "Sticky",
        text: "{c:sticky} pins an element like a header in place once scrolling reaches a threshold without interpolating its style progress. {c:scroll-driven-animation} continuously animates properties as scroll distance changes.",
      },
    ],
    lessonPractice: {
      title:
        "A reading progress bar at the top of an article must always reflect how far down the reader is, shrinking again when they scroll back up. Which mechanism fits?",
      options: [
        {
          id: "bind-scroll-progress",
          label:
            "Use a scroll-driven animation that binds the bar's scale directly to scroll progress",
          feedback:
            "Correct. Scroll-driven animation links progress 1:1 with scroll position, pausing when scrolling stops and reversing automatically when scrolling up.",
          correct: true,
        },
        {
          id: "time-based-trigger",
          label:
            "Trigger a 2-second time-based animation once past the fold so the bar fills to 100%",
          feedback:
            "A time-based animation disconnects from real reading position—it finishes even if the user stops halfway and will not shrink when scrolling back up.",
          correct: false,
        },
        {
          id: "infinite-keyframe",
          label:
            "Add an infinite looping keyframe that stretches back and forth to hint the page scrolls",
          feedback:
            "A looping bar never reflects actual position and creates distracting constant movement at the top of reading content.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a reading progress bar at the top of the article page using a scroll-driven animation: map vertical scroll progress 0%–100% directly to `transform: scaleX()` via CSS `animation-timeline: scroll()` with a lightweight fallback for unsupported browsers. Verify scrolling down, pausing midway, scrolling back up, and behavior under prefers-reduced-motion.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Drag the scroll position to compare scroll-driven vs scroll-triggered",
        visualKind: "scroll-driven-animation",
        example: {
          label: "Scroll-driven vs scroll-triggered interactive comparison",
          steps: [
            {
              id: "scroll-driven-animation__scrub",
              label: "Scroll-driven (scrubbed)",
              demo: '<header class="record-header"><strong>Progress bar &amp; visual · animation-timeline</strong><span class="record-status is-success">1:1 with scroll</span></header><div class="record-content"><div class="record-row"><span>Behavior</span><strong class="is-success">Scrubs with scroll · Pauses on stop · Reverses up</strong></div></div>',
              caption:
                "The progress bar and visual scale track your exact scroll percentage and reverse immediately when scrolling back.",
              action: {
                label: "Compare scroll-triggered",
                target: "scroll-driven-animation__trigger",
              },
            },
            {
              id: "scroll-driven-animation__trigger",
              label: "Scroll-triggered (timed)",
              demo: '<header class="record-header"><strong>Viewport trigger · IntersectionObserver</strong><span class="record-status">Plays on timer</span></header><div class="record-content"><div class="record-row"><span>Behavior</span><strong>Crosses threshold and plays to 100% on a clock; ignores scroll up</strong></div></div>',
              caption:
                "Scroll-triggered only presses play once an element enters view—good for one-time reveals, wrong for a reading meter.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Scroll-driven vs scroll-triggered: how to choose",
        items: [
          {
            title: "Choose scroll-driven for continuous sync",
            text: "Use CSS `scroll()` or `view()` timelines for reading progress bars, shrinking headers, or showcase visuals that should mirror scroll position forward and backward.",
          },
          {
            title: "Choose scroll-triggered for one-time entrances",
            text: "When a text block simply needs to fade in once it enters the viewport, a timed reveal avoids trapping text half-transparent if the reader stops halfway.",
          },
          {
            title: "Animate compositor properties and support fallbacks",
            text: "Stick to `transform` and `opacity` to avoid per-scroll reflow, and wrap enhancements with `@supports (animation-timeline: scroll())` so older browsers still display complete content.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Never make body text unreadable mid-scroll",
        text: "Binding core paragraph opacity or heavy rotation to scroll position can leave content faint or tilted whenever a reader pauses. Under `{c:prefers-reduced-motion}`, remove large zoom or travel while keeping clear informational indicators such as a reading bar.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["parallax", "sticky", "keyframe", "prefers-reduced-motion"],
      },
    ],
  },
});
