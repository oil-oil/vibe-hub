import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "data-ink-ratio",
  name: "Data-Ink Ratio",
  cn: "数据墨水比",
  cat: "数据可视化",
  aliases: ["Chartjunk", "图表垃圾", "高信噪比图表", "Tufte 原则"],
  prerequisites: ["chart", "visual-hierarchy"],
  quote: "这张图表网格线太密、阴影和边框太抢眼，把装饰全删掉，让我一眼先看到数据变化。",
  tagline: "图表里真正用来表达数据的笔画占全部视觉元素的比例，比例越高越容易一眼读懂。",
  desc: "做后台报表或产品增长图时，AI 经常默认加上立体阴影、粗黑外框、密密麻麻的横竖网格和冗余图例，把真正的数据线埋在背景里。提高数据墨水比就是删掉一切不承载信息的“图表垃圾”，只留下坐标趋势、关键数值和必要标签。注意别为了极简把单位、刻度基准线也删光，否则读者看不出增长幅度到底大不大。",
  distinctions: [
    {
      targetId: "chart",
      label: "图表",
      text: "{c:chart} 是柱状图、折线图等呈现形态的总称；{c:data-ink-ratio} 是衡量一张图干不干净、有没有被装饰干扰的判断标准。",
    },
    {
      targetId: "visual-hierarchy",
      label: "视觉层级",
      text: "{c:visual-hierarchy} 管整页信息谁先看、谁后看；{c:data-ink-ratio} 专门管数据图表里的“去噪”，凡是删掉后不影响读数的线和色块都该去掉。",
    },
  ],
  learning: {
    assumes: "用 AI 生成过柱状图或折线图，觉得画面花哨杂乱，却说不清该删哪几样。",
    outcome: "能直接指出图表里的冗余装饰，并让 AI 保留关键刻度与趋势、删掉干扰元素。",
  },
  references: [
    {
      title: "The Visual Display of Quantitative Information",
      title_en: "The Visual Display of Quantitative Information",
      source: "Edward Tufte",
      url: "https://www.edwardtufte.com/book/the-visual-display-of-quantitative-information/",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><rect x="19" y="77" width="15" height="22" rx="3" fill="currentColor"/><rect x="40" y="57" width="15" height="42" rx="3" fill="currentColor"/><rect x="61" y="69" width="15" height="30" rx="3" fill="currentColor"/><rect x="82" y="42" width="15" height="57" rx="3" fill="currentColor"/><rect x="103" y="49" width="15" height="50" rx="3" fill="currentColor"/><rect x="124" y="19" width="15" height="80" rx="3" fill="var(--brand)"/><rect x="145" y="34" width="15" height="65" rx="3" fill="currentColor"/><rect x="166" y="50" width="15" height="49" rx="3" fill="currentColor"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "删掉装饰后，哪根柱子最高？",
      visualKind: "data-ink-ratio",
      example: {
        label: "数据墨水比",
        steps: [
          {
            id: "data-ink-ratio__0",
            label: "先删边框、阴影和深色网格",
            demo: "<div>先删边框、阴影和深色网格</div>",
            caption:
              "背景线条越重，数据越难被一眼扫出来。大多数图表只留极浅的水平参考线，甚至直接把数字标在数据旁边就够了。",
            action: {
              label: "精简不是删掉读数依据",
              target: "data-ink-ratio__1",
            },
          },
          {
            id: "data-ink-ratio__1",
            label: "精简不是删掉读数依据",
            demo: "<div>精简不是删掉读数依据</div>",
            caption:
              "单位、时间范围和零基线不能随便省掉，否则读者只能看到一条上升曲线，却不知道涨了 2% 还是 200%。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "先删边框、阴影和深色网格",
          text: "背景线条越重，数据越难被一眼扫出来。大多数图表只留极浅的水平参考线，甚至直接把数字标在数据旁边就够了。",
        },
        {
          title: "精简不是删掉读数依据",
          text: "单位、时间范围和零基线不能随便省掉，否则读者只能看到一条上升曲线，却不知道涨了 2% 还是 200%。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "面向杂志海报或大屏展览的装饰型信息图，有时会刻意加入插画来吸引注意；但在日常仪表盘、财报和运营复盘里，减少干扰几乎永远更清晰。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["chart", "visual-hierarchy"],
    },
  ],
  lessonPractice: {
    title:
      "AI 做出的月度营收柱状图有 3D 立体阴影、粗边框、每根柱子颜色都不同，还配了侧边图例。哪项改动最直接提升可读性？",
    options: [
      {
        id: "strip-junk",
        label: "去掉 3D 阴影、外框和多余图例，改用统一中性色并只在最高月做高亮",
        feedback: "对。删掉不表达信息的装饰并把颜色留给重点，读者一秒就能看懂走势和峰值。",
        correct: true,
      },
      {
        id: "add-more-grid",
        label: "把背景网格加密一倍，并给每根柱子加粗描边",
        feedback: "网格和描边越密，背景越抢眼，数据反而更难看清。",
        correct: false,
      },
      {
        id: "remove-axis-and-unit",
        label: "把横轴月份、单位和所有数字全删掉，只留一排色块",
        feedback: "删掉读数依据会让图表失去信息价值，高数据墨水比不是把数据本身也删了。",
        correct: false,
      },
    ],
    en: {
      title:
        "An AI-generated revenue bar chart has 3D shadows, heavy borders, a different color for every bar, and a side legend. Which fix makes it clearest right away?",
      options: [
        {
          id: "strip-junk",
          label:
            "Remove 3D shadows, outer borders, and the redundant legend; use one calm color and highlight only the peak month",
          feedback:
            "Correct. Stripping decorative noise and reserving color for emphasis lets readers read the trend instantly.",
          correct: true,
        },
        {
          id: "add-more-grid",
          label: "Double the background gridlines and add thick outlines around each bar",
          feedback: "Heavier grids and outlines compete with the data instead of clarifying it.",
          correct: false,
        },
        {
          id: "remove-axis-and-unit",
          label: "Delete all axis labels, units, and numbers so only colored bars remain",
          feedback:
            "High data-ink ratio removes clutter, never the units and labels people need to read the numbers.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把这张趋势图按高数据墨水比重新收拾一下：去掉外框、立体阴影、重色网格线和重复图例，把数值直接标在关键柱子或折线末端，只在需要对照的地方留极浅的水平参考线，让人一眼看到走势。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Clean up this chart for a higher data-ink ratio: remove the outer box, heavy gridlines, shadows, and redundant legend; place labels directly next to the key bars or line ends, and keep only faint reference guides so the trend stands out immediately.",
    },
  },
  en: {
    quote:
      "This chart is buried under heavy gridlines, borders, and shadows—strip the decoration so I can read the trend at a glance.",
    tagline:
      "The share of ink in a chart dedicated to real data rather than decoration—the higher it is, the faster people read the numbers.",
    desc: "AI-generated dashboards often pile on heavy boxes, dark grids, 3D shadows, and redundant legends—classic chartjunk that hides the actual trend. Raising the data-ink ratio means stripping every line or fill that carries no data while keeping units, baselines, and direct labels intact so readers can still judge scale accurately.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><rect x="19" y="77" width="15" height="22" rx="3" fill="currentColor"/><rect x="40" y="57" width="15" height="42" rx="3" fill="currentColor"/><rect x="61" y="69" width="15" height="30" rx="3" fill="currentColor"/><rect x="82" y="42" width="15" height="57" rx="3" fill="currentColor"/><rect x="103" y="49" width="15" height="50" rx="3" fill="currentColor"/><rect x="124" y="19" width="15" height="80" rx="3" fill="var(--brand)"/><rect x="145" y="34" width="15" height="65" rx="3" fill="currentColor"/><rect x="166" y="50" width="15" height="49" rx="3" fill="currentColor"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "Can you spot the peak faster?",
        visualKind: "data-ink-ratio",
        example: {
          label: "Data-Ink Ratio",
          steps: [
            {
              id: "data-ink-ratio__0",
              label: "Strip the frame",
              demo: "<div>Strip the frame</div>",
              caption:
                "Drop shadows and heavy grids compete with the bars. Keep only faint guides.",
              action: {
                label: "Keep the scale",
                target: "data-ink-ratio__1",
              },
            },
            {
              id: "data-ink-ratio__1",
              label: "Keep the scale",
              demo: "<div>Keep the scale</div>",
              caption: "Show dates, units and a baseline so readers can tell how much changed.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Strip the frame",
            text: "Drop shadows and heavy grids compete with the bars. Keep only faint guides.",
          },
          {
            title: "Keep the scale",
            text: "Show dates, units and a baseline so readers can tell how much changed.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Illustrated posters can afford decoration. For a financial review, keep attention on the numbers.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["chart", "visual-hierarchy"],
      },
    ],
    lessonPractice: {
      title:
        "An AI-generated revenue bar chart has 3D shadows, heavy borders, a different color for every bar, and a side legend. Which fix makes it clearest right away?",
      options: [
        {
          id: "strip-junk",
          label:
            "Remove 3D shadows, outer borders, and the redundant legend; use one calm color and highlight only the peak month",
          feedback:
            "Correct. Stripping decorative noise and reserving color for emphasis lets readers read the trend instantly.",
          correct: true,
        },
        {
          id: "add-more-grid",
          label: "Double the background gridlines and add thick outlines around each bar",
          feedback: "Heavier grids and outlines compete with the data instead of clarifying it.",
          correct: false,
        },
        {
          id: "remove-axis-and-unit",
          label: "Delete all axis labels, units, and numbers so only colored bars remain",
          feedback:
            "High data-ink ratio removes clutter, never the units and labels people need to read the numbers.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Clean up this chart for a higher data-ink ratio: remove the outer box, heavy gridlines, shadows, and redundant legend; place labels directly next to the key bars or line ends, and keep only faint reference guides so the trend stands out immediately.",
    },
    learning: {
      assumes:
        "This chart is buried under heavy gridlines, borders, and shadows—strip the decoration so I can read the trend at a glance.",
      outcome:
        "Can you spot the peak faster? Drop shadows and heavy grids compete with the bars. Keep only faint guides.",
    },
    distinctions: [
      {
        targetId: "chart",
        label: "Chart",
        text: "{c:chart} names the form of the graph. The share of ink in a chart dedicated to real data rather than decoration—the higher it is, the faster people read the numbers.",
      },
      {
        targetId: "visual-hierarchy",
        label: "Visual Hierarchy",
        text: "{c:visual-hierarchy} sets the reading order across the page. The share of ink in a chart dedicated to real data rather than decoration—the higher it is, the faster people read the numbers.",
      },
    ],
  },
});
