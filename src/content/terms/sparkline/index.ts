import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "sparkline",
  name: "Sparkline",
  cn: "微型火花线",
  cat: "数据可视化",
  aliases: ["迷你折线图", "词级图表", "行内趋势图"],
  prerequisites: ["chart", "statistic"],
  quote: "在表格每一行的数字旁边加一条小小的趋势线，不用点开就能看出最近七天是涨还是跌。",
  tagline: "不带坐标轴和边框、直接嵌在数字或表格行旁的迷你趋势折线。",
  desc: "在指标卡片、股票列表或商品排行表格里，光写一个「1,240」看不出它是刚暴涨还是连跌一周。在数字旁边嵌一条与文字差不多高的火花线，一扫就能看清走势方向，又不占单独一块大图表的位置。它只负责看形状和方向，需要查具体某一天精确数值时，还是要点开完整折线图。",
  distinctions: [
    {
      targetId: "chart",
      label: "完整图表",
      text: "完整 {c:chart} 带坐标轴、刻度和图例，用来精读数值；{c:sparkline} 去掉所有外围框架，只用一寸宽的线条告诉你大趋势。",
    },
    {
      targetId: "statistic",
      label: "数值卡片",
      text: "{c:statistic} 只展示当下这一个孤立数字；配上 {c:sparkline} 后，当下数字和近期走势能放在同一眼看完。",
    },
  ],
  learning: {
    assumes: "见过数据看板上的数字卡片或表格，想在不占版面的前提下让人看出变化趋势。",
    outcome: "知道何时该用无坐标轴的迷你趋势线，并能提醒 AI 保持线条简洁、标出最新终点。",
  },
  references: [
    {
      title: "Beautiful Evidence: Sparklines",
      title_en: "Beautiful Evidence: Sparklines",
      source: "Edward Tufte",
      url: "https://www.edwardtufte.com/book/beautiful-evidence/",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><path d="M15 85l26-32 22 10 16-26 26 30 31-25 10 6 36-25" fill="none" stroke="var(--brand)" stroke-width="4"/><circle cx="182" cy="23" r="6" fill="var(--brand)"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "换个时间段看看走势",
      visualKind: "sparkline",
      example: {
        label: "微型火花线",
        steps: [
          {
            id: "sparkline__0",
            label: "天生不带坐标轴和框线",
            demo: "<div>天生不带坐标轴和框线</div>",
            caption:
              "一旦给迷你图加上密密麻麻的横纵轴刻度，缩在行高里只会糊成一团。保留线条本身和最新端点就够清楚。",
            action: {
              label: "同类多行对比要统一口径",
              target: "sparkline__1",
            },
          },
          {
            id: "sparkline__1",
            label: "同类多行对比要统一口径",
            demo: "<div>同类多行对比要统一口径</div>",
            caption:
              "表格里多行火花线代表同一时间段（比如都是近 14 天），视觉走势才可以直接横向比较。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "天生不带坐标轴和框线",
          text: "一旦给迷你图加上密密麻麻的横纵轴刻度，缩在行高里只会糊成一团。保留线条本身和最新端点就够清楚。",
        },
        {
          title: "同类多行对比要统一口径",
          text: "表格里多行火花线代表同一时间段（比如都是近 14 天），视觉走势才可以直接横向比较。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "如果读者必须查清“周三 14 点到底是多少”，不要硬把悬浮提示和刻度塞进火花线里，让它充当入口，点击后展开完整图表。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["chart", "statistic"],
    },
  ],
  lessonPractice: {
    title:
      "你在表格里给每个商品销量加了微型火花线，结果每条小线周围都挤满了纵轴数字和图例，整张表变得又高又乱。问题出在哪？",
    options: [
      {
        id: "strip-axes",
        label: "火花线本就该去掉坐标轴和图例，只留一条贴合行高的干净走势线",
        feedback: "对。火花线的价值就是像文字一样轻巧，去掉刻度与边框才能融入表格行。",
        correct: true,
      },
      {
        id: "make-rows-tall",
        label: "把每一行表格拉高到 240px，把完整坐标轴全都展示出来",
        feedback: "这样表格一屏只能看两行，彻底失去了迷你走势图省空间的意义。",
        correct: false,
      },
      {
        id: "remove-numbers",
        label: "删掉旁边的销量数字，只留折线",
        feedback: "火花线没有坐标轴，离开旁边的具体数字就看不出体量大小，两者应该成对出现。",
        correct: false,
      },
    ],
    en: {
      title:
        "You added sparklines to a product sales table, but every tiny line came with y-axis numbers and legends, making the rows tall and messy. What went wrong?",
      options: [
        {
          id: "strip-axes",
          label: "Sparklines should omit axes and legends, keeping only a clean inline trend line",
          feedback:
            "Correct. Sparklines work because they sit cleanly inside text height without chart chrome.",
          correct: true,
        },
        {
          id: "make-rows-tall",
          label: "Stretch every table row to 240px tall so the full axes fit",
          feedback: "That ruins table scannability and defeats the point of an inline trend.",
          correct: false,
        },
        {
          id: "remove-numbers",
          label: "Delete the sales numbers beside the sparklines",
          feedback:
            "Because sparklines have no axes, they need the adjacent number to anchor the scale.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "在每个核心指标数字右侧加一条微型火花线，展示近 7 天走势：不要坐标轴、不要网格和外框，只留一条干净折线并点亮最后一个当前点，和数字在同一行对齐。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add a compact sparkline right next to each metric value showing the last 7 days: no axes, gridlines, or border box—just one clean trend line with the latest point subtly highlighted inline with the number.",
    },
  },
  en: {
    quote:
      "Put a tiny inline trend line next to each number in the table so I can see if the last seven days went up or down without opening a full chart.",
    tagline:
      "A tiny, word-sized trend line placed right beside a number or table row with no axes or border box.",
    desc: "A standalone figure like 1,240 does not tell you whether it is climbing or sliding. Pairing it with an inline sparkline shows the recent direction at a glance without taking up a whole chart card. Keep it free of axes and grids; when readers need exact daily values, let them click into a full chart.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><path d="M15 85l26-32 22 10 16-26 26 30 31-25 10 6 36-25" fill="none" stroke="var(--brand)" stroke-width="4"/><circle cx="182" cy="23" r="6" fill="var(--brand)"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "How does the trend change over time?",
        visualKind: "sparkline",
        example: {
          label: "Sparkline",
          steps: [
            {
              id: "sparkline__0",
              label: "Leave out the axes",
              demo: "<div>Leave out the axes</div>",
              caption: "Place a tiny line beside a number so the trend fits in the same row.",
              action: {
                label: "Compare like with like",
                target: "sparkline__1",
              },
            },
            {
              id: "sparkline__1",
              label: "Compare like with like",
              demo: "<div>Compare like with like</div>",
              caption: "Use the same time window and scale for comparable rows.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Leave out the axes",
            text: "Place a tiny line beside a number so the trend fits in the same row.",
          },
          {
            title: "Compare like with like",
            text: "Use the same time window and scale for comparable rows.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "For an exact reading at a specific hour, link to a larger chart with axes.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["chart", "statistic"],
      },
    ],
    lessonPractice: {
      title:
        "You added sparklines to a product sales table, but every tiny line came with y-axis numbers and legends, making the rows tall and messy. What went wrong?",
      options: [
        {
          id: "strip-axes",
          label: "Sparklines should omit axes and legends, keeping only a clean inline trend line",
          feedback:
            "Correct. Sparklines work because they sit cleanly inside text height without chart chrome.",
          correct: true,
        },
        {
          id: "make-rows-tall",
          label: "Stretch every table row to 240px tall so the full axes fit",
          feedback: "That ruins table scannability and defeats the point of an inline trend.",
          correct: false,
        },
        {
          id: "remove-numbers",
          label: "Delete the sales numbers beside the sparklines",
          feedback:
            "Because sparklines have no axes, they need the adjacent number to anchor the scale.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add a compact sparkline right next to each metric value showing the last 7 days: no axes, gridlines, or border box—just one clean trend line with the latest point subtly highlighted inline with the number.",
    },
    learning: {
      assumes:
        "Put a tiny inline trend line next to each number in the table so I can see if the last seven days went up or down without opening a full chart.",
      outcome:
        "How does the trend change over time? Place a tiny line beside a number so the trend fits in the same row.",
    },
    distinctions: [
      {
        targetId: "chart",
        label: "Chart",
        text: "{c:chart} can include axes and a legend. A tiny, word-sized trend line placed right beside a number or table row with no axes or border box.",
      },
      {
        targetId: "statistic",
        label: "Statistic",
        text: "{c:statistic} shows a single figure. A tiny, word-sized trend line placed right beside a number or table row with no axes or border box.",
      },
    ],
  },
});
