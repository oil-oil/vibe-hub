import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "chromatic-aberration",
  name: "Chromatic Aberration",
  cn: "光学色散",
  cat: "布光与镜头",
  aliases: ["紫边彩边", "色差边缘", "RGB 错位色散"],
  prerequisites: ["film-grain", "contrast"],
  quote:
    "在画面边缘强明暗交界处留一点点老镜头特有的细微青红彩边，消除过于完美的冰冷数码味，但千万别糊到正中间。",
  tagline:
    "光线穿过镜头镜片时不同颜色折射角度略有差异，在画面边缘高反差轮廓旁产生的极细青蓝/洋红彩边。",
  desc: "光学色散本来是老相机和广角镜头的物理小瑕疵（俗称“紫边”），但到了今天，当 3D 渲染和 AI 生成画面显得太干净、太假时，在画面四角的高反差边缘克制地保留 1 像素级青红光学彩边，会立刻唤起真实物理镜头的胶片感与复古质感。关键原则只有一条：**只在边缘极克制地出现**——一旦拉得太宽、连画面中心文字和人脸都重影花眼，就变成刺眼的“抖音故障风”。",
  distinctions: [
    {
      targetId: "film-grain",
      label: "胶片颗粒",
      text: "{c:film-grain} 是均匀覆盖全图的细腻胶片微噪点；{c:chromatic-aberration} 是镜头边缘高反差明暗线旁微微溢出的青红彩边。",
    },
  ],
  learning: {
    assumes: "见过复古胶片、3D 玻璃折射或电影镜头边缘那一丝微妙的青红光边。",
    outcome: "知道克制的边缘色散用来增加真实镜头质感，绝不滥用到正文和画面中心导致花眼。",
  },
  en: {
    quote:
      "Keep a whisper of vintage-lens chromatic aberration near the outer corners so the render feels shot on real glass—never heavy glitch splitting in the middle.",
    tagline:
      "Subtle cyan-and-magenta color fringing along high-contrast edges near frame corners caused by wavelengths bending slightly differently through glass.",
    desc: "Used with extreme restraint near outer corners, chromatic aberration gives overly sterile 3D renders and AI photos the warmth of real vintage lenses. Keep the center razor sharp and never let fringing bleed onto UI text.",
    demo: '<img src="/images/terms/chromatic-aberration.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Chromatic Aberration",
        visualKind: "chromatic-aberration",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Inspect bright edges",
            text: "Look for fine colored fringes near the corners.",
          },
          {
            title: "Use a light touch",
            text: "Wide color offsets quickly look like a digital glitch.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Avoid fringing on text, code and images that require accurate color.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["film-grain"],
      },
    ],
    lessonPractice: {
      title:
        "You wanted subtle lens chromatic aberration on a 3D render, but the AI split red and blue channels wildly across the center too. How do you dial it right?",
      options: [
        {
          id: "subtle-corners-only",
          label:
            "Restrict it to hairline cyan/magenta fringing strictly near the outer corners on high-contrast edges, leaving the center crisp",
          feedback:
            "Correct. Real lenses stay clean in the center and show slight fringing only toward the edges.",
          correct: true,
        },
        {
          id: "increase-offset",
          label: "Push the RGB split even wider into a heavy glitch effect",
          feedback:
            "Wide channel splitting is a stylized glitch effect, not subtle optical dispersion.",
          correct: false,
        },
        {
          id: "apply-to-body-text",
          label: "Apply the same RGB split to all page body text as well",
          feedback: "Color fringing on body text causes instant eye strain.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Preserve subtle vintage-lens chromatic aberration on this high-contrast silhouette: delicate 1px cyan and magenta fringing strictly along high-contrast edges near the outer frame corners, keeping the central subject completely sharp.",
    },
    learning: {
      assumes:
        "Keep a whisper of vintage-lens chromatic aberration near the outer corners so the render feels shot on real glass—never heavy glitch splitting in the middle.",
      outcome:
        "Subtle cyan and magenta fringing along high-contrast backlit edges evokes real vintage optics.",
    },
    distinctions: [
      {
        targetId: "film-grain",
        label: "Film Grain",
        text: "Film grain adds texture across the frame. Aberration separates colors along edges.",
      },
    ],
  },
  references: [
    {
      title: "Chromatic Aberration",
      title_en: "Chromatic Aberration",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Chromatic_aberration",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/chromatic-aberration.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "光学色散",
      visualKind: "chromatic-aberration",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "真实色散只躲在画框边缘",
          text: "物理镜片中心最平整几乎没有色散，越靠近画框四角曲率越大才微微显现；把色散锁在边缘才像真镜头。",
        },
        {
          title: "1 像素是胶片味，10 像素是眼花故障",
          text: "极微弱到“几乎没注意到，却觉得画面特别像真相机拍的”，就是最佳尺度。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "用户界面正文、代码编辑器和医疗/电商精准色图严禁加光学色散，会立刻引发视觉疲劳和色彩失真。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["film-grain"],
    },
  ],
  lessonPractice: {
    title:
      "想给一张 3D 静物渲染图加一点点真实相机镜头的光学色散，结果 AI 把整张图从中心到边缘红蓝错开了好几毫米，看得头晕。怎么修？",
    options: [
      {
        id: "subtle-corners-only",
        label: "只在四角高反差边缘留极细彩边，中心不偏色",
        feedback: "对。中心锐利、四角微散才是真实物理镜头的光学特征。",
        correct: true,
      },
      {
        id: "increase-offset",
        label: "继续拉大红蓝绿三通道偏移，变成 3D 眼镜海报",
        feedback: "过度错位属于故障特效（Glitch），不是克制的光学镜头色散。",
        correct: false,
      },
      {
        id: "apply-to-body-text",
        label: "顺便给网页上的正文说明文字也全加上红蓝重影",
        feedback: "文字加色散重影会直接毁掉阅读体验。",
        correct: false,
      },
    ],
    en: {
      title:
        "You wanted subtle lens chromatic aberration on a 3D render, but the AI split red and blue channels wildly across the center too. How do you dial it right?",
      options: [
        {
          id: "subtle-corners-only",
          label:
            "Restrict it to hairline cyan/magenta fringing strictly near the outer corners on high-contrast edges, leaving the center crisp",
          feedback:
            "Correct. Real lenses stay clean in the center and show slight fringing only toward the edges.",
          correct: true,
        },
        {
          id: "increase-offset",
          label: "Push the RGB split even wider into a heavy glitch effect",
          feedback:
            "Wide channel splitting is a stylized glitch effect, not subtle optical dispersion.",
          correct: false,
        },
        {
          id: "apply-to-body-text",
          label: "Apply the same RGB split to all page body text as well",
          feedback: "Color fringing on body text causes instant eye strain.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "为这张逆光建筑与树枝剪影照片保留复古胶片镜头的微妙光学色散：仅在靠近画框四角的强黑白交界边缘呈现极细的青蓝与洋红彩边，画面中心主体保持完全锐利干净。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Preserve subtle vintage-lens chromatic aberration on this high-contrast silhouette: delicate 1px cyan and magenta fringing strictly along high-contrast edges near the outer frame corners, keeping the central subject completely sharp.",
    },
  },
});
