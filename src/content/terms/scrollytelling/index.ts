import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "scrollytelling",
  name: "Scrollytelling",
  cn: "滚动叙事",
  cat: "页面布局",
  quote:
    "想做成那种边往下滑边讲故事的页面：左侧或背景的图表和画面一直固定在舞台上，每滚到下一段解说，画面就平滑变到对应重点。",
  tagline:
    "将固定可视化舞台与分段滚动文字绑定，随读者滚动进度逐步切换画面焦点以推进故事的交互式页面结构。",
  desc: "数据新闻专题、旗舰产品发布会页面或年度报告常采用滚动叙事：把核心图表、地图或产品模型用 `position: sticky` 固定在舞台上，右侧或浮层依次滚过 3–6 个解说章节，每进入一章舞台就高亮对应曲线或平滑变形。它适合按顺序讲清一条因果或演变脉络；需要用户自由查询、跳转或反复核对参数时，普通文档与目录导航比长滚动叙事更高效。",
  aliases: ["滚屏叙事", "滚动故事页", "Scroll Storytelling", "长滚屏叙事", "交互式滚动叙事"],
  prerequisites: ["scroll-driven-animation", "sticky"],
  references: [
    {
      title: "滚动叙事的交互与可用性实践",
      title_en: "Scrollytelling: How to Tell Stories with Scroll",
      source: "The Pudding",
      url: "https://pudding.cool/process/how-to-implement-scrollytelling/",
    },
    {
      title: "使用 Intersection Observer 驱动章节切换",
      title_en: "Intersection Observer API (MDN)",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API",
    },
  ],
  distinctions: [
    {
      targetId: "single-page-layout",
      label: "单页布局",
      text: "{c:single-page-layout} 泛指把所有区块按顺序排在一条长页面里，各区块大多彼此独立；{c:scrollytelling} 强调“固定舞台 + 滚动章节”的连续状态联动，把滚动当成推进剧情的时间轴。",
    },
    {
      targetId: "scroll-driven-animation",
      label: "滚动驱动动画",
      text: "{c:scroll-driven-animation} 是把某个 CSS 动效直接绑定到滚动进度的底层技术；{c:scrollytelling} 是一整套以故事章节、固定视觉舞台和阅读节奏为核心的叙事布局模式。",
    },
  ],
  learning: {
    assumes: "看过新闻专题页或苹果式产品发布页，边向下滚动、屏幕上的图表或产品图跟着逐步变化。",
    outcome:
      "能向 AI 说清固定舞台与章节的联动方式、点击跳过/跳转入口、禁止劫持滚动、减少动效降级与手机端重排方案。",
  },
  lessonPractice: {
    title:
      "团队做了一个产品滚动叙事页，但用户反馈：滚轮轻轻一划页面就强行接管滚动条、想直接跳到第 3 章也跳不过去，在手机上固定图表还把一半解说文字盖住了。应该怎么改？",
    options: [
      {
        id: "native-scroll-and-jump",
        label: "保留原生滚动不劫持滚轮，增加可点击章节锚点，并在手机端改为上下清晰的图文分节",
        feedback:
          "对。好的滚动叙事始终尊重原生滚动手势、提供直接跳章入口，并在窄屏下用清晰上下排版避免舞台遮挡文字。",
        correct: true,
      },
      {
        id: "lock-scroll-slower",
        label: "把滚动劫持得更慢一点，强迫用户每个章节至少停留 5 秒才能继续下滑",
        feedback: "强行锁住或拖慢滚动条是最令读者反感的交互模式之一，会直接导致跳出。",
        correct: false,
      },
      {
        id: "remove-text",
        label: "把所有章节文字都删掉，只留一张全屏自动播放的动画",
        feedback:
          "没有章节文字与阶段锚点就失去了“图文互证的叙事结构”，也无法让用户按自己的节奏阅读。",
        correct: false,
      },
    ],
    en: {
      title:
        "Users say your Scrollytelling page hijacks their mouse wheel, offers no way to jump to chapter 3, and lets the sticky chart cover half the caption on phones. What is the right fix?",
      options: [
        {
          id: "native-scroll-and-jump",
          label:
            "Keep native scrolling without scroll-jacking, add clickable chapter jumps, and stack visuals cleanly on mobile",
          feedback:
            "Correct. Great scrollytelling preserves native scroll physics, lets readers jump directly between beats, and avoids overlapping visuals over captions on small screens.",
          correct: true,
        },
        {
          id: "lock-scroll-slower",
          label: "Slow down the scroll hijack further so readers must pause 5 seconds per chapter",
          feedback:
            "Locking or throttling the user's scroll wheel is one of the fastest ways to frustrate readers into leaving.",
          correct: false,
        },
        {
          id: "remove-text",
          label: "Delete all narrative captions and replace the page with an auto-playing video",
          feedback:
            "Removing narrative beats breaks the reader-paced synchronization between copy and visual evidence.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请用滚动叙事（Scrollytelling）结构做一个三幕数据故事区：桌面端左侧为 `position: sticky` 固定可视化舞台（展示折线图与高亮指标卡），右侧为 3 个可滚动且可直接点击跳转的叙事章节；当某章节进入视口中段（用 Intersection Observer 监听）或被点击时，左侧舞台平滑过渡到对应数据焦点。严禁劫持原生滚轮速度，开启 prefers-reduced-motion 时改为即时切换状态，手机窄屏下改为顶部紧凑舞台或逐节上下图文排布。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Build a three-act Scrollytelling section: on desktop, keep a `position: sticky` visual stage on the left (chart plus highlighted metric callout) synchronized with 3 scrollable, clickable narrative steps on the right via Intersection Observer. Smoothly transition the stage focus as each step enters view or is clicked. Never hijack native scroll speed, switch states instantaneously under prefers-reduced-motion, and on mobile widths stack cleanly or pin a compact non-overlapping visual above the copy.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="lex-card lex-scrolly"><div class="lex-sc-grid"><div class="lex-sc-stage"><span class="lex-sc-badge">PHASE 02</span><svg class="lex-sc-chart" viewBox="0 0 120 52" aria-hidden="true"><path d="M6 42 C 28 40, 40 28, 62 22 C 84 16, 98 12, 114 8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="62" cy="22" r="4.5" class="lex-sc-node"/></svg><span class="lex-sc-metric">+64% 留存</span></div><div class="lex-sc-steps"><div class="lex-sc-step"><i></i><span>01 基线</span></div><div class="lex-sc-step is-on"><i></i><span>02 拐点</span></div><div class="lex-sc-step"><i></i><span>03 跃升</span></div></div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "滚动右侧故事章节或直接点击切换，观察左侧可视化舞台平滑变形",
      visualKind: "scrollytelling",
      example: {
        label: "滚动叙事固定舞台联动演示",
        steps: [
          {
            id: "scrollytelling__act1",
            label: "01 基线观察",
            demo: '<header class="record-header"><strong>第一幕 · 初始基线（32%）</strong><span class="record-status">固定舞台就绪</span></header><div class="record-content"><div class="record-row"><span>舞台焦点</span><strong>高亮第 1 阶段平缓曲线，说明尚未优化前的起点</strong></div></div>',
            caption:
              "第 1 章确立故事起点：固定在左侧的数据舞台聚焦初始基线区间，让读者先看懂坐标系。",
            action: {
              label: "推进到第 2 幕拐点",
              target: "scrollytelling__act2",
            },
          },
          {
            id: "scrollytelling__act2",
            label: "02 关键拐点",
            demo: '<header class="record-header"><strong>第二幕 · 体验拐点（64%）</strong><span class="record-status is-success">舞台平滑聚焦</span></header><div class="record-content"><div class="record-row"><span>舞台焦点</span><strong class="is-success">无需重绘整页，同一张图平滑移动焦点并展开增长标注</strong></div></div>',
            caption:
              "滚到第 2 章时，左侧仍是同一张图，但焦点圆点、柱高与标注平滑过渡到关键拐点，前后对比一目了然。",
            action: {
              label: "推进到第 3 幕跃升",
              target: "scrollytelling__act3",
            },
          },
          {
            id: "scrollytelling__act3",
            label: "03 稳定跃升",
            demo: '<header class="record-header"><strong>第三幕 · 规模跃升（91%）</strong><span class="record-status is-success">闭环收束</span></header><div class="record-content"><div class="record-row"><span>舞台焦点</span><strong class="is-success">全曲线收束点亮，总结完整演进脉络并保留跳章入口</strong></div></div>',
            caption:
              "第 3 章收束整条演变路径，读者既能顺着滚完，也可以随时点击章节按钮回看任意一幕。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "做好滚动叙事的 2 个关键原则",
      items: [
        {
          title: "保持同一舞台连续变形，避免每章生硬换图",
          text: "滚动叙事的魔力在于“空间连续性”：同一张图表或模型留在原地，只改变高亮区域、数据曲线或镜头视角，读者不用每滑一屏都重新理解新画面。",
        },
        {
          title: "绝不劫持原生滚动，并提供章节直达",
          text: "用 Intersection Observer 被动监听滚动进度，不要接管鼠标滚轮速度；同时提供可点击的章节进度点，方便想快速定位或二次回看的读者直接跳转。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "不是所有内容都适合做成滚动叙事",
      text: "API 文档、定价对比、后台表单或工具型帮助页需要用户快速检索和随意跳转，强行做成需要滚十屏才能看完的叙事页只会拖慢效率。把滚动叙事留给有明确起承转合的品牌故事与数据专题。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["sticky-split", "scroll-driven-animation", "single-page-layout"],
    },
  ],
  en: {
    quote:
      "Build a story page where the chart stays pinned on stage and smoothly shifts focus as you scroll down through each chapter.",
    tagline:
      "An interactive narrative layout that pins a shared visual stage and transitions its focus in sync with scrolling story chapters.",
    desc: "Data journalism features, flagship product launches, and annual reports often pin a chart, map, or product model with `position: sticky` while 3–6 narrative beats scroll alongside it, updating the stage as each beat enters view. Use it when sequential storytelling clarifies change over time; for reference docs or pricing tables, direct navigation beats long linear scrolling.",
    demo: '<div class="lex-card lex-scrolly"><div class="lex-sc-grid"><div class="lex-sc-stage"><span class="lex-sc-badge">PHASE 02</span><svg class="lex-sc-chart" viewBox="0 0 120 52" aria-hidden="true"><path d="M6 42 C 28 40, 40 28, 62 22 C 84 16, 98 12, 114 8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="62" cy="22" r="4.5" class="lex-sc-node"/></svg><span class="lex-sc-metric">+64% lift</span></div><div class="lex-sc-steps"><div class="lex-sc-step"><i></i><span>01 Base</span></div><div class="lex-sc-step is-on"><i></i><span>02 Shift</span></div><div class="lex-sc-step"><i></i><span>03 Peak</span></div></div></div></div>',
    learning: {
      assumes:
        "You have read interactive news features or product launch pages where a pinned visual evolves as you scroll.",
      outcome:
        "Specify sticky-stage transitions, chapter-jump controls, native scroll preservation, reduced-motion handling, and mobile layout behavior.",
    },
    distinctions: [
      {
        targetId: "single-page-layout",
        label: "Single-Page Layout",
        text: "{c:single-page-layout} stacks independent sections on one long page. {c:scrollytelling} tightly couples scrolling text beats to a persistent visual stage so scroll acts like a story timeline.",
      },
      {
        targetId: "scroll-driven-animation",
        label: "Scroll-driven Animation",
        text: "{c:scroll-driven-animation} is the low-level mechanism tying CSS animation progress to scroll position. {c:scrollytelling} is the full editorial pattern combining chapters, a pinned stage, and narrative pacing.",
      },
    ],
    lessonPractice: {
      title:
        "Users say your Scrollytelling page hijacks their mouse wheel, offers no way to jump to chapter 3, and lets the sticky chart cover half the caption on phones. What is the right fix?",
      options: [
        {
          id: "native-scroll-and-jump",
          label:
            "Keep native scrolling without scroll-jacking, add clickable chapter jumps, and stack visuals cleanly on mobile",
          feedback:
            "Correct. Great scrollytelling preserves native scroll physics, lets readers jump directly between beats, and avoids overlapping visuals over captions on small screens.",
          correct: true,
        },
        {
          id: "lock-scroll-slower",
          label: "Slow down the scroll hijack further so readers must pause 5 seconds per chapter",
          feedback:
            "Locking or throttling the user's scroll wheel is one of the fastest ways to frustrate readers into leaving.",
          correct: false,
        },
        {
          id: "remove-text",
          label: "Delete all narrative captions and replace the page with an auto-playing video",
          feedback:
            "Removing narrative beats breaks the reader-paced synchronization between copy and visual evidence.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Build a three-act Scrollytelling section: on desktop, keep a `position: sticky` visual stage on the left (chart plus highlighted metric callout) synchronized with 3 scrollable, clickable narrative steps on the right via Intersection Observer. Smoothly transition the stage focus as each step enters view or is clicked. Never hijack native scroll speed, switch states instantaneously under prefers-reduced-motion, and on mobile widths stack cleanly or pin a compact non-overlapping visual above the copy.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Scroll or click through the three story beats to watch the pinned stage morph",
        visualKind: "scrollytelling",
        example: {
          label: "Scrollytelling sticky stage demo",
          steps: [
            {
              id: "scrollytelling__act1",
              label: "01 Baseline",
              demo: '<header class="record-header"><strong>Act 1 · Starting baseline (32%)</strong><span class="record-status">Stage anchored</span></header><div class="record-content"><div class="record-row"><span>Stage focus</span><strong>Highlights the opening segment so readers orient to the chart</strong></div></div>',
              caption:
                "Act 1 establishes the baseline on the pinned stage so readers understand the axes before changes occur.",
              action: {
                label: "Advance to Act 2 inflection",
                target: "scrollytelling__act2",
              },
            },
            {
              id: "scrollytelling__act2",
              label: "02 Inflection",
              demo: '<header class="record-header"><strong>Act 2 · Inflection point (64%)</strong><span class="record-status is-success">Smooth focus shift</span></header><div class="record-content"><div class="record-row"><span>Stage focus</span><strong class="is-success">The same chart stays pinned while the focal marker and callout shift</strong></div></div>',
              caption:
                "Scrolling to Act 2 keeps the same visual frame in place while smoothly shifting the highlight to the turning point.",
              action: {
                label: "Advance to Act 3 scale",
                target: "scrollytelling__act3",
              },
            },
            {
              id: "scrollytelling__act3",
              label: "03 Scale",
              demo: '<header class="record-header"><strong>Act 3 · Full lift (91%)</strong><span class="record-status is-success">Story resolved</span></header><div class="record-content"><div class="record-row"><span>Stage focus</span><strong class="is-success">Reveals the full trajectory while keeping direct jump controls accessible</strong></div></div>',
              caption:
                "Act 3 completes the arc, and clickable chapter pills let readers revisit any beat instantly.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Two principles behind effective Scrollytelling",
        items: [
          {
            title: "Morph one continuous stage instead of swapping unrelated images",
            text: "Spatial continuity is what makes scrollytelling intuitive: keeping the same chart or model pinned while shifting highlights lets readers see change immediately.",
          },
          {
            title: "Preserve native scrolling and offer chapter jumps",
            text: "Observe scroll passively with Intersection Observer rather than hijacking wheel physics, and always give readers clickable chapter pills to jump directly.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Not every page should be Scrollytelling",
        text: "API docs, pricing tables, and dashboards require instant scanning and random access. Save Scrollytelling for sequential brand stories, launches, and data narratives with a clear arc.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["sticky-split", "scroll-driven-animation", "single-page-layout"],
      },
    ],
  },
});
