import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "heatmap",
  name: "Heatmap",
  cn: "热力矩阵",
  cat: "数据可视化",
  aliases: ["热力图", "颜色密度矩阵", "日历热力图"],
  prerequisites: ["chart", "table"],
  quote: "把一周七天、每天 24 小时的活跃度画成颜色深浅的格子，让我一眼扫出高峰都在什么时候。",
  tagline: "用格子颜色的深浅代替密密麻麻的数字，帮人一眼扫出规律、峰值和空白区的矩阵图。",
  desc: "GitHub 个人主页的绿色提交日历、网站点击热区、或者按「星期 × 时段」统计的客服高峰表，都是热力矩阵的典型用法。当两个维度相乘产生上百个格子时，逐格读数字会看花眼，换成由浅到深的单色阶，高峰区块一秒跳出来。注意用单色或平滑双色阶，别用红绿蓝紫乱跳的彩虹色，否则眼睛分不出谁更深。",
  distinctions: [
    {
      targetId: "table",
      label: "数据表格",
      text: "{c:table} 适合精确查阅某一行每一列的数字；{c:heatmap} 擅长把上百格数据压成一张色块地图，先看整体分布与峰值。",
    },
  ],
  learning: {
    assumes: "见过 GitHub 贡献绿格或按星期时段统计的报表，想用更直观的方式发现高峰规律。",
    outcome: "知道双维度密集数据适合用热力矩阵，并能指定单色浅到深渐变与清晰图例。",
  },
  references: [
    {
      title: "Color Advice for Data Visualization",
      title_en: "Color Advice for Data Visualization",
      source: "ColorBrewer",
      url: "https://colorbrewer2.org/",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><rect x="27" y="20" width="17" height="17" rx="3" fill="var(--border)"/><rect x="48" y="20" width="17" height="17" rx="3" fill="var(--border)"/><rect x="69" y="20" width="17" height="17" rx="3" fill="var(--border)"/><rect x="90" y="20" width="17" height="17" rx="3" fill="var(--border)"/><rect x="111" y="20" width="17" height="17" rx="3" fill="var(--brand)"/><rect x="132" y="20" width="17" height="17" rx="3" fill="var(--border)"/><rect x="153" y="20" width="17" height="17" rx="3" fill="var(--border)"/><rect x="27" y="41" width="17" height="17" rx="3" fill="var(--border)"/><rect x="48" y="41" width="17" height="17" rx="3" fill="var(--border)"/><rect x="69" y="41" width="17" height="17" rx="3" fill="var(--brand)"/><rect x="90" y="41" width="17" height="17" rx="3" fill="var(--brand)"/><rect x="111" y="41" width="17" height="17" rx="3" fill="var(--brand)"/><rect x="132" y="41" width="17" height="17" rx="3" fill="var(--border)"/><rect x="153" y="41" width="17" height="17" rx="3" fill="var(--border)"/><rect x="27" y="62" width="17" height="17" rx="3" fill="var(--border)"/><rect x="48" y="62" width="17" height="17" rx="3" fill="var(--border)"/><rect x="69" y="62" width="17" height="17" rx="3" fill="var(--brand)"/><rect x="90" y="62" width="17" height="17" rx="3" fill="var(--brand)"/><rect x="111" y="62" width="17" height="17" rx="3" fill="var(--border)"/><rect x="132" y="62" width="17" height="17" rx="3" fill="var(--border)"/><rect x="153" y="62" width="17" height="17" rx="3" fill="var(--border)"/><rect x="27" y="83" width="17" height="17" rx="3" fill="var(--border)"/><rect x="48" y="83" width="17" height="17" rx="3" fill="var(--border)"/><rect x="69" y="83" width="17" height="17" rx="3" fill="var(--border)"/><rect x="90" y="83" width="17" height="17" rx="3" fill="var(--brand)"/><rect x="111" y="83" width="17" height="17" rx="3" fill="var(--border)"/><rect x="132" y="83" width="17" height="17" rx="3" fill="var(--border)"/><rect x="153" y="83" width="17" height="17" rx="3" fill="var(--border)"/></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "一周里什么时候最忙？",
      visualKind: "heatmap",
      example: {
        label: "热力矩阵",
        steps: [
          {
            id: "heatmap__0",
            label: "优先用单色由浅到深",
            demo: "<div>优先用单色由浅到深</div>",
            caption:
              "人眼天然觉得颜色越深数值越大；花哨的彩虹色阶会制造虚假分界线，让人误以为相邻数值差了很多。",
            action: {
              label: "数字按需展示，别全糊在格子里",
              target: "heatmap__1",
            },
          },
          {
            id: "heatmap__1",
            label: "数字按需展示，别全糊在格子里",
            demo: "<div>数字按需展示，别全糊在格子里</div>",
            caption:
              "几十上百个小格子全印上四位数字只会糊成噪点，默认看色块规律、悬停或点击某个格子再看精确数字最干净。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "优先用单色由浅到深",
          text: "人眼天然觉得颜色越深数值越大；花哨的彩虹色阶会制造虚假分界线，让人误以为相邻数值差了很多。",
        },
        {
          title: "数字按需展示，别全糊在格子里",
          text: "几十上百个小格子全印上四位数字只会糊成噪点，默认看色块规律、悬停或点击某个格子再看精确数字最干净。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "如果只有五六个分类比大小，柱状图比颜色深浅更容易精确比出差值——人眼对长度的分辨精度远高于对颜色深浅的精度。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["chart", "table"],
    },
  ],
  lessonPractice: {
    title:
      "AI 给一份活跃度热力图配了「蓝→绿→黄→红→紫」五段彩虹色，大家看一眼分不清哪个色块代表最高峰。应该怎么改？",
    options: [
      {
        id: "single-hue",
        label: "改成单一色相从浅到深的平滑渐变，并附简洁的低到高图例",
        feedback: "对。单色明度递进最符合直觉，而且对色觉障碍读者也更友好。",
        correct: true,
      },
      {
        id: "print-all-numbers",
        label: "保留彩虹色，在每个极小的格子里硬塞进完整数字",
        feedback: "彩虹色本身就在误导视线，小格塞数字只会更拥挤。",
        correct: false,
      },
      {
        id: "add-borders",
        label: "给每个格子加粗黑边框",
        feedback: "粗黑边框会抢走颜色深浅本身的对比。",
        correct: false,
      },
    ],
    en: {
      title:
        "The AI used a 5-color rainbow scale (blue to green to yellow to red to purple) on an activity heatmap, and nobody can tell which shade is highest at a glance. How do you fix it?",
      options: [
        {
          id: "single-hue",
          label:
            "Switch to a smooth single-hue light-to-dark ramp with a compact min-to-max legend",
          feedback:
            "Correct. Light-to-dark intensity is intuitive at a glance and far more accessible.",
          correct: true,
        },
        {
          id: "print-all-numbers",
          label: "Keep the rainbow palette and cram full numbers inside every tiny cell",
          feedback: "Crowding tiny cells with text does not fix a confusing color scale.",
          correct: false,
        },
        {
          id: "add-borders",
          label: "Add thick black borders around every cell",
          feedback: "Heavy grid borders overpower the subtle intensity differences.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "把这组按「星期 × 时段」统计的活跃数据做成热力矩阵：用同一色相从极浅到深色渐变表示从低到高，格子之间留细小间隙，右上角放一条简洁色阶说明，鼠标移到格子上再显示具体数值。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Render this day-by-hour activity dataset as a heatmap matrix: use a single-hue light-to-dark scale with crisp gaps between cells, a compact scale legend, and exact numbers revealed on hover.",
    },
  },
  en: {
    quote:
      "Turn our 7-day by 24-hour activity table into shaded color tiles so peak windows jump out immediately.",
    tagline:
      "A grid that encodes values through color intensity so patterns, peaks, and quiet zones stand out at a glance.",
    desc: "Familiar from GitHub contribution graphs and weekday-by-hour traffic matrices, a heatmap compresses hundreds of cells into one scannable pattern. Stick to a smooth single-hue light-to-dark ramp instead of a rainbow palette, and reveal exact numbers on hover.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><rect x="27" y="20" width="17" height="17" rx="3" fill="var(--border)"/><rect x="48" y="20" width="17" height="17" rx="3" fill="var(--border)"/><rect x="69" y="20" width="17" height="17" rx="3" fill="var(--border)"/><rect x="90" y="20" width="17" height="17" rx="3" fill="var(--border)"/><rect x="111" y="20" width="17" height="17" rx="3" fill="var(--brand)"/><rect x="132" y="20" width="17" height="17" rx="3" fill="var(--border)"/><rect x="153" y="20" width="17" height="17" rx="3" fill="var(--border)"/><rect x="27" y="41" width="17" height="17" rx="3" fill="var(--border)"/><rect x="48" y="41" width="17" height="17" rx="3" fill="var(--border)"/><rect x="69" y="41" width="17" height="17" rx="3" fill="var(--brand)"/><rect x="90" y="41" width="17" height="17" rx="3" fill="var(--brand)"/><rect x="111" y="41" width="17" height="17" rx="3" fill="var(--brand)"/><rect x="132" y="41" width="17" height="17" rx="3" fill="var(--border)"/><rect x="153" y="41" width="17" height="17" rx="3" fill="var(--border)"/><rect x="27" y="62" width="17" height="17" rx="3" fill="var(--border)"/><rect x="48" y="62" width="17" height="17" rx="3" fill="var(--border)"/><rect x="69" y="62" width="17" height="17" rx="3" fill="var(--brand)"/><rect x="90" y="62" width="17" height="17" rx="3" fill="var(--brand)"/><rect x="111" y="62" width="17" height="17" rx="3" fill="var(--border)"/><rect x="132" y="62" width="17" height="17" rx="3" fill="var(--border)"/><rect x="153" y="62" width="17" height="17" rx="3" fill="var(--border)"/><rect x="27" y="83" width="17" height="17" rx="3" fill="var(--border)"/><rect x="48" y="83" width="17" height="17" rx="3" fill="var(--border)"/><rect x="69" y="83" width="17" height="17" rx="3" fill="var(--border)"/><rect x="90" y="83" width="17" height="17" rx="3" fill="var(--brand)"/><rect x="111" y="83" width="17" height="17" rx="3" fill="var(--border)"/><rect x="132" y="83" width="17" height="17" rx="3" fill="var(--border)"/><rect x="153" y="83" width="17" height="17" rx="3" fill="var(--border)"/></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "When is the busiest part of the week?",
        visualKind: "heatmap",
        example: {
          label: "Heatmap",
          steps: [
            {
              id: "heatmap__0",
              label: "Start with one hue",
              demo: "<div>Start with one hue</div>",
              caption: "Let deeper shades mean more activity and keep the scale consistent.",
              action: {
                label: "Show values on demand",
                target: "heatmap__1",
              },
            },
            {
              id: "heatmap__1",
              label: "Show values on demand",
              demo: "<div>Show values on demand</div>",
              caption: "Point at a cell to read its value without covering the pattern in numbers.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Start with one hue",
            text: "Let deeper shades mean more activity and keep the scale consistent.",
          },
          {
            title: "Show values on demand",
            text: "Point at a cell to read its value without covering the pattern in numbers.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Bars make small differences between a few categories easier to judge.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["chart", "table"],
      },
    ],
    lessonPractice: {
      title:
        "The AI used a 5-color rainbow scale (blue to green to yellow to red to purple) on an activity heatmap, and nobody can tell which shade is highest at a glance. How do you fix it?",
      options: [
        {
          id: "single-hue",
          label:
            "Switch to a smooth single-hue light-to-dark ramp with a compact min-to-max legend",
          feedback:
            "Correct. Light-to-dark intensity is intuitive at a glance and far more accessible.",
          correct: true,
        },
        {
          id: "print-all-numbers",
          label: "Keep the rainbow palette and cram full numbers inside every tiny cell",
          feedback: "Crowding tiny cells with text does not fix a confusing color scale.",
          correct: false,
        },
        {
          id: "add-borders",
          label: "Add thick black borders around every cell",
          feedback: "Heavy grid borders overpower the subtle intensity differences.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Render this day-by-hour activity dataset as a heatmap matrix: use a single-hue light-to-dark scale with crisp gaps between cells, a compact scale legend, and exact numbers revealed on hover.",
    },
    learning: {
      assumes:
        "Turn our 7-day by 24-hour activity table into shaded color tiles so peak windows jump out immediately.",
      outcome:
        "When is the busiest part of the week? Let deeper shades mean more activity and keep the scale consistent.",
    },
    distinctions: [
      {
        targetId: "table",
        label: "Table",
        text: "{c:table} shows exact values in rows and columns. A grid that encodes values through color intensity so patterns, peaks, and quiet zones stand out at a glance.",
      },
    ],
  },
});
