import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "monochromatic-accent",
  name: "Monochromatic + Accent",
  cn: "单色点缀",
  cat: "色彩与构图",
  aliases: ["黑白灰加一点红", "极简单色点亮", "中性底加单强调色"],
  prerequisites: ["color-rule-60-30-10", "contrast"],
  quote:
    "整页统一用克制的黑白灰单色阶，只在最核心的开关和主按钮上点一抹亮朱红，视线一秒就被吸过去。",
  tagline:
    "整张界面或画面几乎全部保持同一中性色阶，仅在唯一关键位置点上一抹鲜明强调色，制造极致聚焦。",
  desc: "从 Braun 工业设计到 Nothing 硬件、再到高端 SaaS 仪表盘，“黑白灰 + 一点亮色”几乎是永不过时的王牌打法。当整个画面 95% 都安静收敛在同一种中性色阶里时，那唯一的一抹爱马仕橙、信号红或电光蓝就像舞台追光灯一样，不用放大字号、不用加花哨动效，就能让用户一眼盯住最重要的数据、按钮或状态。",
  distinctions: [
    {
      targetId: "color-rule-60-30-10",
      label: "60-30-10 配色法则",
      text: "{c:color-rule-60-30-10} 使用主、辅、点缀三种不同色系搭配；{c:monochromatic-accent} 更极简克制，把整个底盘压成纯黑白灰或单一色系，只留一个高辨识度点缀色。",
    },
    {
      targetId: "muted-palette",
      label: "低饱和莫兰迪色",
      text: "{c:muted-palette} 强调多种柔和灰调色彩温和共处；{c:monochromatic-accent} 强调极简底色与唯一鲜活亮色之间的锐利反差。",
    },
  ],
  learning: {
    assumes: "不擅长搭配多组复杂颜色，想做出像 Braun、Leica 或苹果官网一样高级利落的极简视觉。",
    outcome: "用“全中性色阶 + 单一精准强调色”的极简配色策略，零风险做出极强视觉焦点。",
  },
  en: {
    quote:
      "Keep the entire UI in calm monochrome neutrals and drop one vivid signal-orange accent strictly onto the primary button.",
    tagline:
      "An almost entirely neutral or single-hue canvas energized by one crisp, restrained accent color.",
    desc: "Inspired by Braun hardware and Swiss editorial design, monochromatic-plus-accent puts 95% of your layout in quiet neutrals so a single intentional pop of color guides the eye effortlessly.",
    learning: {
      assumes:
        "Keep the entire UI in calm monochrome neutrals and drop one vivid signal-orange accent strictly onto the primary button.",
      outcome:
        "An almost entirely neutral or single-hue canvas energized by one crisp, restrained accent color.",
    },
    distinctions: [
      {
        label: "60-30-10 Color Rule",
        targetId: "color-rule-60-30-10",
        text: "The 60-30-10 rule distributes three areas.",
      },
      {
        label: "Muted Palette",
        targetId: "muted-palette",
        text: "Muted colors can span many hues.",
      },
    ],
    demo: '<svg width="100%" height="162" viewBox="0 0 200 120" aria-hidden="true"><rect x="10" y="10" width="180" height="100" rx="10" fill="#deddd8"/><circle cx="145" cy="48" r="24" fill="#252526"/><path stroke="#333" stroke-width="4" d="M30 30h70m-70 9h70m-70 9h70m-70 9h70m-70 9h70m-70 9h70"/><rect x="150" y="84" width="18" height="12" rx="2" fill="#fc5200"/></svg>',
    modules: [
      {
        type: "concept-visual",
        visualKind: "monochromatic-accent",
        title: "Monochromatic + Accent",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Find the first thing you notice",
            text: "One orange switch draws attention among gray controls.",
          },
          {
            title: "Keep the rest neutral",
            text: "Repeat the same grays on the case and dial to protect that focus.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Charts with many categories may need more color cues.",
      },
      { type: "learning-path", title: "Learn next", ids: ["color-rule-60-30-10", "muted-palette"] },
    ],
    lessonPractice: {
      title:
        "Your sleek monochrome audio recorder UI looks refined, but users struggle to spot the Record button at a glance. What fits best?",
      options: [
        {
          id: "single-signal-red",
          label:
            "Keep the entire interface in calm monochrome grays and light up only the Record button and live indicator in vivid signal red",
          feedback:
            "Correct. A single crisp accent color creates unmistakable focus while preserving minimalist restraint.",
          correct: true,
        },
        {
          id: "rainbow-buttons",
          label:
            "Color every single toolbar button in a different bright rainbow hue so nothing looks muted",
          feedback:
            "When every button shouts, none stands out—and the minimalist craft disappears.",
          correct: false,
        },
        {
          id: "grey-record-btn",
          label:
            "Make the Record button nearly the same pale gray as its background and shrink its label",
          feedback: "Lowering contrast makes the primary action even harder to find.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Use a crisp monochromatic-plus-accent palette: keep all surfaces and typography in refined shades of white, stone gray, and charcoal, reserving one vivid signal orange strictly for the primary action and active indicator.",
    },
  },
  references: [
    {
      title: "Monochromatic Color Schemes",
      title_en: "Monochromatic Color Schemes",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Monochromatic_color",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="162" viewBox="0 0 200 120" aria-hidden="true"><rect x="10" y="10" width="180" height="100" rx="10" fill="#deddd8"/><circle cx="145" cy="48" r="24" fill="#252526"/><path stroke="#333" stroke-width="4" d="M30 30h70m-70 9h70m-70 9h70m-70 9h70m-70 9h70m-70 9h70"/><rect x="150" y="84" width="18" height="12" rx="2" fill="#fc5200"/></svg>',
  modules: [
    { type: "concept-visual", visualKind: "monochromatic-accent", title: "单色点缀" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "点缀色越稀缺，号召力越强",
          text: "整屏只出现 1 到 3 处强调色时效果最惊艳；一旦到处都涂上它，点缀感就立刻失效。",
        },
        {
          title: "新手最稳的高级感捷径",
          text: "不需要纠结复杂色环搭配，只要做好黑白灰的明暗层次，挑一个干净亮色点睛就足够高级。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "多分类数据图表或需要同时用颜色区分四五种状态标签的复杂后台，单一强调色不够表达多维语义。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["color-rule-60-30-10", "muted-palette"] },
  ],
  lessonPractice: {
    title:
      "你用极简黑白灰设计了一款极客风音频软件界面，现在整个界面过于冷静，用户一眼找不到「开始录制」按钮。最契合原风格的改法是？",
    options: [
      {
        id: "single-signal-red",
        label:
          "保持整个界面干净的黑白灰单色阶不变，只把「开始录制」按钮和录音指示灯点亮为鲜明的信号红",
        feedback: "对。这正是经典工业设计里的单色点缀手法，既保住极简克制又让核心动作一眼聚焦。",
        correct: true,
      },
      {
        id: "rainbow-buttons",
        label: "把顶栏里所有十几个工具按钮分别涂成红橙黄绿青蓝紫，让每个按钮都同样鲜艳夺目",
        feedback: "每个按钮都抢眼等于没有重点，同时彻底破坏了极简工业美学。",
        correct: false,
      },
      {
        id: "grey-record-btn",
        label: "把「开始录制」按钮改成和背景几乎一样浅的淡灰色，并把按钮字号再缩小一档",
        feedback: "降低按钮对比度和字号只会让核心操作更难被发现。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your sleek monochrome audio recorder UI looks refined, but users struggle to spot the Record button at a glance. What fits best?",
      options: [
        {
          id: "single-signal-red",
          label:
            "Keep the entire interface in calm monochrome grays and light up only the Record button and live indicator in vivid signal red",
          feedback:
            "Correct. A single crisp accent color creates unmistakable focus while preserving minimalist restraint.",
          correct: true,
        },
        {
          id: "rainbow-buttons",
          label:
            "Color every single toolbar button in a different bright rainbow hue so nothing looks muted",
          feedback:
            "When every button shouts, none stands out—and the minimalist craft disappears.",
          correct: false,
        },
        {
          id: "grey-record-btn",
          label:
            "Make the Record button nearly the same pale gray as its background and shrink its label",
          feedback: "Lowering contrast makes the primary action even harder to find.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "采用极简「单色点缀」配色方案：整体界面与卡片全部收敛在干净的纯白、暖浅灰和深炭黑层级里，仅在最关键的主按钮与激活指示点上使用一抹鲜明的国际信号橙作为唯一焦点。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Use a crisp monochromatic-plus-accent palette: keep all surfaces and typography in refined shades of white, stone gray, and charcoal, reserving one vivid signal orange strictly for the primary action and active indicator.",
    },
  },
});
