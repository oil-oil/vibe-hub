import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "semantic-color-scale",
  name: "Semantic Color Scale",
  cn: "语义色阶与异常高亮",
  cat: "数据可视化",
  aliases: ["数据语义配色", "异常值凸显", "Focus + Context Color"],
  prerequisites: ["chart", "contrast"],
  quote: "别把图表涂成五颜六色，正常数据全压成浅灰，只把下跌异常和关键拐点亮出颜色。",
  tagline: "把颜色当成含义和警报而不是装饰：常规项保持中性灰，只用直觉语义色点亮涨跌或异常点。",
  desc: "新手做数据页常让每根柱子、每条线都各占一种亮色，结果满屏都在喊“看我”，反而找不到异常在哪。按语义配色只需要守住一条铁律：背景与正常项退回浅灰，只在真正需要采取行动的地方亮出强调色（如异常告警、目标拐点或涨跌方向）。同时别只靠红绿区分，配上箭头或符号才能照顾到色弱读者，也适配不同地区的涨跌颜色习惯。",
  distinctions: [
    {
      targetId: "design-token",
      label: "设计变量",
      text: "{c:design-token} 是把颜色值存成统一变量的技术手段；{c:semantic-color-scale} 决定图表里哪些数据该退成灰、哪些该亮出含义色。",
    },
  ],
  learning: {
    assumes: "做过后台图表，感觉颜色很多却抓不住哪里出了异常或重点。",
    outcome: "能要求 AI 把常规数据统一压成中性灰，只用语义色加符号高亮异常与拐点。",
  },
  references: [
    {
      title: "Practical Rules for Using Color in Charts",
      title_en: "Practical Rules for Using Color in Charts",
      source: "Stephen Few / Perceptual Edge",
      url: "https://www.perceptualedge.com/articles/visual_business_intelligence/rules_for_using_color.pdf",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><rect x="19" y="77" width="15" height="22" rx="3" fill="currentColor"/><rect x="40" y="57" width="15" height="42" rx="3" fill="currentColor"/><rect x="61" y="69" width="15" height="30" rx="3" fill="currentColor"/><rect x="82" y="42" width="15" height="57" rx="3" fill="currentColor"/><rect x="103" y="49" width="15" height="50" rx="3" fill="currentColor"/><rect x="124" y="19" width="15" height="80" rx="3" fill="var(--brand)"/><rect x="145" y="34" width="15" height="65" rx="3" fill="currentColor"/><rect x="166" y="50" width="15" height="49" rx="3" fill="currentColor"/><text x="100" y="17" text-anchor="middle" font-size="18" font-weight="750">↑</text></svg>',
  modules: [
    {
      type: "concept-visual",
      title: "哪种配色让八月更显眼？",
      visualKind: "semantic-color-scale",
      example: {
        label: "语义色阶与异常高亮",
        steps: [
          {
            id: "semantic-color-scale__0",
            label: "灰色才是图表里最重要的颜色",
            demo: "<div>灰色才是图表里最重要的颜色</div>",
            caption:
              "当 90% 的常规数据都安安静静退成中性灰，那 1 个亮起来的异常拐点一毫秒就会抓住眼球。",
            action: {
              label: "颜色要配形状或符号，还要看地区习惯",
              target: "semantic-color-scale__1",
            },
          },
          {
            id: "semantic-color-scale__1",
            label: "颜色要配形状或符号，还要看地区习惯",
            demo: "<div>颜色要配形状或符号，还要看地区习惯</div>",
            caption:
              "国内股市习惯红涨绿跌、欧美相反；同时加上 +/- 号或箭头，既避免跨市场误读，也能让色觉受限的人看懂。",
          },
        ],
      },
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "灰色才是图表里最重要的颜色",
          text: "当 90% 的常规数据都安安静静退成中性灰，那 1 个亮起来的异常拐点一毫秒就会抓住眼球。",
        },
        {
          title: "颜色要配形状或符号，还要看地区习惯",
          text: "国内股市习惯红涨绿跌、欧美相反；同时加上 +/- 号或箭头，既避免跨市场误读，也能让色觉受限的人看懂。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "当图表本来就是要平等展示 4 个无好坏之分的品类占比时，应使用低饱和且区分度均衡的分类色板，不要乱套红绿警报色。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["chart", "contrast", "design-token"],
    },
  ],
  lessonPractice: {
    title:
      "一份 12 个月的服务器延迟图里，只有 8 月出现一次严重故障飙升。哪种配色最能让团队一眼锁定问题？",
    options: [
      {
        id: "gray-plus-outlier",
        label: "其他 11 个月全部用浅灰，只把 8 月那根柱子高亮成警示色并标出峰值",
        feedback: "对。压暗背景、单点高亮，把读者的注意力精准送到真正需要处理的异常上。",
        correct: true,
      },
      {
        id: "twelve-colors",
        label: "12 个月各配一种鲜艳颜色，方便区分月份",
        feedback: "满屏高饱和色块会互相打架，反而稀释了对 8 月异常的聚焦。",
        correct: false,
      },
      {
        id: "green-and-red-all",
        label: "单数月全涂绿、双数月全涂红，看起来更有规律",
        feedback: "把语义警报色当成装饰交替涂色，会立刻误导读者以为一半月份都出故障了。",
        correct: false,
      },
    ],
    en: {
      title:
        "In a 12-month latency chart, only August suffered a severe spike. Which coloring helps the team spot it fastest?",
      options: [
        {
          id: "gray-plus-outlier",
          label:
            "Keep the other 11 months in soft neutral gray and highlight only August in an alert accent with a callout",
          feedback: "Correct. Muting baseline context lets the single anomaly stand out instantly.",
          correct: true,
        },
        {
          id: "twelve-colors",
          label: "Give each of the 12 months its own bright color",
          feedback:
            "Twelve competing colors create visual noise and bury the one month that matters.",
          correct: false,
        },
        {
          id: "green-and-red-all",
          label: "Alternate green and red across odd and even months for visual rhythm",
          feedback:
            "Using alert colors purely for decoration misleads readers into thinking half the year failed.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "重做这张折线和柱状图的配色：把所有正常区间压成克制的中性灰，只在超过预警阈值的异常点亮出醒目警示色，并加上简短文字标注原因；涨跌状态同时配上下箭头，不单靠颜色区分。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Recolor this chart semantically: push all normal data points into a calm neutral gray, highlight only the threshold-breaching outlier in an alert color with a short callout, and pair up/down arrows with trend colors so color is never the sole cue.",
    },
  },
  en: {
    quote:
      "Stop painting every bar a different bright color—mute normal data to light gray and only light up the anomaly.",
    tagline:
      "Using color strictly for meaning and focus: quiet neutral grays for normal baseline data, and clear semantic accents only for anomalies or directional changes.",
    desc: "When every bar shouts in a bright hue, nothing stands out. Muting 90% of baseline values to neutral gray lets a single outlier or turning point grab attention immediately. Always pair status colors with icons or +/- signs for color-blind accessibility and regional conventions.",
    demo: '<svg width="100%" height="116" viewBox="0 0 200 120" fill="currentColor" aria-hidden="true"><rect x="19" y="77" width="15" height="22" rx="3" fill="currentColor"/><rect x="40" y="57" width="15" height="42" rx="3" fill="currentColor"/><rect x="61" y="69" width="15" height="30" rx="3" fill="currentColor"/><rect x="82" y="42" width="15" height="57" rx="3" fill="currentColor"/><rect x="103" y="49" width="15" height="50" rx="3" fill="currentColor"/><rect x="124" y="19" width="15" height="80" rx="3" fill="var(--brand)"/><rect x="145" y="34" width="15" height="65" rx="3" fill="currentColor"/><rect x="166" y="50" width="15" height="49" rx="3" fill="currentColor"/><text x="100" y="17" text-anchor="middle" font-size="18" font-weight="750">↑</text></svg>',
    modules: [
      {
        type: "concept-visual",
        title: "Which palette draws attention to August?",
        visualKind: "semantic-color-scale",
        example: {
          label: "Semantic Color Scale",
          steps: [
            {
              id: "semantic-color-scale__0",
              label: "Start with gray",
              demo: "<div>Start with gray</div>",
              caption: "Reserve a strong color for the one value that deserves attention.",
              action: {
                label: "Add a second cue",
                target: "semantic-color-scale__1",
              },
            },
            {
              id: "semantic-color-scale__1",
              label: "Add a second cue",
              demo: "<div>Add a second cue</div>",
              caption: "Use a symbol or label too. Color conventions differ across regions.",
            },
          ],
        },
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Start with gray",
            text: "Reserve a strong color for the one value that deserves attention.",
          },
          {
            title: "Add a second cue",
            text: "Use a symbol or label too. Color conventions differ across regions.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "For categories of equal importance, choose equally prominent colors without implying success or failure.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["chart", "contrast", "design-token"],
      },
    ],
    lessonPractice: {
      title:
        "In a 12-month latency chart, only August suffered a severe spike. Which coloring helps the team spot it fastest?",
      options: [
        {
          id: "gray-plus-outlier",
          label:
            "Keep the other 11 months in soft neutral gray and highlight only August in an alert accent with a callout",
          feedback: "Correct. Muting baseline context lets the single anomaly stand out instantly.",
          correct: true,
        },
        {
          id: "twelve-colors",
          label: "Give each of the 12 months its own bright color",
          feedback:
            "Twelve competing colors create visual noise and bury the one month that matters.",
          correct: false,
        },
        {
          id: "green-and-red-all",
          label: "Alternate green and red across odd and even months for visual rhythm",
          feedback:
            "Using alert colors purely for decoration misleads readers into thinking half the year failed.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Recolor this chart semantically: push all normal data points into a calm neutral gray, highlight only the threshold-breaching outlier in an alert color with a short callout, and pair up/down arrows with trend colors so color is never the sole cue.",
    },
    learning: {
      assumes:
        "Stop painting every bar a different bright color—mute normal data to light gray and only light up the anomaly.",
      outcome:
        "Which palette draws attention to August? Reserve a strong color for the one value that deserves attention.",
    },
    distinctions: [
      {
        targetId: "design-token",
        label: "Design Token",
        text: "{c:design-token} stores reusable design choices. Using color strictly for meaning and focus: quiet neutral grays for normal baseline data, and clear semantic accents only for anomalies or directional changes.",
      },
    ],
  },
});
