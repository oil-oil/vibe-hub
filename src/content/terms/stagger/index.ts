import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "stagger",
  name: "Stagger",
  cn: "交错入场",
  cat: "动画",
  quote: "这组卡片不要一窝蜂同时闪出来，能不能按顺序一个接一个出现，带点节奏感？",
  tagline: "让同一组元素按固定小间隔依次启动同一段动效，形成有先后顺序的节奏。",
  desc: "仪表盘指标卡或功能网格首次出现时，给相邻卡片依次错开几十毫秒延迟，视线更容易顺着顺序扫过。交错间隔不能随列表无限叠加，超过一屏的长列表应封顶延迟或只对首屏前几项生效，并在开启减少动效时直接呈现。",
  aliases: ["交错动画", "错峰入场", "顺序入场", "Stagger Animation", "级联入场"],
  prerequisites: ["transition", "animation"],
  references: [
    {
      title: "CSS animation-delay 属性",
      title_en: "CSS animation-delay",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-delay",
    },
    {
      title: "Material Design 动效编排与交错节奏",
      title_en: "Material Design Motion Choreography",
      source: "Material Design",
      url: "https://m2.material.io/design/motion/choreography.html",
    },
  ],
  distinctions: [
    {
      targetId: "animation",
      label: "动画",
      text: "{c:animation} 负责定义单个元素本身怎样动；{c:stagger} 负责编排同一组多个元素的启动时间差，让它们依次开始而不是同时启动。",
    },
    {
      targetId: "easing",
      label: "缓动",
      text: "{c:easing} 控制单个动作在播放过程中的加速和减速曲线；{c:stagger} 控制相邻元素之间相隔多久才轮到下一个开始。",
    },
  ],
  learning: {
    assumes: "见过网页卡片或列表项陆续淡入出现的效果。",
    outcome:
      "能合理设定交错间隔与总时长上限，避免长列表尾部迟迟不出现，并在减少动效下提供即时显示方案。",
  },
  lessonPractice: {
    title:
      "商品列表一次加载 40 张卡片，给每张卡片按序号叠加 100ms 交错延迟后，用户抱怨滚到下面一片空白。怎样调整更合适？",
    options: [
      {
        id: "cap-visible-stagger",
        label: "缩小单步间隔并封顶总延迟，只对首批可见卡片做交错入场",
        feedback:
          "对。40 项直接累加 100ms 会让最后一张等 4 秒才开始显现；缩短间隔并限制参与交错的范围才能兼顾节奏与可读性。",
        correct: true,
      },
      {
        id: "increase-duration",
        label: "保留每张 100ms 的累加延迟，同时把单张卡片的淡入时长拉长到 1 秒",
        feedback:
          "拉长单张时长只会让整组呈现更拖沓，无法解决后排卡片需要等待几秒才开始显示的问题。",
        correct: false,
      },
      {
        id: "loop-stagger",
        label: "把所有卡片改成无限循环依次闪烁，提醒用户下面还有更多内容",
        feedback:
          "持续循环闪烁会严重干扰浏览和阅读，交错入场应是一次性出场节奏，而不是常驻干扰动效。",
        correct: false,
      },
    ],
    en: {
      title:
        "A product grid loads 40 cards with a 100ms cumulative stagger delay per card, leaving lower cards blank when users scroll. How should you fix it?",
      options: [
        {
          id: "cap-visible-stagger",
          label:
            "Shorten the step delay, cap total stagger time, and stagger only the first visible group",
          feedback:
            "Correct. Accumulating 100ms across 40 items delays the last card by 4 seconds; tightening the step and capping the range preserves rhythm without stalling content.",
          correct: true,
        },
        {
          id: "increase-duration",
          label: "Keep the 100ms cumulative delay per item and extend each card fade to 1 second",
          feedback:
            "Longer per-item duration makes the entrance even slower and leaves later cards waiting seconds before appearing.",
          correct: false,
        },
        {
          id: "loop-stagger",
          label:
            "Turn the staggered fade into an infinite wave so users notice there are more items below",
          feedback:
            "Looping movement disrupts scanning and reading; stagger belongs to one-time entrances, not permanent background animation.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给首页这组功能卡片加上轻微的交错入场（stagger）：每张卡片间隔约 50ms 依次淡入上移，同时设置总延迟上限（只对前 6 张生效，超出的直接显示），不要让长列表尾部久等。开启 prefers-reduced-motion 时直接显示全部卡片。改完后分别验证 4 张和 12 张卡片时的呈现节奏。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a subtle stagger entrance to this feature card grid: offset each card by about 50ms with a short fade-and-rise, and cap the stagger to the first 6 visible cards so longer lists never keep later items waiting. Show all cards immediately under prefers-reduced-motion, and verify the pacing with both 4 cards and 12 cards.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="mex-card mex-stagger"><div class="mex-c-stagger-grid"><div class="mex-stagger-mini is-c1"><span class="mex-stagger-bar"></span><div class="mex-stagger-top"><span>访问量</span><em>+0ms</em></div><div class="mex-stagger-val"><b>12.4k</b><i class="mex-stagger-fill" style="--w:86%"></i></div></div><div class="mex-stagger-mini is-c2"><span class="mex-stagger-bar"></span><div class="mex-stagger-top"><span>新用户</span><em>+55ms</em></div><div class="mex-stagger-val"><b>326</b><i class="mex-stagger-fill" style="--w:68%"></i></div></div><div class="mex-stagger-mini is-c3"><span class="mex-stagger-bar"></span><div class="mex-stagger-top"><span>转化率</span><em>+110ms</em></div><div class="mex-stagger-val"><b>4.6%</b><i class="mex-stagger-fill" style="--w:54%"></i></div></div><div class="mex-stagger-mini is-c4"><span class="mex-stagger-bar"></span><div class="mex-stagger-top"><span>留存率</span><em>+165ms</em></div><div class="mex-stagger-val"><b>68%</b><i class="mex-stagger-fill" style="--w:76%"></i></div></div></div><div class="mex-stagger-wave" aria-hidden="true"><i class="is-w1"></i><i class="is-w2"></i><i class="is-w3"></i><i class="is-w4"></i></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "切换间隔并重播，对比同时出现、克制交错和延迟过长",
      visualKind: "stagger",
      example: {
        label: "交错入场节奏对比示例",
        steps: [
          {
            id: "stagger__simultaneous",
            label: "同时出现",
            demo: '<header class="record-header"><strong>卡片网格 · 延迟 0ms</strong><span class="record-status">同步闪出</span></header><div class="record-content"><div class="record-row"><span>4 张卡片启动时间</span><strong>0ms / 0ms / 0ms / 0ms</strong></div></div>',
            caption: "所有卡片在同一时刻出现，虽然快，但成组内容缺少从前到后的视觉引导。",
            action: {
              label: "切换为克制交错（55ms）",
              target: "stagger__balanced",
            },
          },
          {
            id: "stagger__balanced",
            label: "克制交错",
            demo: '<header class="record-header"><strong>卡片网格 · 步长 55ms</strong><span class="record-status is-success">节奏清晰</span></header><div class="record-content"><div class="record-row"><span>4 张卡片启动时间</span><strong class="is-success">0ms → 55ms → 110ms → 165ms</strong></div></div>',
            caption: "相邻卡片按约 40–60ms 依次启动，整组在半秒内收尾，既带节奏又不拖慢阅读。",
            action: {
              label: "对比延迟过长的问题",
              target: "stagger__overlong",
            },
          },
          {
            id: "stagger__overlong",
            label: "延迟过长",
            demo: '<header class="record-header"><strong>卡片网格 · 步长 220ms</strong><span class="record-status is-error">尾部等待太久</span></header><div class="record-content"><div class="record-row"><span>长列表第 8 张启动时间</span><strong class="is-error">1540ms（用户以为没加载出来）</strong></div></div>',
            caption:
              "步长过大或列表项太多却不封顶时，后面的内容会迟迟才出现，让人误以为卡顿或白屏。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "交错入场怎么用才顺手",
      items: [
        {
          title: "短间隔、短总时长",
          text: "常见步长在 30ms 到 70ms 之间，让上一张还没完全停稳时下一张就接上，连成一道波浪，而不是一张播完等半天再播下一张。",
        },
        {
          title: "长列表必须封顶",
          text: "如果列表有几十项，直接用 `序号 × 步长` 会把尾部拖到几秒后。通常只对首屏前几项做交错，或给总延迟设上限（例如不超过 300ms）。",
        },
        {
          title: "顺序要顺着阅读方向",
          text: "交错顺序应和卡片排列一致（从上到下、从左到右），不要随机乱跳，否则会让视线来回折返。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "不要在高频重复切换里滥用交错",
      text: "搜索框每敲一个字就刷新的结果列表、频繁切换的标签页，如果每次都重新播一遍交错入场，反而会让操作显得黏滞。此时直接显示或极短淡入更合适，并在 `{c:prefers-reduced-motion}` 开启时跳过延迟。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["easing", "fade", "layout-animation", "prefers-reduced-motion"],
    },
  ],
  en: {
    quote:
      "Instead of all these cards popping in at the exact same moment, can they appear one after another with a light rhythm?",
    tagline:
      "Starting the same animation across a group of items with a small sequential delay between neighbors.",
    desc: "When dashboard cards or a feature grid first appear, offsetting each item by a few tens of milliseconds guides the eye naturally down the group. Never let delays accumulate endlessly on long lists—cap the total delay or stagger only the first visible items, and display everything immediately under reduced motion.",
    demo: '<div class="mex-card mex-stagger"><div class="mex-c-stagger-grid"><div class="mex-stagger-mini is-c1"><span class="mex-stagger-bar"></span><div class="mex-stagger-top"><span>Visits</span><em>+0ms</em></div><div class="mex-stagger-val"><b>12.4k</b><i class="mex-stagger-fill" style="--w:86%"></i></div></div><div class="mex-stagger-mini is-c2"><span class="mex-stagger-bar"></span><div class="mex-stagger-top"><span>Users</span><em>+55ms</em></div><div class="mex-stagger-val"><b>326</b><i class="mex-stagger-fill" style="--w:68%"></i></div></div><div class="mex-stagger-mini is-c3"><span class="mex-stagger-bar"></span><div class="mex-stagger-top"><span>Conv.</span><em>+110ms</em></div><div class="mex-stagger-val"><b>4.6%</b><i class="mex-stagger-fill" style="--w:54%"></i></div></div><div class="mex-stagger-mini is-c4"><span class="mex-stagger-bar"></span><div class="mex-stagger-top"><span>Retain</span><em>+165ms</em></div><div class="mex-stagger-val"><b>68%</b><i class="mex-stagger-fill" style="--w:76%"></i></div></div></div><div class="mex-stagger-wave" aria-hidden="true"><i class="is-w1"></i><i class="is-w2"></i><i class="is-w3"></i><i class="is-w4"></i></div></div>',
    learning: {
      assumes: "You have seen cards or list rows enter sequentially on a webpage.",
      outcome:
        "Choose a restrained stagger step and total cap so long lists never leave trailing items waiting, with an immediate fallback for reduced motion.",
    },
    distinctions: [
      {
        targetId: "animation",
        label: "Animation",
        text: "{c:animation} defines how a single element moves. {c:stagger} coordinates the start-time offset across a group of elements so they enter in sequence rather than at once.",
      },
      {
        targetId: "easing",
        label: "Easing",
        text: "{c:easing} shapes how one movement accelerates and slows down over time. {c:stagger} sets the gap before the next sibling begins its movement.",
      },
    ],
    lessonPractice: {
      title:
        "A product grid loads 40 cards with a 100ms cumulative stagger delay per card, leaving lower cards blank when users scroll. How should you fix it?",
      options: [
        {
          id: "cap-visible-stagger",
          label:
            "Shorten the step delay, cap total stagger time, and stagger only the first visible group",
          feedback:
            "Correct. Accumulating 100ms across 40 items delays the last card by 4 seconds; tightening the step and capping the range preserves rhythm without stalling content.",
          correct: true,
        },
        {
          id: "increase-duration",
          label: "Keep the 100ms cumulative delay per item and extend each card fade to 1 second",
          feedback:
            "Longer per-item duration makes the entrance even slower and leaves later cards waiting seconds before appearing.",
          correct: false,
        },
        {
          id: "loop-stagger",
          label:
            "Turn the staggered fade into an infinite wave so users notice there are more items below",
          feedback:
            "Looping movement disrupts scanning and reading; stagger belongs to one-time entrances, not permanent background animation.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a subtle stagger entrance to this feature card grid: offset each card by about 50ms with a short fade-and-rise, and cap the stagger to the first 6 visible cards so longer lists never keep later items waiting. Show all cards immediately under prefers-reduced-motion, and verify the pacing with both 4 cards and 12 cards.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Switch stagger intervals and replay to compare pacing",
        visualKind: "stagger",
        example: {
          label: "Stagger pacing comparison",
          steps: [
            {
              id: "stagger__simultaneous",
              label: "All at once",
              demo: '<header class="record-header"><strong>Card grid · 0ms offset</strong><span class="record-status">Simultaneous</span></header><div class="record-content"><div class="record-row"><span>Start times (4 cards)</span><strong>0ms / 0ms / 0ms / 0ms</strong></div></div>',
              caption:
                "Every card appears at the same instant—fast, but without directional rhythm across the group.",
              action: {
                label: "Try balanced stagger (55ms)",
                target: "stagger__balanced",
              },
            },
            {
              id: "stagger__balanced",
              label: "Balanced stagger",
              demo: '<header class="record-header"><strong>Card grid · 55ms step</strong><span class="record-status is-success">Crisp wave</span></header><div class="record-content"><div class="record-row"><span>Start times (4 cards)</span><strong class="is-success">0ms → 55ms → 110ms → 165ms</strong></div></div>',
              caption:
                "Each item starts ~40–60ms after the previous one, finishing quickly while guiding the eye.",
              action: {
                label: "Compare overlong delay",
                target: "stagger__overlong",
              },
            },
            {
              id: "stagger__overlong",
              label: "Overlong delay",
              demo: '<header class="record-header"><strong>Card grid · 220ms step</strong><span class="record-status is-error">Trailing items stall</span></header><div class="record-content"><div class="record-row"><span>8th item start time</span><strong class="is-error">1540ms (looks stuck or empty)</strong></div></div>',
              caption:
                "Large steps or uncapped lists leave later items blank long enough to feel broken.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "How to keep stagger useful",
        items: [
          {
            title: "Short step, short total window",
            text: "A typical step is 30–70ms so each item overlaps the previous one in a smooth wave instead of waiting for one card to finish before the next starts.",
          },
          {
            title: "Always cap long lists",
            text: "Multiplying `index × delay` across dozens of rows pushes trailing items seconds behind. Stagger only the first few visible items or cap total delay (for example at ~300ms).",
          },
          {
            title: "Follow reading order",
            text: "Stagger top-to-bottom or left-to-right matching the visual grid rather than popping items in random order.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Avoid re-staggering on rapid updates",
        text: "Search results that update on every keystroke or tabs users click rapidly feel sluggish if they replay a stagger on every update. Render immediately or use a minimal fade, and remove stagger delays when `{c:prefers-reduced-motion}` is enabled.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["easing", "fade", "layout-animation", "prefers-reduced-motion"],
      },
    ],
  },
});
