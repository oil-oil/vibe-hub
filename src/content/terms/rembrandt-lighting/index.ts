import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "rembrandt-lighting",
  name: "Rembrandt Lighting",
  cn: "伦勃朗光",
  cat: "布光与镜头",
  aliases: ["三角光", "45度侧顶光", "伦勃朗布光"],
  prerequisites: ["shadow", "contrast"],
  quote:
    "给人物或雕像打上经典的伦勃朗光：一侧受光立体，另一侧暗部脸颊下留出一小块倒三角高光，很有电影戏剧感。",
  tagline:
    "光源位于主体侧上方 45 度，让半张脸落入阴影并在暗侧眼睛下方留下标志性倒三角亮区的经典布光法。",
  desc: "以荷兰画派大师伦勃朗命名，是肖像摄影、电影特写和 AI 生成写实人像里最容易出立体戏剧感的单灯打法。只需一盏偏侧上方的主光，就能同时拉出立体轮廓、眼神光和克制深邃的暗部，比正面大平光有故事感得多。注意光源别放太低或太偏侧，否则暗侧的三角亮区消失，就会变成生硬的「阴阳脸」分割光。",
  distinctions: [
    {
      targetId: "butterfly-lighting",
      label: "蝴蝶光",
      text: "{c:butterfly-lighting} 灯在正上方，左右对称显精致柔和；{c:rembrandt-lighting} 灯偏侧上方 45 度，明暗不对称，更有立体戏剧张力。",
    },
    {
      targetId: "chiaroscuro",
      label: "明暗对照法",
      text: "{c:chiaroscuro} 讲整张画面的大片深暗衬托极小亮区；{c:rembrandt-lighting} 特指人像面部暗侧眼下出现倒三角亮区的具体布光手法。",
    },
  ],
  learning: {
    assumes: "想用 AI 生成有电影立体感的人物肖像，而不是平平无奇的证件照大白光。",
    outcome: "认出伦勃朗光标志性的“暗侧眼下亮三角”，并能准确告诉 AI 光源方向与暗部质感。",
  },
  en: {
    quote:
      "Light this portrait with classic Rembrandt lighting—sculpted from one side-top angle with that small sunlit triangle on the shadowed cheek.",
    tagline:
      "A classic studio lighting setup angled from 45 degrees front-side and above, leaving one cheek in shadow except for a distinct triangle of light under the eye.",
    desc: "Named after the Dutch master, Rembrandt lighting gives portraits immediate cinema depth with just one directional light. Keep the light angled high enough so the signature triangle stays clear instead of splitting the face harshly down the middle.",
    demo: '<img src="/images/terms/rembrandt-lighting.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Rembrandt Lighting",
        visualKind: "rembrandt-lighting",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Look under the far eye",
            text: "The nose shadow should frame a small triangle of light on the darker cheek.",
          },
          {
            title: "Choose a dramatic subject",
            text: "Try an interview cover, a founder portrait or a sculpture poster.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Use even lighting for ID photos or skincare images that need both cheeks visible.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["butterfly-lighting", "chiaroscuro"],
      },
    ],
    lessonPractice: {
      title:
        "You asked for a Rembrandt-lit portrait, but the face came out flat and evenly bright from the front. How do you fix it?",
      options: [
        {
          id: "shift-key-45",
          label:
            "Move the key light to 45 degrees front-side and slightly above so the far cheek falls into shadow with a clear lit triangle under the eye",
          feedback:
            "Correct. Side-top directional light creates the depth and signature cheek triangle.",
          correct: true,
        },
        {
          id: "brighten-all",
          label: "Turn up fill lights all around to erase every shadow",
          feedback: "Removing shadows flattens the face completely.",
          correct: false,
        },
        {
          id: "add-rainbow",
          label: "Add red and blue neon lights on both sides",
          feedback:
            "Dual neon shifts into stylized club lighting rather than classic Rembrandt sculpting.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Light this portrait with classic Rembrandt lighting: place the key light at 45 degrees front-left and slightly above so the opposite cheek falls into rich shadow with a crisp small illuminated triangle under the eye, against a quiet dark background.",
    },
    learning: {
      assumes:
        "Light this portrait with classic Rembrandt lighting—sculpted from one side-top angle with that small sunlit triangle on the shadowed cheek.",
      outcome:
        "A 45° side-top key light carves depth and leaves the signature triangle of light under the shadowed eye.",
    },
    distinctions: [
      {
        targetId: "butterfly-lighting",
        label: "Butterfly Lighting",
        text: "Butterfly lighting centers the shadow below the nose. Rembrandt lighting leaves a triangle on one cheek.",
      },
      {
        targetId: "chiaroscuro",
        label: "Chiaroscuro",
        text: "Chiaroscuro describes contrast across the composition. The cheek triangle identifies this specific setup.",
      },
    ],
  },
  references: [
    {
      title: "Rembrandt Lighting in Photography",
      title_en: "Rembrandt Lighting in Photography",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Rembrandt_lighting",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/rembrandt-lighting.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "伦勃朗光",
      visualKind: "rembrandt-lighting",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "认准暗侧脸颊的「小三角亮区」",
          text: "那块恰好落在暗侧眼睛下方、鼻子斜影围出来的三角形亮光，就是伦勃朗光成立与否的直观验收标准。",
        },
        {
          title: "天然适合深沉、有故事感的主题",
          text: "人物采访封面、创始人黑底肖像、复古雕塑海报用伦勃朗光，单灯就能拍出大片质感。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "美妆护肤、清爽日系或需要均匀看清整张脸的证件照不适合用伦勃朗光，半边脸压暗会显得太沉重。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["butterfly-lighting", "chiaroscuro"],
    },
  ],
  lessonPractice: {
    title:
      "你让 AI 用伦勃朗光生成一张人像，结果人物整张脸被正面均匀照得白亮平淡、没有任何明暗起伏。怎么改最直接？",
    options: [
      {
        id: "shift-key-45",
        label: "主光移到侧上方 45 度，保留暗侧眼下的亮三角",
        feedback: "对。伦勃朗光靠侧上方单主光拉出明暗反差和暗侧三角亮区，正面平光出不来立体感。",
        correct: true,
      },
      {
        id: "brighten-all",
        label: "把四周补光灯全开到最亮，消除全部阴影",
        feedback: "阴影越少画面越平，刚好和伦勃朗光背道而驰。",
        correct: false,
      },
      {
        id: "add-rainbow",
        label: "在左右两边各加一盏红蓝霓虹灯",
        feedback: "双色霓虹属于赛博氛围光，不是经典的伦勃朗单主光立体造型。",
        correct: false,
      },
    ],
    en: {
      title:
        "You asked for a Rembrandt-lit portrait, but the face came out flat and evenly bright from the front. How do you fix it?",
      options: [
        {
          id: "shift-key-45",
          label:
            "Move the key light to 45 degrees front-side and slightly above so the far cheek falls into shadow with a clear lit triangle under the eye",
          feedback:
            "Correct. Side-top directional light creates the depth and signature cheek triangle.",
          correct: true,
        },
        {
          id: "brighten-all",
          label: "Turn up fill lights all around to erase every shadow",
          feedback: "Removing shadows flattens the face completely.",
          correct: false,
        },
        {
          id: "add-rainbow",
          label: "Add red and blue neon lights on both sides",
          feedback:
            "Dual neon shifts into stylized club lighting rather than classic Rembrandt sculpting.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "为这位人物肖像打上经典的伦勃朗光：主光从左前上方 45 度照下来，右侧脸颊自然落入柔和深暗，并在右眼下方留出一小块清晰的倒三角高光，背景压暗、保留清晰眼神光。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Light this portrait with classic Rembrandt lighting: place the key light at 45 degrees front-left and slightly above so the opposite cheek falls into rich shadow with a crisp small illuminated triangle under the eye, against a quiet dark background.",
    },
  },
});
