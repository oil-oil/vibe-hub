import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "rolling-counter",
  name: "Rolling Counter",
  cn: "数值滚动变化",
  cat: "动画",
  quote: "销售额和在线人数更新的时候，能不能像机械里程表一样平滑滚到新数字，不要生硬地一下跳变？",
  tagline: "在数值更新或首次呈现时，通过平滑插值或滚轮位移动画过渡到目标数字的动效。",
  desc: "仪表盘指标卡、实时营收看板或活动倒计时更新数据时，数值滚动变化能一眼凸显数字的增减幅度。实现时必须开启 `font-variant-numeric: tabular-nums` 等宽数字，防止每位数字宽度不同导致整行文字左右抖动；且高频刷新的实时日志或表格数字不宜反复滚动，并在开启减少动效时直接显示最终数值。",
  aliases: ["Tabular Counter", "数字滚动动画", "滚轮计数器", "里程表数字", "Number Ticker"],
  prerequisites: ["transition", "easing"],
  references: [
    {
      title: "CSS font-variant-numeric 与等宽数字（tabular-nums）",
      title_en: "CSS font-variant-numeric (tabular-nums)",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric",
    },
    {
      title: "Window.requestAnimationFrame() 帧同步动画",
      title_en: "Window: requestAnimationFrame() method",
      source: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame",
    },
  ],
  distinctions: [
    {
      targetId: "statistic",
      label: "统计数值",
      text: "{c:statistic} 是展示关键指标和趋势的数据组件本身；{c:rolling-counter} 是让指标里的数字从旧值平滑过渡到新值的动效表现。",
    },
    {
      targetId: "transition",
      label: "过渡",
      text: "{c:transition} 通常用于颜色、位移、透明度等连续 CSS 属性的平滑变化；{c:rolling-counter} 针对离散的数字文本，需要用插值或每位数字滚筒位移实现。",
    },
  ],
  learning: {
    assumes: "见过仪表盘或里程表里数字顺滑滚动递增的效果。",
    outcome:
      "能给数值变化加上等宽防抖、前快后慢的平滑滚动效果，并在高频更新或减少动效下直接展示结果。",
  },
  lessonPractice: {
    title:
      "仪表盘营收数字在 600ms 内从 12,480 滚动到 12,608 时，整行文字和右侧的“元”字一直在左右晃动。最直接的根因和解法是什么？",
    options: [
      {
        id: "enable-tabular-nums",
        label: "给数字开启等宽数字（tabular-nums），锁定每位数字占宽",
        feedback:
          "对。比例字体中 1 比 8 窄，滚动时每一帧宽度都在变，导致整行抖动；开启 tabular-nums 后每位数字占宽一致，画面纹丝不动。",
        correct: true,
      },
      {
        id: "slow-down-counter",
        label: "把滚动时长从 600ms 拉长到 3 秒，让左右晃动变慢一点",
        feedback:
          "拉长时长只会让文字晃动得更久，而且拖慢用户读取真实数字的速度，没有解决字符宽度变化的问题。",
        correct: false,
      },
      {
        id: "add-blur-filter",
        label: "滚动期间给数字加上模糊滤镜，遮住跳动的边缘",
        feedback: "加模糊滤镜既会增加绘制开销，也会让关键指标变得难以辨认，治标不治本。",
        correct: false,
      },
    ],
    en: {
      title:
        "While a revenue KPI rolls from 12,480 to 12,608 over 600ms, the entire line and its unit suffix jitter horizontally. What is the direct fix?",
      options: [
        {
          id: "enable-tabular-nums",
          label:
            "Apply font-variant-numeric: tabular-nums so every digit shares the same fixed width",
          feedback:
            "Correct. Proportional digits like 1 and 8 have different widths, shifting the line every frame; tabular-nums locks equal advance width so the counter stays rock steady.",
          correct: true,
        },
        {
          id: "slow-down-counter",
          label: "Extend the animation duration from 600ms to 3 seconds so the jitter looks slower",
          feedback:
            "A longer duration only prolongs the horizontal wobble and delays readers from seeing the real figure.",
          correct: false,
        },
        {
          id: "add-blur-filter",
          label: "Blur the text during the roll so users do not notice the shifting edges",
          feedback:
            "Blurring adds paint cost and harms legibility without fixing the underlying width shift.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给看板顶部的核心 KPI 数字加上数值滚动变化（rolling counter）：数值更新时用 450ms 的 ease-out 缓动平滑过渡到目标值，必须给数字加上 `font-variant-numeric: tabular-nums` 防止左右抖动，且只用 `transform` 或 `requestAnimationFrame` 插值不触发布局重排。开启 `prefers-reduced-motion` 时跳过动画直接显示最终数值。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a rolling counter animation to the top KPI numbers: interpolate smoothly to the new value over 450ms with an ease-out curve, enforce `font-variant-numeric: tabular-nums` to eliminate horizontal jitter, and avoid layout reflows. When `prefers-reduced-motion` is enabled, render the final value immediately.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wm-card wm-rolling"><div class="wm-rolling-top"><span class="wm-rolling-label">月活跃用户</span><span class="wm-rolling-delta">+128</span></div><div class="wm-rolling-digits" aria-hidden="true"><span class="wm-digit">2</span><span class="wm-digit">4</span><span class="wm-digit-sep">,</span><span class="wm-digit">8</span><span class="wm-digit is-drum"><i>5</i><b>6</b><i>7</i></span><span class="wm-digit is-drum"><i>9</i><b>0</b><i>1</i></span></div><div class="wm-rolling-foot"><code>tabular-nums</code><span>等宽零抖动</span></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "点击增减数值，并开关 tabular-nums 对比数字是否抖动",
      visualKind: "rolling-counter",
      example: {
        label: "数值滚动变化与等宽防抖对比",
        steps: [
          {
            id: "rolling-counter__tabular",
            label: "开启 tabular-nums",
            demo: '<header class="record-header"><strong>KPI 数值 · tabular-nums</strong><span class="record-status is-success">对齐稳定</span></header><div class="record-content"><div class="record-row"><span>滚动表现</span><strong class="is-success">每位数字等宽，小数点与单位纹丝不动</strong></div></div>',
            caption: "开启等宽数字后，无论数字滚过 1 还是 8，整行宽度保持恒定，读数清晰利落。",
            action: {
              label: "关闭 tabular-nums 看抖动",
              target: "rolling-counter__proportional",
            },
          },
          {
            id: "rolling-counter__proportional",
            label: "关闭 tabular-nums",
            demo: '<header class="record-header"><strong>KPI 数值 · 比例字宽</strong><span class="record-status is-error">左右晃动</span></header><div class="record-content"><div class="record-row"><span>滚动表现</span><strong class="is-error">1 与 8 宽度不同，整行与后缀高频左右跳动</strong></div></div>',
            caption: "未开启等宽数字时，数字滚动会引发整行高频微抖，视觉显得廉价且刺眼。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "数值滚动变化要做好哪三件事",
      items: [
        {
          title: "必加 tabular-nums 锁住列宽",
          text: "这是数值动效的第一红线。开启 `font-variant-numeric: tabular-nums` 后，0 到 9 占据完全相同的横向宽度，逗号、小数点和右侧单位不会随着数字变化左右漂移。",
        },
        {
          title: "用前快后慢（ease-out）控制节奏",
          text: "整体时长通常控制在 350ms 到 700ms 之间，前半段快速逼近、末尾几位数轻柔落定，既能感知变化量，又不会让用户干等。",
        },
        {
          title: "屏幕阅读器只播报最终值",
          text: "不要把每一帧中间数字都推给 `aria-live`，否则读屏软件会连续念出几十个无效数字；应把动画层标记为 `aria-hidden`，只在真实文本节点更新最终结果。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "高频刷新表格不要给每个单元格加滚动动画",
      text: "股票行情、实时日志或每秒刷新多次的监控列表，如果给几十个数字同时跑滚动动画，新旧动画会互相打断且消耗 CPU。这类场景直接跳变更新并配轻微底色闪烁即可，并在 `{c:prefers-reduced-motion}` 开启时直接展示最终数值。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["statistic", "easing", "micro-interaction", "prefers-reduced-motion"],
    },
  ],
  en: {
    quote:
      "When revenue or active user counts update, can the numbers roll smoothly like a mechanical odometer instead of snapping abruptly?",
    tagline:
      "An animation that smoothly interpolates or rolls digits to a new target value whenever a metric updates or enters view.",
    desc: "Rolling counters highlight magnitude changes on KPI cards, dashboards, and live metrics. Always pair them with `font-variant-numeric: tabular-nums` so differing digit widths never cause horizontal jitter, keep durations short with an ease-out curve, avoid animating high-frequency table cells, and jump straight to the final figure under reduced motion.",
    demo: '<div class="wm-card wm-rolling"><div class="wm-rolling-top"><span class="wm-rolling-label">Monthly Active</span><span class="wm-rolling-delta">+128</span></div><div class="wm-rolling-digits" aria-hidden="true"><span class="wm-digit">2</span><span class="wm-digit">4</span><span class="wm-digit-sep">,</span><span class="wm-digit">8</span><span class="wm-digit is-drum"><i>5</i><b>6</b><i>7</i></span><span class="wm-digit is-drum"><i>9</i><b>0</b><i>1</i></span></div><div class="wm-rolling-foot"><code>tabular-nums</code><span>Zero jitter</span></div></div>',
    learning: {
      assumes: "You have seen dashboard counters or odometers smoothly roll between values.",
      outcome:
        "Implement jitter-free rolling numbers with tabular-nums, crisp ease-out pacing, and immediate reduced-motion fallback.",
    },
    distinctions: [
      {
        targetId: "statistic",
        label: "Statistic",
        text: "{c:statistic} is the UI component presenting a key metric and its trend. {c:rolling-counter} is the motion technique that animates the numeric value from its previous state to the new one.",
      },
      {
        targetId: "transition",
        label: "Transition",
        text: "{c:transition} smoothly interpolates continuous CSS properties like color or opacity. {c:rolling-counter} animates discrete numeric text via value interpolation or per-digit vertical drums.",
      },
    ],
    lessonPractice: {
      title:
        "While a revenue KPI rolls from 12,480 to 12,608 over 600ms, the entire line and its unit suffix jitter horizontally. What is the direct fix?",
      options: [
        {
          id: "enable-tabular-nums",
          label:
            "Apply font-variant-numeric: tabular-nums so every digit shares the same fixed width",
          feedback:
            "Correct. Proportional digits like 1 and 8 have different widths, shifting the line every frame; tabular-nums locks equal advance width so the counter stays rock steady.",
          correct: true,
        },
        {
          id: "slow-down-counter",
          label: "Extend the animation duration from 600ms to 3 seconds so the jitter looks slower",
          feedback:
            "A longer duration only prolongs the horizontal wobble and delays readers from seeing the real figure.",
          correct: false,
        },
        {
          id: "add-blur-filter",
          label: "Blur the text during the roll so users do not notice the shifting edges",
          feedback:
            "Blurring adds paint cost and harms legibility without fixing the underlying width shift.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a rolling counter animation to the top KPI numbers: interpolate smoothly to the new value over 450ms with an ease-out curve, enforce `font-variant-numeric: tabular-nums` to eliminate horizontal jitter, and avoid layout reflows. When `prefers-reduced-motion` is enabled, render the final value immediately.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Trigger updates and toggle tabular-nums to inspect horizontal stability",
        visualKind: "rolling-counter",
        example: {
          label: "Rolling counter with and without tabular-nums",
          steps: [
            {
              id: "rolling-counter__tabular",
              label: "tabular-nums on",
              demo: '<header class="record-header"><strong>KPI Counter · tabular-nums</strong><span class="record-status is-success">Rock steady</span></header><div class="record-content"><div class="record-row"><span>Alignment</span><strong class="is-success">Equal digit width keeps punctuation and suffix still</strong></div></div>',
              caption:
                "With tabular-nums enabled, rolling past narrow and wide digits never shifts the line horizontally.",
              action: {
                label: "Turn off tabular-nums",
                target: "rolling-counter__proportional",
              },
            },
            {
              id: "rolling-counter__proportional",
              label: "tabular-nums off",
              demo: '<header class="record-header"><strong>KPI Counter · proportional</strong><span class="record-status is-error">Horizontal jitter</span></header><div class="record-content"><div class="record-row"><span>Alignment</span><strong class="is-error">Changing glyph widths shake the suffix every frame</strong></div></div>',
              caption:
                "Without tabular-nums, narrow digits like 1 cause the entire number and suffix to vibrate.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "Three details that make a rolling counter feel polished",
        items: [
          {
            title: "Always lock width with tabular-nums",
            text: "Setting `font-variant-numeric: tabular-nums` gives digits 0–9 identical width so separators, decimals, and trailing units stay completely stationary during the roll.",
          },
          {
            title: "Use a snappy ease-out curve",
            text: "Keep duration around 350–700ms so the counter moves briskly at first and settles gently onto the final digit without making users wait.",
          },
          {
            title: "Announce only the final number to assistive tech",
            text: "Mark the animated visual digits `aria-hidden` and expose only the settled final value to screen readers instead of announcing every intermediate frame.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Skip rolling animations on high-frequency tables",
        text: "Tickers or monitoring tables that update multiple times per second get chaotic when dozens of cells animate at once. Swap values directly (optionally with a brief highlight) and always bypass rolling under `{c:prefers-reduced-motion}`.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["statistic", "easing", "micro-interaction", "prefers-reduced-motion"],
      },
    ],
  },
});
