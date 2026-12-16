import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "rim-lighting",
  name: "Rim Lighting",
  cn: "轮廓逆光",
  cat: "布光与镜头",
  aliases: ["轮廓光", "边缘逆光", "Edge Light", "Hair Light"],
  prerequisites: ["spotlight-stage", "contrast"],
  quote:
    "深色产品放在深色背景上快融成一团了，在背后打一道轮廓逆光，用一圈利落亮线把物体边缘勾出来。",
  tagline:
    "从主体背后偏侧方打出的光线，在物体外轮廓镶上一道细亮边缘，把它干净地从暗底背景里剥离出来。",
  desc: "拍黑色手机、深灰耳机或暗棚人物肖像时，主体和暗色背景很容易糊成一片死黑。从斜后方打一道轮廓逆光，沿着机身弧边、肩线或发丝勾出一圈克制的银白或暖金亮线，主体立刻像浮在深空里一样立体通透。轮廓光负责“勾边分离”，别开太爆让整块背景过曝发灰。",
  distinctions: [
    {
      targetId: "specular-border",
      label: "镜面高光描边",
      text: "{c:specular-border} 是网页深色卡片用 1px 渐变边框模拟出的 UI 边缘亮线；{c:rim-lighting} 是摄影和 3D 画面里真实的背后打光，沿着真实物体三维边缘自然亮起。",
    },
  ],
  learning: {
    assumes: "用 AI 生成深色科技产品图或暗底海报时，主体总和黑色背景糊在一起看不清外形。",
    outcome: "会直接用“轮廓逆光”把暗色主体从暗背景剥离出来，打造电影级立体分离感。",
  },
  en: {
    quote:
      "The dark object blends right into the dark background—add crisp rim lighting from behind to trace a clean bright edge along its silhouette.",
    tagline:
      "Back-angled light that carves a thin luminous edge along a subject's silhouette to separate it cleanly from a dark background.",
    desc: "Essential for dark-on-dark product shots and moody portraits, rim lighting lifts a matte black device or ceramic silhouette cleanly off a charcoal backdrop without brightening the entire scene.",
    demo: '<img src="/images/terms/rim-lighting.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Rim Lighting",
        visualKind: "rim-lighting",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Separate dark objects",
            text: "A backlight reveals where the subject ends against a dark backdrop.",
          },
          {
            title: "Keep the line thin",
            text: "A broad bright strip can overpower the main light.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "A white rim disappears against a white background. Use a darker backdrop.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["specular-border"],
      },
    ],
    lessonPractice: {
      title:
        "A matte black ceramic mug on a dark charcoal backdrop blends into the background so its shape disappears. What is the cleanest lighting fix?",
      options: [
        {
          id: "add-rim-light",
          label:
            "Place crisp rim lighting behind the mug so a thin highlight outlines its silhouette against the dark background",
          feedback:
            "Correct. Rim light preserves the moody dark aesthetic while cleanly separating the subject.",
          correct: true,
        },
        {
          id: "turn-bg-white",
          label: "Replace the entire backdrop with stark white and blast front light",
          feedback: "That throws away the dark studio mood entirely.",
          correct: false,
        },
        {
          id: "draw-red-stroke",
          label: "Paint a thick red cartoon outline around the mug in post",
          feedback: "Drawn outlines look fake instead of physically lit.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add crisp rim lighting from behind this dark subject against a charcoal backdrop: trace a razor-thin luminous highlight along the outer silhouette so the form separates cleanly from the background while the front stays moody.",
    },
    learning: {
      assumes:
        "The dark object blends right into the dark background—add crisp rim lighting from behind to trace a clean bright edge along its silhouette.",
      outcome:
        "Crisp backlighting traces a bright rim around matte dark objects, separating them cleanly from charcoal.",
    },
    distinctions: [
      {
        targetId: "specular-border",
        label: "Specular Border",
        text: "A specular border imitates a shiny edge in an interface. Rim lighting comes from behind the subject.",
      },
    ],
  },
  references: [
    {
      title: "Three-Point Lighting & Back/Rim Light",
      title_en: "Three-Point Lighting & Back/Rim Light",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Three-point_lighting",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/rim-lighting.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "轮廓逆光",
      visualKind: "rim-lighting",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "暗底拍暗物，必靠轮廓光救场",
          text: "黑色硬件、深色陶瓷、暗棚人像只要加一圈背后勾边光，高级感立刻翻倍，轮廓一眼清清楚楚。",
        },
        {
          title: "边缘要细，别抢主光的戏",
          text: "轮廓光是把主体从背景里“抠”出来的辅助线，宽度收细、亮度克制才显精致。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "纯白高调背景里打白轮廓光几乎看不出效果，轮廓逆光最出彩的舞台永远是中暗调到纯黑背景。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["specular-border"],
    },
  ],
  lessonPractice: {
    title:
      "一张深黑背景上的黑色哑光陶瓷杯宣传图，杯身轮廓几乎融进背景里看不清形状。最自然的摄影打光改法是？",
    options: [
      {
        id: "add-rim-light",
        label: "从杯子斜后方打一道克制的轮廓逆光，用一圈边缘高光把杯身从暗底剥离出来",
        feedback: "对。轮廓逆光既保留了暗棚的深邃气质，又把主体外形勾勒得一清二楚。",
        correct: true,
      },
      {
        id: "turn-bg-white",
        label: "把整张图改成惨白无影底色，正面猛打强光",
        feedback: "这直接丢掉了原本想做的暗棚沉稳氛围。",
        correct: false,
      },
      {
        id: "draw-red-stroke",
        label: "在照片里沿着杯子手动描一圈粗红线",
        feedback: "后期硬描粗线会像贴纸剪贴画，毫无真实光影质感。",
        correct: false,
      },
    ],
    en: {
      title:
        "A matte black ceramic mug on a dark charcoal backdrop blends into the background so its shape disappears. What is the cleanest lighting fix?",
      options: [
        {
          id: "add-rim-light",
          label:
            "Place crisp rim lighting behind the mug so a thin highlight outlines its silhouette against the dark background",
          feedback:
            "Correct. Rim light preserves the moody dark aesthetic while cleanly separating the subject.",
          correct: true,
        },
        {
          id: "turn-bg-white",
          label: "Replace the entire backdrop with stark white and blast front light",
          feedback: "That throws away the dark studio mood entirely.",
          correct: false,
        },
        {
          id: "draw-red-stroke",
          label: "Paint a thick red cartoon outline around the mug in post",
          feedback: "Drawn outlines look fake instead of physically lit.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "给暗棚里的深色主体加上一道干净的轮廓逆光：光线从斜后方勾勒出产品或人物的边缘亮线，让主体利落地从深灰背景中浮现出来；正面保持克制暗调，不要把整个背景照灰。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add crisp rim lighting from behind this dark subject against a charcoal backdrop: trace a razor-thin luminous highlight along the outer silhouette so the form separates cleanly from the background while the front stays moody.",
    },
  },
});
