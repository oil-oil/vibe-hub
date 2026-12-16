import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "small-multiples",
  name: "Small Multiples",
  cn: "小多图矩阵",
  cat: "数据可视化",
  aliases: ["网格小图", "分面图", "Trellis Chart", "Facet Grid"],
  prerequisites: ["chart", "data-ink-ratio"],
  quote: "把六条线全叠在一张图里缠成毛线团了，改成六个一样大小的并排小图，一眼对比各渠道走势。",
  tagline: "用完全相同的坐标标尺，把多组数据拆成一排并列小图方便横向对比的排法。",
  desc: "当你要同时比较 4 到 8 个地区或渠道的走势，把所有折线塞进同一张图往往交叉成“意大利面”，颜色再多也分不清谁是谁。拆成同样大小、同样纵轴刻度的小多图矩阵后，眼睛扫过去立刻看出哪一组暴涨、哪一组停滞。关键前提是所有小图必须共用同一把纵轴标尺，否则小波动会被自动拉满看起来像暴涨。",
  distinctions: [
    {
      targetId: "sparkline",
      label: "微型火花线",
      text: "{c:sparkline} 嵌在文字或表格行里，各自按自身起伏缩放；{c:small-multiples} 是独立成阵的对比图组，必须共享统一标尺才能公平比较高低。",
    },
  ],
  learning: {
    assumes: "遇到过七八条折线叠在一起看不清的图表，想换一种更清楚的对比展示方式。",
    outcome: "知道线太多时拆成小多图矩阵，并且会明确要求 AI 锁定统一的纵轴范围。",
  },
  references: [
    {
      title: "Envisioning Information: Small Multiples",
      title_en: "Envisioning Information: Small Multiples",
      source: "Edward Tufte",
      url: "https://www.edwardtufte.com/book/envisioning-information/",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><g transform="translate(8 10) scale(.47)"><path d="M15 85l26-32 22 10 16-26 26 30 31-25 10 6 36-25" fill="none" stroke="var(--brand)" stroke-width="7"/></g><g transform="translate(101 10) scale(.47)"><path d="M15 22l33 31 29-20 35 45 70-18" fill="none" stroke="var(--brand)" stroke-width="7"/></g><g transform="translate(8 60) scale(.47)"><path d="M15 22l33 31 29-20 35 45 70-18" fill="none" stroke="var(--brand)" stroke-width="7"/></g><g transform="translate(101 60) scale(.47)"><path d="M15 85l26-32 22 10 16-26 26 30 31-25 10 6 36-25" fill="none" stroke="var(--brand)" stroke-width="7"/></g></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "把四条线分开看",
      visualKind: "small-multiples",
      example: {
        label: "小多图矩阵",
        steps: [
          {
            id: "small-multiples__0",
            label: "共享标尺是灵魂",
            demo: "<div>共享标尺是灵魂</div>",
            caption:
              "如果每个小图各自按最大值自动缩放，涨了 10 单的冷门渠道和涨了 1000 单的主力渠道看起来一样高，极易误导判断。",
            action: {
              label: "可按强弱或特征排序",
              target: "small-multiples__1",
            },
          },
          {
            id: "small-multiples__1",
            label: "可按强弱或特征排序",
            demo: "<div>可按强弱或特征排序</div>",
            caption: "把增长最快的排前面、下滑的排后面，比按字母顺序随便排更容易一眼看出规律。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "共享标尺是灵魂",
          text: "如果每个小图各自按最大值自动缩放，涨了 10 单的冷门渠道和涨了 1000 单的主力渠道看起来一样高，极易误导判断。",
        },
        {
          title: "可按强弱或特征排序",
          text: "把增长最快的排前面、下滑的排后面，比按字母顺序随便排更容易一眼看出规律。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "只有 2 到 3 条线、且重点是看它们在某个时间点谁反超了谁，叠在同一张图里反而更直观；线一多到互相缠绕，再切小多图。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["chart", "data-ink-ratio", "sparkline"],
    },
  ],
  lessonPractice: {
    title:
      "把 6 个城市销量拆成小多图矩阵后，小城（月销 50）和大城（月销 5000）的两条曲线都顶到了各自画框的最上方。应该怎么改？",
    options: [
      {
        id: "shared-scale",
        label: "给全部 6 个小图统一锁定同一套纵轴刻度，让真实体量差距一目了然",
        feedback: "对。统一标尺是小多图能公平对比的前提，否则画面会制造虚假的同等高度。",
        correct: true,
      },
      {
        id: "add-colors",
        label: "给每个城市换上不同的彩虹配色来区分大小",
        feedback: "颜色不能替代刻度标尺，纵轴不统一依然会让人误判体量。",
        correct: false,
      },
      {
        id: "merge-back",
        label: "把 6 条线重新叠回一张图里",
        feedback:
          "叠回一张图在体量相差 100 倍时，小城依然会被压成贴底的一条直线，小多图配统一标尺更稳妥。",
        correct: false,
      },
    ],
    en: {
      title:
        "After splitting 6 city sales trends into small multiples, a small city (50/mo) and a major city (5,000/mo) both reach the very top of their boxes. How should you fix this?",
      options: [
        {
          id: "shared-scale",
          label:
            "Lock all 6 panels to the same shared y-axis scale so the real volume difference is visible",
          feedback: "Correct. Shared scales keep small multiples honest and directly comparable.",
          correct: true,
        },
        {
          id: "add-colors",
          label: "Give every city a different bright rainbow color",
          feedback: "Color does not fix misleading independent axes.",
          correct: false,
        },
        {
          id: "merge-back",
          label: "Put all 6 lines back into one overlapping chart",
          feedback:
            "Combining them reintroduces line tangling; keeping shared-scale small multiples stays much clearer.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "别把这六个渠道的折线叠在同一张图里了，改成 3 列 2 行的小多图矩阵：每个小图只画一条主线和标题，所有小图锁死相同的纵轴上限，这样能直接看出体量差距和各自走势。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Instead of overlapping all six channel lines in one chart, split them into a 3x2 small-multiples grid: one clean line and title per panel, all sharing the exact same y-axis scale so both volume and shape are easy to compare.",
    },
  },
  en: {
    quote:
      "Six overlapping lines turned into spaghetti—split them into a neat grid of matching mini charts so I can compare every channel at a glance.",
    tagline:
      "A grid of repeated mini charts that share the same axes and scale so multiple series can be compared cleanly side by side.",
    desc: "When 4 to 8 series tangle inside a single plot, readers spend all their energy tracing colors. Breaking them into small multiples gives every series its own quiet panel while keeping a single shared y-axis scale—without that shared scale, tiny fluctuations get stretched to look just as big as major peaks.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><g transform="translate(8 10) scale(.47)"><path d="M15 85l26-32 22 10 16-26 26 30 31-25 10 6 36-25" fill="none" stroke="var(--brand)" stroke-width="7"/></g><g transform="translate(101 10) scale(.47)"><path d="M15 22l33 31 29-20 35 45 70-18" fill="none" stroke="var(--brand)" stroke-width="7"/></g><g transform="translate(8 60) scale(.47)"><path d="M15 22l33 31 29-20 35 45 70-18" fill="none" stroke="var(--brand)" stroke-width="7"/></g><g transform="translate(101 60) scale(.47)"><path d="M15 85l26-32 22 10 16-26 26 30 31-25 10 6 36-25" fill="none" stroke="var(--brand)" stroke-width="7"/></g></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "What happens when you split the lines?",
        visualKind: "small-multiples",
        example: {
          label: "Small Multiples",
          steps: [
            {
              id: "small-multiples__0",
              label: "Keep a common scale",
              demo: "<div>Keep a common scale</div>",
              caption: "The same height should mean the same value in each panel.",
              action: {
                label: "Order the panels",
                target: "small-multiples__1",
              },
            },
            {
              id: "small-multiples__1",
              label: "Order the panels",
              demo: "<div>Order the panels</div>",
              caption: "Sort by strength or group similar shapes to make patterns easier to see.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Keep a common scale",
            text: "The same height should mean the same value in each panel.",
          },
          {
            title: "Order the panels",
            text: "Sort by strength or group similar shapes to make patterns easier to see.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Overlay two or three lines if the moment they cross is the main story.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["chart", "data-ink-ratio", "sparkline"],
      },
    ],
    lessonPractice: {
      title:
        "After splitting 6 city sales trends into small multiples, a small city (50/mo) and a major city (5,000/mo) both reach the very top of their boxes. How should you fix this?",
      options: [
        {
          id: "shared-scale",
          label:
            "Lock all 6 panels to the same shared y-axis scale so the real volume difference is visible",
          feedback: "Correct. Shared scales keep small multiples honest and directly comparable.",
          correct: true,
        },
        {
          id: "add-colors",
          label: "Give every city a different bright rainbow color",
          feedback: "Color does not fix misleading independent axes.",
          correct: false,
        },
        {
          id: "merge-back",
          label: "Put all 6 lines back into one overlapping chart",
          feedback:
            "Combining them reintroduces line tangling; keeping shared-scale small multiples stays much clearer.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Instead of overlapping all six channel lines in one chart, split them into a 3x2 small-multiples grid: one clean line and title per panel, all sharing the exact same y-axis scale so both volume and shape are easy to compare.",
    },
    learning: {
      assumes:
        "Six overlapping lines turned into spaghetti—split them into a neat grid of matching mini charts so I can compare every channel at a glance.",
      outcome:
        "What happens when you split the lines? The same height should mean the same value in each panel.",
    },
    distinctions: [
      {
        targetId: "sparkline",
        label: "Sparkline",
        text: "{c:sparkline} fits a trend into a line of text. A grid of repeated mini charts that share the same axes and scale so multiple series can be compared cleanly side by side.",
      },
    ],
  },
});
