import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "radial-chart",
  name: "Radial Chart",
  cn: "径向图",
  cat: "数据可视化",
  aliases: ["极坐标图", "环形进度图", "Polar Plot", "径向频谱"],
  prerequisites: ["chart", "progress"],
  quote: "把 24 小时周期或三项日常完成度做成围绕圆心展开的同心环，比一排平直进度条更有节奏感。",
  tagline: "围绕一个圆心按角度或同心半径展开的数据图形，适合展示周期循环或少量核心进度。",
  desc: "智能手表的三圈运动圆环、24 小时风向与声音频谱、或 12 个月季节循环，都天然适合围成一圈——首尾相接刚好体现“周而复始”。但如果把普通无周期的 10 个类目硬弯成同心圆，外圈周长天然比内圈长，会让人误以为外圈数值比实际大很多，这时老老实实用横向柱状图更准确。",
  distinctions: [
    {
      targetId: "progress",
      label: "线性进度条",
      text: "{c:progress} 按直线长度对比，精确度最高；{c:radial-chart} 适合 3 个以内的目标圆环或天然首尾相连的周期数据（如时钟、季节、声学环）。",
    },
  ],
  learning: {
    assumes: "见过运动手表的圆环或圆形频谱图，想在数据卡片里用出精致感又不失真。",
    outcome: "分清哪些数据适合画成圆环或极坐标，避免用同心圆去比较需要精确对准的多组数值。",
  },
  references: [
    {
      title: "Radial Bar Chart: When to Use and Avoid",
      title_en: "Radial Bar Chart: When to Use and Avoid",
      source: "Data Viz Project",
      url: "https://datavizproject.com/data-type/radial-bar-chart/",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><path d="M100 16a44 44 0 1 1-44 44" fill="none" stroke="var(--brand)" stroke-width="12"/><path d="M100 34a26 26 0 1 1-23 39" fill="none" stroke="currentColor" stroke-width="12"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "圆环适合展示什么？",
      visualKind: "radial-chart",
      example: {
        label: "径向图",
        steps: [
          {
            id: "radial-chart__0",
            label: "最适合周期性与少量核心目标",
            demo: "<div>最适合周期性与少量核心目标</div>",
            caption:
              "24 小时、12 个月、360 度方向，或者 1–3 个核心达标圆环，围成一圈既直觉又紧凑。",
            action: {
              label: "警惕内外圈的视觉错觉",
              target: "radial-chart__1",
            },
          },
          {
            id: "radial-chart__1",
            label: "警惕内外圈的视觉错觉",
            demo: "<div>警惕内外圈的视觉错觉</div>",
            caption:
              "同样是 50%，外圈弧线比内圈长出一大截。只要需要精确比大小，优先用左对齐的横向条形图。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "最适合周期性与少量核心目标",
          text: "24 小时、12 个月、360 度方向，或者 1–3 个核心达标圆环，围成一圈既直觉又紧凑。",
        },
        {
          title: "警惕内外圈的视觉错觉",
          text: "同样是 50%，外圈弧线比内圈长出一大截。只要需要精确比大小，优先用左对齐的横向条形图。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "不要为了看起来酷，把季度财报或十几个产品的销售额硬画成多圈同心环，读者几乎不可能凭肉眼比出内外圈的真实比例。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["chart", "progress"],
    },
  ],
  lessonPractice: {
    title: "你想把 12 个销售团队的季度业绩排个名，看清第 3 名和第 4 名差多少。适合用同心径向环吗？",
    options: [
      {
        id: "use-bar",
        label: "不适合，12 圈同心环内外周长不同极易看错，改成左对齐横向柱状图最准确",
        feedback: "对。无周期的多项精确排名应该用同一基线的直线长度对比。",
        correct: true,
      },
      {
        id: "use-radial",
        label: "适合，圈数越多画面越饱满有科技感",
        feedback: "超过 3–4 圈就会挤在一起，而且外圈天然显得更长，严重误导排名判断。",
        correct: false,
      },
      {
        id: "hide-inner",
        label: "继续用同心环，但把内圈的团队藏起来，只保留最外面的几个团队",
        feedback: "藏起数据无法解决排名对比的需求。",
        correct: false,
      },
    ],
    en: {
      title:
        "You want to rank 12 sales teams by quarterly revenue and clearly see the gap between 3rd and 4th place. Is a concentric radial ring chart a good fit?",
      options: [
        {
          id: "use-bar",
          label:
            "No—12 concentric rings distort length between inner and outer tracks; use a sorted horizontal bar chart",
          feedback:
            "Correct. Straight bars sharing a baseline make exact ranking comparisons effortless.",
          correct: true,
        },
        {
          id: "use-radial",
          label: "Yes—more rings make the dashboard look richer and more high-tech",
          feedback:
            "Beyond 3–4 rings, concentric arcs crowd the view and visually exaggerate outer rings.",
          correct: false,
        },
        {
          id: "hide-inner",
          label: "Keep the rings and hide the inner teams",
          feedback: "Hiding entries defeats the purpose of ranking all 12 teams.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把这三项核心目标的完成率做成一个克制的同心径向环：圆环留出清晰间距，中央放综合百分比，外侧只列简短标签；不要堆叠超过三圈，也不用炫光背景。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Display these three goal completion rates as a clean concentric radial ring chart: keep even breathing room between rings, place the overall summary in the center, and list concise labels beside it without exceeding three rings.",
    },
  },
  en: {
    quote:
      "Show our 24-hour cycle or three daily goals as crisp concentric rings instead of plain flat bars.",
    tagline:
      "A circular chart arranged around a center point by angle or concentric radius—best for cyclical data or 1–3 core progress rings.",
    desc: "Radial charts shine when data naturally loops—24-hour clocks, seasonal cycles, audio spectra, or three activity rings. Avoid forcing non-cyclical rankings into many concentric tracks, because outer arcs are physically longer than inner ones even for the same percentage.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><path d="M100 16a44 44 0 1 1-44 44" fill="none" stroke="var(--brand)" stroke-width="12"/><path d="M100 34a26 26 0 1 1-23 39" fill="none" stroke="currentColor" stroke-width="12"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "What does a circle show best?",
        visualKind: "radial-chart",
        example: {
          label: "Radial Chart",
          steps: [
            {
              id: "radial-chart__0",
              label: "Look for cycles",
              demo: "<div>Look for cycles</div>",
              caption: "Wrap a day around a clock or show a few targets as rings.",
              action: {
                label: "Compare angles",
                target: "radial-chart__1",
              },
            },
            {
              id: "radial-chart__1",
              label: "Compare angles",
              demo: "<div>Compare angles</div>",
              caption:
                "An outer arc covers more distance than an inner arc at the same percentage.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Look for cycles",
            text: "Wrap a day around a clock or show a few targets as rings.",
          },
          {
            title: "Compare angles",
            text: "An outer arc covers more distance than an inner arc at the same percentage.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Use bars for quarterly sales or comparisons across many products.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["chart", "progress"],
      },
    ],
    lessonPractice: {
      title:
        "You want to rank 12 sales teams by quarterly revenue and clearly see the gap between 3rd and 4th place. Is a concentric radial ring chart a good fit?",
      options: [
        {
          id: "use-bar",
          label:
            "No—12 concentric rings distort length between inner and outer tracks; use a sorted horizontal bar chart",
          feedback:
            "Correct. Straight bars sharing a baseline make exact ranking comparisons effortless.",
          correct: true,
        },
        {
          id: "use-radial",
          label: "Yes—more rings make the dashboard look richer and more high-tech",
          feedback:
            "Beyond 3–4 rings, concentric arcs crowd the view and visually exaggerate outer rings.",
          correct: false,
        },
        {
          id: "hide-inner",
          label: "Keep the rings and hide the inner teams",
          feedback: "Hiding entries defeats the purpose of ranking all 12 teams.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Display these three goal completion rates as a clean concentric radial ring chart: keep even breathing room between rings, place the overall summary in the center, and list concise labels beside it without exceeding three rings.",
    },
    learning: {
      assumes:
        "Show our 24-hour cycle or three daily goals as crisp concentric rings instead of plain flat bars.",
      outcome:
        "What does a circle show best? Wrap a day around a clock or show a few targets as rings.",
    },
    distinctions: [
      {
        targetId: "progress",
        label: "Progress",
        text: "{c:progress} tracks how much of a task is complete. A circular chart arranged around a center point by angle or concentric radius—best for cyclical data or 1–3 core progress rings.",
      },
    ],
  },
});
