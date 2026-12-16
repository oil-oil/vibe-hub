import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "volumetric-lighting",
  name: "Volumetric Lighting",
  cn: "体积光 / 丁达尔光束",
  cat: "布光与镜头",
  aliases: ["丁达尔效应", "God Rays", "耶稣光", "体积光束"],
  prerequisites: ["shadow", "chiaroscuro"],
  quote:
    "让清晨阳光透过高窗斜斜穿过空气里的微尘，在室内拉出清晰可见的斜向光柱，画面一下就有空间纵深了。",
  tagline: "光线穿过空气中的薄雾、尘埃或水汽时发生散射，在空中显现出清晰可见的立体光柱效果。",
  desc: "美术馆高窗倾泻的晨光、密林树隙漏下的光柱、或暗棚舞台斜射下来的光束，物理上源于丁达尔效应，在摄影与 3D 视觉里统称体积光（God Rays）。它把平时看不见的空气变成有纵深感的空间介质，一秒就能营造宏大、静谧或神圣的氛围。关键在于薄雾要极轻——空气太浑浊发白就会变成雾霾感，光束线条反而糊掉。",
  distinctions: [
    {
      targetId: "chiaroscuro",
      label: "明暗对照法",
      text: "{c:chiaroscuro} 重点看物体表面的强烈明暗对比；{c:volumetric-lighting} 重点让穿过空气的“光束本身”变成可见的立体光线。",
    },
  ],
  learning: {
    assumes: "想在建筑空间、产品发布会舞台或插画背景里做出穿透空气的立体光柱氛围。",
    outcome: "会用“体积光 / 丁达尔光束 + 轻薄空气微尘 + 清晰遮挡缝隙”向 AI 精准出图。",
  },
  en: {
    quote:
      "Let morning sunlight stream through tall windows and catch faint air dust so crisp diagonal light shafts cut across the shadowed room.",
    tagline:
      "Visible three-dimensional beams of light formed as rays scatter through light mist, dust, or atmospheric haze.",
    desc: "Driven by the Tyndall effect, volumetric lighting (god rays) turns empty air into tangible depth. It works best when directional light passes through clear architectural openings—windows, louvers, or tree canopy—against a darker interior with only faint haze.",
    demo: '<img src="/images/terms/volumetric-lighting.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Volumetric Lighting",
        visualKind: "volumetric-lighting",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Find an opening",
            text: "A gap in the shade shapes a visible beam against a dark background.",
          },
          {
            title: "Use a little haze",
            text: "Too much fog hides the subject.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Beams pasted onto a clear noon sky look artificial without haze or a plausible opening.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["chiaroscuro"],
      },
    ],
    lessonPractice: {
      title:
        "When asking for volumetric god rays in a minimalist room, the AI filled the room with thick muddy white smoke. How do you fix the prompt?",
      options: [
        {
          id: "light-haze-dark-room",
          label:
            "Dial back the haze to faint atmospheric dust, deepen the shadowed interior, and specify sunlight cutting diagonally through tall window openings",
          feedback:
            "Correct. Subtle air density against a shadowed backdrop lets clean rays stand out crisply.",
          correct: true,
        },
        {
          id: "add-more-fog",
          label: "Double the fog density until the walls vanish",
          feedback: "Thicker fog washes out contrast and hides the crisp beam edges.",
          correct: false,
        },
        {
          id: "bright-all-walls",
          label: "Overexpose all surrounding walls to pure white",
          feedback: "Light beams need darker surroundings to remain visible.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add subtle volumetric lighting (Tyndall god rays) to this minimalist architectural space: morning sunlight enters through tall side windows, catching faint atmospheric mist to form crisp diagonal light beams across a shadowed floor without washing out the room.",
    },
    learning: {
      assumes:
        "Let morning sunlight stream through tall windows and catch faint air dust so crisp diagonal light shafts cut across the shadowed room.",
      outcome:
        "Morning sunlight cuts diagonally through tall windows and faint haze, carving visible shafts of light.",
    },
    distinctions: [
      {
        targetId: "chiaroscuro",
        label: "Chiaroscuro",
        text: "Chiaroscuro contrasts bright and dark areas. Volumetric light reveals the path through the air.",
      },
    ],
  },
  references: [
    {
      title: "Volumetric Lighting & Tyndall Effect",
      title_en: "Volumetric Lighting & Tyndall Effect",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Volumetric_lighting",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/volumetric-lighting.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "体积光 / 丁达尔光束",
      visualKind: "volumetric-lighting",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "要有“缝隙”和“暗背景”，光束才显形",
          text: "阳光穿过窗框、树叶或百叶窗被切出明暗条纹，再配上偏暗的室内背景，空气中的光柱才能清清楚楚被看见。",
        },
        {
          title: "雾气宁轻勿重",
          text: "只需要一丝极淡的空气感让光显形；烟雾太浓会让整个画面灰蒙蒙一片，脏掉原本的高级质感。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "露天正午晴空无遮挡的平拍场景里强行叠体积光束会显得像廉价 PS 贴纸，必须配合合理的遮挡光源口与暗调环境。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["chiaroscuro"],
    },
  ],
  lessonPractice: {
    title:
      "让 AI 给极简室内图加丁达尔体积光，结果满屋子全是白茫茫浓烟，画面发灰发脏。怎么调整提示词？",
    options: [
      {
        id: "light-haze-dark-room",
        label: "只留薄雾，压暗背景，让阳光从高窗斜射进来",
        feedback: "对。通透的暗调环境配一丝极轻薄雾和清晰光源切口，光束才会既立体又干净。",
        correct: true,
      },
      {
        id: "add-more-fog",
        label: "把白雾再调浓一倍，遮住所有墙面细节",
        feedback: "雾气越浓越像失火现场，画面会彻底失去通透感。",
        correct: false,
      },
      {
        id: "bright-all-walls",
        label: "把四周墙面全部打成纯白高曝光",
        feedback: "四周和光束一样白，空气里的光柱就会彻底隐身看不见。",
        correct: false,
      },
    ],
    en: {
      title:
        "When asking for volumetric god rays in a minimalist room, the AI filled the room with thick muddy white smoke. How do you fix the prompt?",
      options: [
        {
          id: "light-haze-dark-room",
          label:
            "Dial back the haze to faint atmospheric dust, deepen the shadowed interior, and specify sunlight cutting diagonally through tall window openings",
          feedback:
            "Correct. Subtle air density against a shadowed backdrop lets clean rays stand out crisply.",
          correct: true,
        },
        {
          id: "add-more-fog",
          label: "Double the fog density until the walls vanish",
          feedback: "Thicker fog washes out contrast and hides the crisp beam edges.",
          correct: false,
        },
        {
          id: "bright-all-walls",
          label: "Overexpose all surrounding walls to pure white",
          feedback: "Light beams need darker surroundings to remain visible.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "为这个极简清水混凝土空间加入清晨体积光（丁达尔效应）：阳光从左侧高窗斜射进来，穿过空气中极轻的薄雾拉出清晰柔和的斜向光柱，在地面投下干净窗影，整体保持通透克制不发灰。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add subtle volumetric lighting (Tyndall god rays) to this minimalist architectural space: morning sunlight enters through tall side windows, catching faint atmospheric mist to form crisp diagonal light beams across a shadowed floor without washing out the room.",
    },
  },
});
