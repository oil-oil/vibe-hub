import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "muted-palette",
  name: "Muted Palette",
  cn: "低饱和莫兰迪色",
  cat: "色彩与构图",
  aliases: ["莫兰迪色调", "高级灰配色", "柔和低饱和色盘"],
  prerequisites: ["color-rule-60-30-10", "hue-shifting"],
  quote:
    "把刺眼荧光感全部压下去，换成带一点柔和灰调的低饱和莫兰迪色盘：鼠尾草绿、燕麦米、雾霾蓝和干枯陶土，温柔又耐看。",
  tagline:
    "往每种颜色里轻轻掺入一层柔和灰调、降低刺眼鲜艳度的克制色盘，让多色同屏也能安静温润、久看不累。",
  desc: "高饱和纯色在手机屏上第一眼很抓人，看久了却容易刺眼显廉价；而把所有颜色的鲜艳度克制地拉低，像意大利画家莫兰迪的静物一样罩上一层温润“高级灰”——鼠尾草绿、雾蓝、燕麦米、暖陶土——就算同时用三四种颜色，画面依然平和舒缓、自带杂志编辑感。它非常适合博客阅读、生活方式品牌、家居电商和长时间停留的知识类产品。",
  distinctions: [
    {
      targetId: "monochromatic-accent",
      label: "单色点缀",
      text: "{c:monochromatic-accent} 底盘是无彩度黑白灰、靠一抹高饱和亮色出挑；{c:muted-palette} 允许丰富多彩的色相共存，靠统一压低饱和度来保持温柔和谐。",
    },
    {
      targetId: "color-rule-60-30-10",
      label: "60-30-10 配色法则",
      text: "{c:color-rule-60-30-10} 管的是颜色占地面积的主次比例；{c:muted-palette} 管的是颜色本身柔和克制的低饱和气质。",
    },
  ],
  learning: {
    assumes: "生成的页面或插画颜色太艳太冲、像廉价促销页，想快速调出高级耐看的画廊柔和色调。",
    outcome: "用“统一压低饱和度 + 鼠尾草绿/燕麦米/雾蓝/陶土”等具体低饱和色名，稳稳拿捏柔和质感。",
  },
  en: {
    quote:
      "Dial down harsh saturation into a calm muted palette—warm oatmeal, sage green, dusty blue, and terracotta—gentle enough for long reading.",
    tagline:
      "A softly desaturated color palette tinted with subtle gray tones so multiple colors coexist with serene editorial elegance.",
    desc: "Because every hue shares a gentle touch of gray, muted palettes let several colors sit side by side without clashing. Just remember to keep crisp dark-light contrast on body text and primary actions.",
    learning: {
      assumes:
        "Dial down harsh saturation into a calm muted palette—warm oatmeal, sage green, dusty blue, and terracotta—gentle enough for long reading.",
      outcome:
        "A softly desaturated color palette tinted with subtle gray tones so multiple colors coexist with serene editorial elegance.",
    },
    distinctions: [
      {
        label: "Monochromatic + Accent",
        targetId: "monochromatic-accent",
        text: "One accent draws attention to a single control.",
      },
      {
        label: "60-30-10 Color Rule",
        targetId: "color-rule-60-30-10",
        text: "Area ratios change how much space a color takes.",
      },
    ],
    demo: '<svg width="100%" height="162" viewBox="0 0 200 120" aria-hidden="true"><rect x="10" y="10" width="180" height="100" rx="7" fill="#f1e6d2"/><rect x="18" y="18" width="76" height="84" fill="#b3cad5"/><circle cx="52" cy="54" r="24" fill="#c58467"/><path fill="#7d927a" d="M18 55Q60 52 94 98V102H18Z"/><path stroke="#354340" stroke-width="5" d="M108 46h70m-70 15h54m-54 15h33"/></svg>',
    modules: [
      { type: "concept-visual", visualKind: "muted-palette", title: "Muted Palette" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Compare the cards",
            text: "A touch of gray lets sage, oat, mist blue and clay share the page.",
          },
          { title: "Check the type", text: "Keep the text dark even when the background softens." },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Use a stronger signal for an urgent warning.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["monochromatic-accent", "color-rule-60-30-10"],
      },
    ],
    lessonPractice: {
      title:
        "Your mindfulness journal app uses harsh neon purple, electric green, and glaring cyan, causing quick eye fatigue. What is the right fix?",
      options: [
        {
          id: "soften-to-muted",
          label:
            "Desaturate the palette into calm muted tones like sage green, dusty blue, and warm oatmeal while keeping crisp charcoal contrast for body text",
          feedback:
            "Correct. A muted palette feels serene and gentle while preserving clean readability.",
          correct: true,
        },
        {
          id: "add-flashing-neon",
          label:
            "Push the neon colors even brighter and add animated rainbow glowing borders around every card",
          feedback:
            "Brighter neons and flashing effects increase visual stress and break the calm mood.",
          correct: false,
        },
        {
          id: "fade-text-too",
          label:
            "Turn all body copy pale light-gray on a pale gray background so the text barely stands out",
          feedback: "Muted tones should never destroy text legibility.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Shift the palette to a refined muted editorial scheme: warm oatmeal base paired with sage green, dusty slate blue, soft terracotta, and muted clay—zero neon glare, calm and gentle for extended viewing.",
    },
  },
  references: [
    {
      title: "Muted Colors & Saturation in Design",
      title_en: "Muted Colors & Saturation in Design",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Colorfulness",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="162" viewBox="0 0 200 120" aria-hidden="true"><rect x="10" y="10" width="180" height="100" rx="7" fill="#f1e6d2"/><rect x="18" y="18" width="76" height="84" fill="#b3cad5"/><circle cx="52" cy="54" r="24" fill="#c58467"/><path fill="#7d927a" d="M18 55Q60 52 94 98V102H18Z"/><path stroke="#354340" stroke-width="5" d="M108 46h70m-70 15h54m-54 15h33"/></svg>',
  modules: [
    { type: "concept-visual", visualKind: "muted-palette", title: "低饱和莫兰迪色" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "多色同屏不打架的秘密武器",
          text: "因为所有颜色都被同一层柔和灰调“拉齐了脾气”，红绿蓝放一起也能温柔对话，特别适合信息卡片与阅读产品。",
        },
        {
          title: "别把文字对比度也压糊了",
          text: "背景和装饰色可以温柔低饱和，但正文文字和核心按钮仍要保持足够清晰的深浅反差，不能灰成一片看不清。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "应急告警提示、电竞游戏营销或需要瞬间高刺激冲动消费的大促横幅，低饱和色调会显得过于温吞。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["monochromatic-accent", "color-rule-60-30-10"],
    },
  ],
  lessonPractice: {
    title:
      "你正在做一款冥想与日记 App，结果页面里用满了高饱和荧光紫、亮草绿和刺眼天蓝，用户反馈看五分钟就眼酸。怎么调最对味？",
    options: [
      {
        id: "soften-to-muted",
        label:
          "将所有装饰色统一拉低饱和度并融入柔和灰调（如鼠尾草绿、雾蓝、暖米白），同时保持正文深炭灰的清晰可读对比度",
        feedback: "对。低饱和莫兰迪色既保留了温暖色相，又能带来平静舒缓的长时间阅读体验。",
        correct: true,
      },
      {
        id: "add-flashing-neon",
        label: "把荧光紫和亮草绿调得更加刺眼明亮，并加上循环闪烁的彩虹渐变边框吸引用户注意力",
        feedback: "更高饱和度与闪烁效果会让眼疲劳和焦躁感成倍加剧，完全背离冥想产品气质。",
        correct: false,
      },
      {
        id: "fade-text-too",
        label: "把正文文字也全部改成极浅的灰白色印在浅灰背景上，让整页几乎看不见文字轮廓",
        feedback: "低饱和不等于牺牲可读性，正文失去明暗对比会导致用户根本无法阅读。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your mindfulness journal app uses harsh neon purple, electric green, and glaring cyan, causing quick eye fatigue. What is the right fix?",
      options: [
        {
          id: "soften-to-muted",
          label:
            "Desaturate the palette into calm muted tones like sage green, dusty blue, and warm oatmeal while keeping crisp charcoal contrast for body text",
          feedback:
            "Correct. A muted palette feels serene and gentle while preserving clean readability.",
          correct: true,
        },
        {
          id: "add-flashing-neon",
          label:
            "Push the neon colors even brighter and add animated rainbow glowing borders around every card",
          feedback:
            "Brighter neons and flashing effects increase visual stress and break the calm mood.",
          correct: false,
        },
        {
          id: "fade-text-too",
          label:
            "Turn all body copy pale light-gray on a pale gray background so the text barely stands out",
          feedback: "Muted tones should never destroy text legibility.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "把整套色彩切换为克制的低饱和莫兰迪色盘：用燕麦暖白做主底色，搭配鼠尾草绿、雾霾蓝、暖陶土与柔和浅咖色，所有色彩都带一丝温润灰调，绝不出现刺眼荧光和高饱和纯色，久看舒服。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Shift the palette to a refined muted editorial scheme: warm oatmeal base paired with sage green, dusty slate blue, soft terracotta, and muted clay—zero neon glare, calm and gentle for extended viewing.",
    },
  },
});
