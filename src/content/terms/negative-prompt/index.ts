import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "negative-prompt",
  name: "Negative Prompt",
  cn: "负向提示词",
  cat: "请求与输出",
  aliases: ["反向提示词", "排除提示词", "Negative Prompting", "AI 避坑约束"],
  prerequisites: ["prompt", "multimodal"],
  quote:
    "除了告诉 AI 画什么，还要把我不想要的东西写进黑名单——不要廉价霓虹反光、不要杂乱背景、不要塑料蜡质感、不要假水印。",
  tagline: "在 AI 生图和创作中，专门写明“绝对不要出现哪些元素、风格或瑕疵”的排除清单。",
  desc: "只告诉 AI“画一只好看的极简陶瓷杯”，模型经常会按互联网默认审美顺手塞进紫红霓虹反光、油腻塑料光泽、杂乱厨房背景甚至莫名其妙的假文字水印。把高频踩雷项明确列成负向提示词（或在自然语言里用“避免/不要”精准排除），画面立刻从“一眼 AI 味”干净成画廊级实拍。注意排除清单要针对具体问题写三五条精准词，别盲目复制网上几百字互相打架的咒语。",
  distinctions: [
    {
      targetId: "prompt",
      label: "正向提示词",
      text: "正向 {c:prompt} 告诉 AI「你要画什么、怎么布光和构图」；{c:negative-prompt} 负责把模型爱顺手乱加的廉价套路、畸形和杂物挡在门外。",
    },
  ],
  learning: {
    assumes: "用 AI 生图时经常冒出油腻塑料感、莫名霓虹光、乱码文字或杂乱背景，想稳稳拦住它们。",
    outcome: "学会针对当前画面的真实毛病写 3–5 条具体排除项，而不是盲贴百字咒语。",
  },
  en: {
    quote:
      "Tell the model not just what to draw, but what to keep out—no neon reflections, no waxy plastic sheen, no busy clutter, and no fake watermarks.",
    tagline:
      "An explicit list of unwanted artifacts, styles, or elements to exclude from an AI-generated image.",
    desc: "Without guardrails, image models love slipping in neon casts, plastic sheen, busy clutter, or garbled text. Adding 3–5 targeted exclusions alongside clear positive direction turns generic 'AI look' renders into clean gallery-grade shots.",
    demo: '<img src="/images/terms/negative-prompt-clean.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb ai-card-visual">',
    modules: [
      {
        type: "concept-visual",
        title: "Negative Prompt",
        visualKind: "negative-prompt",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Describe the goal first",
            text: "Name the material and setting before listing unwanted details.",
          },
          {
            title: "Be selective",
            text: "A few recurring problems are easier to target than a long copied list.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Some models respond better to a positive alternative such as matte clay than to a ban on glare.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["prompt"],
      },
    ],
    lessonPractice: {
      title:
        "Your first AI mug render came back with neon purple glare, waxy plastic sheen, and messy kitchen clutter. What is the smartest way to fix it?",
      options: [
        {
          id: "positive-plus-targeted-neg",
          label:
            "State positive studio targets (matte stoneware, soft window light, quiet linen) and add targeted exclusions for neon cast, plastic gloss, clutter, and text",
          feedback:
            "Correct. Pairing clear positive direction with targeted exclusions cleans up AI artifacts reliably.",
          correct: true,
        },
        {
          id: "paste-200-words",
          label: "Paste a giant 200-word generic blocklist about extra fingers and anime eyes",
          feedback:
            "Irrelevant negative tags bloat the prompt and dilute attention from the actual product.",
          correct: false,
        },
        {
          id: "only-say-no",
          label: "Delete all positive description and write only 'no ugly, no cheap'",
          feedback:
            "Negative constraints cannot replace telling the model what you actually want to see.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Generate a clean studio photograph of a handmade matte stoneware mug on natural oak under soft window light against warm linen. Exclude: neon pink/purple reflections, glossy plastic sheen, messy background clutter, floating sparkles, text, or watermarks.",
    },
    learning: {
      assumes:
        "Tell the model not just what to draw, but what to keep out—no neon reflections, no waxy plastic sheen, no busy clutter, and no fake watermarks.",
      outcome:
        "Clear positive direction plus targeted exclusions delivers a calm, tactile studio shot.",
    },
    distinctions: [
      {
        targetId: "prompt",
        label: "Prompt",
        text: "The main prompt describes what to create. A negative prompt lists what to avoid.",
      },
    ],
  },
  references: [
    {
      title: "Stable Diffusion & Image Generation Prompting Guide",
      title_en: "Stable Diffusion & Image Generation Prompting Guide",
      source: "Hugging Face",
      url: "https://huggingface.co/docs/diffusers/using-diffusers/weighted_prompts",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/negative-prompt-clean.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb ai-card-visual">',
  modules: [
    {
      type: "concept-visual",
      title: "负向提示词",
      visualKind: "negative-prompt",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "先正向定好目标，再负向扫清高频雷区",
          text: "正向决定“长什么样”，负向切掉模型最爱顺手加的“塑料感、霓虹味、杂乱背景和乱码字”，两头夹击最稳。",
        },
        {
          title: "精准三五条，胜过网上抄两百字",
          text: "不同生图模型对纯否定词理解不同，现代多模态模型里直接用「素净背景、哑光陶器、无文字无水印、无霓虹偏色」既清楚又不容易反向触发不想要的元素。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "不要只靠负向提示词“不要这个不要那个”却忘了正面讲清楚想要什么；而且部分新一代模型更擅长听正面替代词（如写「哑光粗陶」比只写「不要反光」更稳）。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["prompt"],
    },
  ],
  lessonPractice: {
    title:
      "你想生成一张干净克制的陶瓷杯产品图，但第一版冒出了刺眼紫粉霓虹灯、油亮塑料光泽和凌乱背景。最有效的修改策略是？",
    options: [
      {
        id: "positive-plus-targeted-neg",
        label:
          "正面明确「哑光粗陶、自然窗光、素净亚麻底」，同时精准排除霓虹偏色、塑料光泽、杂乱背景和水印",
        feedback: "对。正面立住正确质感 + 负向精准扫除这版出现的具体瑕疵，出图立刻干净。",
        correct: true,
      },
      {
        id: "paste-200-words",
        label: "不管三七二十一，直接贴上网上抄的 200 个万能负向词（包括禁止多手指、禁止动漫脸）",
        feedback: "画一只杯子却塞满与人物动漫相关的无关否定词，只会稀释模型对真正重点的注意力。",
        correct: false,
      },
      {
        id: "only-say-no",
        label: "把正面描述全删掉，只写「不要难看、不要廉价」",
        feedback: "没有正面画面描述，模型根本不知道你要拍什么主体与光线。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your first AI mug render came back with neon purple glare, waxy plastic sheen, and messy kitchen clutter. What is the smartest way to fix it?",
      options: [
        {
          id: "positive-plus-targeted-neg",
          label:
            "State positive studio targets (matte stoneware, soft window light, quiet linen) and add targeted exclusions for neon cast, plastic gloss, clutter, and text",
          feedback:
            "Correct. Pairing clear positive direction with targeted exclusions cleans up AI artifacts reliably.",
          correct: true,
        },
        {
          id: "paste-200-words",
          label: "Paste a giant 200-word generic blocklist about extra fingers and anime eyes",
          feedback:
            "Irrelevant negative tags bloat the prompt and dilute attention from the actual product.",
          correct: false,
        },
        {
          id: "only-say-no",
          label: "Delete all positive description and write only 'no ugly, no cheap'",
          feedback:
            "Negative constraints cannot replace telling the model what you actually want to see.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "为我生成一只手工哑光粗陶杯的极简实拍图：自然橡木桌面、柔和侧窗光、素雅暖亚麻背景。明确排除：不要紫粉霓虹反光、不要塑料光泽、不要杂乱厨房背景、不要漂浮发光粒子、不要任何文字或假水印。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Generate a clean studio photograph of a handmade matte stoneware mug on natural oak under soft window light against warm linen. Exclude: neon pink/purple reflections, glossy plastic sheen, messy background clutter, floating sparkles, text, or watermarks.",
    },
  },
});
