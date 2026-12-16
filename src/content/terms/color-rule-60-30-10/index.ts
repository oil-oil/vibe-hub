import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "color-rule-60-30-10",
  name: "60-30-10 Color Rule",
  cn: "60-30-10 配色法则",
  cat: "色彩与构图",
  aliases: ["黄金配色比例", "主辅点缀三色比", "631 配色法"],
  prerequisites: ["contrast", "space"],
  quote:
    "按 60-30-10 配色法则重新分配整页颜色：60% 留给干净耐看的背景底色，30% 给卡片和文字块，只留 10% 给最关键的行动按钮。",
  tagline:
    "把画面色彩按 60% 主底色、30% 辅助色、10% 强调色分配的经典比例法则，让页面既丰富又绝不花哨。",
  desc: "新手做网页、PPT 或海报最容易踩的坑，就是选了三个好看的颜色却平均各铺三分之一，结果整张画面互相打架、完全不知道先看哪。60-30-10 配色法则直接给出一套零失误的面积秩序：60% 的安静主底色稳住呼吸感，30% 的辅助色撑起内容区块与层次，剩下 10% 的鲜明强调色只留给主按钮、核心数字或视觉焦点，瞬间高级耐看。",
  distinctions: [
    {
      targetId: "monochromatic-accent",
      label: "单色点缀",
      text: "{c:monochromatic-accent} 更极致，90% 以上都用同一中性色系、只点一抹亮色；{c:color-rule-60-30-10} 允许主色、辅助色和强调色三组色阶均衡协作。",
    },
    {
      targetId: "muted-palette",
      label: "低饱和莫兰迪色",
      text: "{c:muted-palette} 讲降低颜色本身的鲜艳度；{c:color-rule-60-30-10} 讲不同颜色在画面里所占的面积分配比例。",
    },
  ],
  learning: {
    assumes: "选好了喜欢的颜色，但一铺到网页或幻灯片上就显得杂乱没重点。",
    outcome:
      "用 60% 底色、30% 辅助色、10% 强调色的面积节奏，一句话让 AI 做出稳重且焦点明确的配色。",
  },
  en: {
    quote:
      "Rebalance the page with the 60-30-10 rule: 60% calm background, 30% structured surfaces, and only 10% vivid accent on primary actions.",
    tagline:
      "A classic color proportion rule—60% dominant neutral base, 30% secondary support, and 10% focal accent—for effortless visual balance.",
    desc: "Even a gorgeous color palette falls apart when every color fights for equal space. Reserving 60% for a quiet base, 30% for supporting surfaces, and just 10% for your accent makes any interface or poster feel immediately intentional.",
    learning: {
      assumes:
        "Rebalance the page with the 60-30-10 rule: 60% calm background, 30% structured surfaces, and only 10% vivid accent on primary actions.",
      outcome:
        "A classic color proportion rule—60% dominant neutral base, 30% secondary support, and 10% focal accent—for effortless visual balance.",
    },
    distinctions: [
      {
        label: "Monochromatic + Accent",
        targetId: "monochromatic-accent",
        text: "A single accent can sit on an entirely gray field.",
      },
      {
        label: "Muted Palette",
        targetId: "muted-palette",
        text: "A muted palette changes saturation.",
      },
    ],
    demo: '<svg width="100%" height="162" viewBox="0 0 200 120" aria-hidden="true"><rect x="10" y="10" width="180" height="100" rx="6" fill="#f6eddc"/><path d="M118 10h54v100h-54z" fill="#173444"/><path d="M172 10h18v100h-18z" fill="#ff6739"/><path d="M26 36h64m-64 14h41" stroke="#173444" stroke-width="6"/></svg>',
    modules: [
      { type: "concept-visual", visualKind: "color-rule-60-30-10", title: "60-30-10 Color Rule" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Compare the areas",
            text: "When orange fills a third of the page, the button competes with the background.",
          },
          {
            title: "Try another scale",
            text: "The same balance works across slides, websites and rooms.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "A pop art poster can deliberately give several colors equal weight.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["monochromatic-accent", "muted-palette"],
      },
    ],
    lessonPractice: {
      title:
        "Your landing page splits warm white, navy, and bright coral evenly in thirds, making the page noisy and hiding the main button. What fixes it fastest?",
      options: [
        {
          id: "rebalance-60-30-10",
          label:
            "Give warm white 60% as the calm base, use navy for 30% of structure and cards, and limit bright coral to 10% for key buttons",
          feedback:
            "Correct. Rebalancing color proportions immediately creates clear hierarchy without even changing your palette.",
          correct: true,
        },
        {
          id: "add-three-more-colors",
          label:
            "Add bright yellow, lime green, and neon purple so the page is divided into six equal colorful blocks",
          feedback: "Adding more loud colors compounds the visual noise.",
          correct: false,
        },
        {
          id: "coral-everywhere",
          label:
            "Flood 80% of the background in bright coral and float all body copy directly on top of it",
          feedback: "Using a loud accent as the dominant background causes instant eye fatigue.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Apply the 60-30-10 color rule across this layout: keep 60% as a calm neutral background, use 30% for secondary surfaces and typography structure, and reserve just 10% of the vivid accent color for primary buttons and key highlights.",
    },
  },
  references: [
    {
      title: "60-30-10 Color Rule in UI Design",
      title_en: "60-30-10 Color Rule in UI Design",
      source: "Interaction Design Foundation",
      url: "https://www.interaction-design.org/literature/topics/color-theory",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="162" viewBox="0 0 200 120" aria-hidden="true"><rect x="10" y="10" width="180" height="100" rx="6" fill="#f6eddc"/><path d="M118 10h54v100h-54z" fill="#173444"/><path d="M172 10h18v100h-18z" fill="#ff6739"/><path d="M26 36h64m-64 14h41" stroke="#173444" stroke-width="6"/></svg>',
  modules: [
    { type: "concept-visual", visualKind: "color-rule-60-30-10", title: "60-30-10 配色法则" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "「面积比」比「选什么色」更关键",
          text: "再高级的强调色一旦铺满半屏都会刺眼；把它克制在 10% 以内，哪怕亮橙或钴蓝也能显得很优雅。",
        },
        {
          title: "网页、PPT、室内设计全通用",
          text: "不仅是 UI 配色，做海报、品牌画册甚至装修选色，照 60-30-10 控面积几乎不会翻车。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "刻意追求波普艺术拼贴、霓虹撞色海报或儿童绘本感的多彩画面，可以主动打破 60-30-10 的克制比例。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["monochromatic-accent", "muted-palette"],
    },
  ],
  lessonPractice: {
    title:
      "你的产品官网选了米白、深海蓝和亮珊瑚橙三个色，现在每个颜色各占三分之一面积，整页吵闹又找不到主按钮。怎么改最快变高级？",
    options: [
      {
        id: "rebalance-60-30-10",
        label:
          "把米白扩到 60% 做安静主底色，深海蓝收为 30% 负责标题与区块，亮珊瑚橙压缩到 10% 只点亮主按钮",
        feedback: "对。不换色也能靠 60-30-10 面积重构立刻恢复视觉主次与高级感。",
        correct: true,
      },
      {
        id: "add-three-more-colors",
        label: "再额外加入亮黄、草绿和荧光紫三种高饱和色，把整页拆成六等分彩色大色块",
        feedback: "继续增加高饱和色块只会让画面更花哨，主按钮会彻底淹没。",
        correct: false,
      },
      {
        id: "coral-everywhere",
        label: "把整页背景全部改成亮珊瑚橙铺满 80% 面积，让按钮和文字也一起浮在亮橙色上",
        feedback: "把高饱和强调色当主底色会极其刺眼，迅速造成阅读疲劳。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your landing page splits warm white, navy, and bright coral evenly in thirds, making the page noisy and hiding the main button. What fixes it fastest?",
      options: [
        {
          id: "rebalance-60-30-10",
          label:
            "Give warm white 60% as the calm base, use navy for 30% of structure and cards, and limit bright coral to 10% for key buttons",
          feedback:
            "Correct. Rebalancing color proportions immediately creates clear hierarchy without even changing your palette.",
          correct: true,
        },
        {
          id: "add-three-more-colors",
          label:
            "Add bright yellow, lime green, and neon purple so the page is divided into six equal colorful blocks",
          feedback: "Adding more loud colors compounds the visual noise.",
          correct: false,
        },
        {
          id: "coral-everywhere",
          label:
            "Flood 80% of the background in bright coral and float all body copy directly on top of it",
          feedback: "Using a loud accent as the dominant background causes instant eye fatigue.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "严格按 60-30-10 配色法则设计这个页面：60% 面积使用干净的暖白底色留出呼吸感，30% 使用沉稳的深炭灰或浅石色划分卡片与内容层，只把 10% 的鲜明强调色留给主行动按钮和关键标签。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Apply the 60-30-10 color rule across this layout: keep 60% as a calm neutral background, use 30% for secondary surfaces and typography structure, and reserve just 10% of the vivid accent color for primary buttons and key highlights.",
    },
  },
});
