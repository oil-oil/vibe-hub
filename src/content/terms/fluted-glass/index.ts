import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "fluted-glass",
  name: "Fluted Glass",
  cn: "长虹玻璃",
  cat: "材质与肌理",
  aliases: ["竖纹压花玻璃", "条纹玻璃", "水波纹玻璃"],
  prerequisites: ["caustics", "style-glass"],
  quote:
    "在前景放一扇竖向长虹玻璃隔断：把后面阳光下的绿植和陶瓶拉成一条条柔和发光的竖向色带，透光不透形。",
  tagline:
    "表面带有整齐竖向凹凸条纹的玻璃，能让光线通透穿过，同时把背后景物折射成朦胧优雅的条状剪影。",
  desc: "长虹玻璃是现代室内设计、品牌主视觉和高端网页背景里极受欢迎的材质。它不像磨砂玻璃那样把背后糊成一团灰雾，而是用一道道竖直棱柱把身后的色彩与光影拉成有节奏的垂直条纹，既有隐私层次，又能透出斑斓温暖的生命力。在设计海报背景或做“半遮掩”神秘预告图时，加一层长虹玻璃滤镜往往特别高级。",
  distinctions: [
    {
      targetId: "style-glass",
      label: "毛玻璃风格",
      text: "{c:style-glass} 是各方向均匀的雾面高斯模糊；{c:fluted-glass} 则通过竖向凹凸玻璃棱条产生定向拉伸与条纹折射。",
    },
    {
      targetId: "louvered-light",
      label: "百叶光影",
      text: "{c:louvered-light} 是实体百叶遮挡光线投出的明暗阴影条纹；{c:fluted-glass} 则是透明玻璃本身的光学折射条纹。",
    },
  ],
  learning: {
    assumes: "想用“透光不透形”的优雅遮挡营造层次感，而不是千篇一律的普通模糊遮罩。",
    outcome: "准确描述长虹玻璃的竖向棱纹折射效果，并用背后暖色主体与阳光衬出层次感。",
  },
  en: {
    quote:
      "Shoot through a vertical fluted glass partition so the sunlit vase and greenery behind dissolve into soft luminous vertical stripes.",
    tagline:
      "Vertically ribbed translucent glass that passes light freely while refracting silhouettes behind it into rhythmic stripes.",
    desc: "Unlike plain frosted glass that blurs evenly in every direction, fluted glass stretches shapes and colors vertically. Place sunlit greenery or warm objects behind it to create layered depth without visual clutter.",
    learning: {
      assumes:
        "Shoot through a vertical fluted glass partition so the sunlit vase and greenery behind dissolve into soft luminous vertical stripes.",
      outcome:
        "Vertical glass ribs refract backlit forms behind them into luminous, painterly vertical bands.",
    },
    distinctions: [
      {
        label: "Glassmorphism",
        targetId: "style-glass",
        text: "Frosted glass blurs in all directions.",
      },
      {
        label: "Louvered Light",
        targetId: "louvered-light",
        text: "Louvers project shadows onto another surface.",
      },
    ],
    demo: '<img src="/images/terms/fluted-glass.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "fluted-glass", title: "Fluted Glass" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Place color behind it",
            text: "Vertical ribs stretch a colored object into soft stripes.",
          },
          {
            title: "Check the silhouette",
            text: "Light still passes through as the outline breaks up.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Keep small labels and controls outside the distorted area.",
      },
      { type: "learning-path", title: "Learn next", ids: ["style-glass", "louvered-light"] },
    ],
    lessonPractice: {
      title:
        "Your fluted glass render came out looking like plain uniform frosted glass. How do you get the authentic fluted look?",
      options: [
        {
          id: "vertical-ribs",
          label:
            "Specify crisp vertical ribbed glass channels that stretch a warm vase and sunlit greenery behind it into luminous vertical bands",
          feedback:
            "Correct. Naming vertical ribs and colorful backlit shapes brings out the distinct striped refraction.",
          correct: true,
        },
        {
          id: "frosted-uniform",
          label:
            "Increase heavy uniform sandblasted frosting until everything behind the panel dissolves into plain gray fog",
          feedback: "Uniform frosting eliminates the vertical optical striping completely.",
          correct: false,
        },
        {
          id: "solid-brick",
          label:
            "Replace the glass partition with a completely opaque red brick wall lit by a dim floor lamp",
          feedback: "An opaque wall removes translucency and glass refraction entirely.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Editorial architectural shot looking through a tall vertical fluted glass partition into a sunlit studio, refracting a warm terracotta vase and eucalyptus branch behind it into soft luminous vertical stripes.",
    },
  },
  references: [
    {
      title: "Architectural Glass Textures",
      title_en: "Architectural Glass Textures",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Architectural_glass",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/fluted-glass.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "fluted-glass", title: "长虹玻璃" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "背后放「色彩分明的主体」最好看",
          text: "长虹玻璃本身无色，后面摆一抹暖陶红、绿植或阳光窗口，折射出的竖条光斑才鲜活有层次。",
        },
        {
          title: "透光不透形的天然神秘感",
          text: "非常适合新品悬念预告页、品牌抽象主视觉和讲究空间通透感的室内效果图。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "需要清晰阅读小号文字或辨认产品精细按键的区域，千万不要覆上长虹玻璃变形效果。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["style-glass", "louvered-light"] },
  ],
  lessonPractice: {
    title:
      "你想做一张隔着长虹玻璃看室内的氛围图，但生成结果只是一整块平平无奇的普通毛玻璃雾面。怎么改描述最管用？",
    options: [
      {
        id: "vertical-ribs",
        label: "明确写出规则排列的竖向凹凸玻璃棱条，让背后的暖色花瓶和绿植折射成清晰的垂直条纹色带",
        feedback: "对。强调竖向棱纹与背后高辨识度色块的条状拉伸，才能区别于均匀模糊的普通毛玻璃。",
        correct: true,
      },
      {
        id: "frosted-uniform",
        label: "增加厚重的均匀白色磨砂雾面层，把玻璃后面的一切形状和颜色彻底模糊成纯灰白背景",
        feedback: "均匀雾化会让画面退回普通毛玻璃，完全丢失长虹玻璃的条纹节奏。",
        correct: false,
      },
      {
        id: "solid-brick",
        label: "把透明玻璃隔断换成完全不透光的实心红砖墙，只在墙角保留一盏微弱的小台灯",
        feedback: "实心砖墙完全不透光，失去了玻璃折射的通透层次。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your fluted glass render came out looking like plain uniform frosted glass. How do you get the authentic fluted look?",
      options: [
        {
          id: "vertical-ribs",
          label:
            "Specify crisp vertical ribbed glass channels that stretch a warm vase and sunlit greenery behind it into luminous vertical bands",
          feedback:
            "Correct. Naming vertical ribs and colorful backlit shapes brings out the distinct striped refraction.",
          correct: true,
        },
        {
          id: "frosted-uniform",
          label:
            "Increase heavy uniform sandblasted frosting until everything behind the panel dissolves into plain gray fog",
          feedback: "Uniform frosting eliminates the vertical optical striping completely.",
          correct: false,
        },
        {
          id: "solid-brick",
          label:
            "Replace the glass partition with a completely opaque red brick wall lit by a dim floor lamp",
          feedback: "An opaque wall removes translucency and glass refraction entirely.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "建筑美学静物摄影：隔着一扇通透的竖向长虹玻璃隔断向阳光满溢的极简画室望去，玻璃后的陶土花瓶与翠绿尤加利枝叶被竖条棱纹折射成柔和发光的垂直色带与朦胧剪影，清透宁静。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Editorial architectural shot looking through a tall vertical fluted glass partition into a sunlit studio, refracting a warm terracotta vase and eucalyptus branch behind it into soft luminous vertical stripes.",
    },
  },
});
