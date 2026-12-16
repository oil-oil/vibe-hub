import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "caustics",
  name: "Caustics",
  cn: "焦散光斑",
  cat: "布光与镜头",
  aliases: ["折射焦散", "水波光纹", "玻璃焦散光"],
  prerequisites: ["backdrop-blur", "shadow"],
  quote:
    "阳光穿过带竖纹的玻璃杯和水面后，在桌面投出那种晶莹晃动、亮晶晶的折射光纹，不要只剩一团死灰阴影。",
  tagline:
    "光线穿过透明曲面（如水杯、波纹水面、香水瓶或棱镜）折射汇聚后，在桌面或墙面投出的明亮锐利光纹。",
  desc: "AI 或新手渲染玻璃杯、泳池和香水瓶时，经常把玻璃阴影画成一团黑乎乎的灰影子，一眼就显得假。现实世界里，直射阳光穿透透明液体和曲面玻璃后会发生折射聚焦，在阴影内部形成灵动璀璨的亮色光带——这就是焦散光斑。在护肤品、香氛、饮品和夏日视觉里加上焦散，真实感和通透度会瞬间拉满。",
  distinctions: [
    {
      targetId: "backdrop-blur",
      label: "背景模糊",
      text: "{c:backdrop-blur} 只是把玻璃后面的画面模糊柔和；{c:caustics} 是直射光穿透透明物体后，在外部桌面或池底折射聚成的明亮光纹。",
    },
  ],
  learning: {
    assumes: "见过夏日阳光下水杯在桌面上映出的晶莹亮纹，想让透明材质生图摆脱死板塑料感。",
    outcome: "知道透明玻璃和水体配直射硬光才会产生焦散光斑，并能准确描述给 AI 生成。",
  },
  en: {
    quote:
      "Let direct sunlight pass through the ribbed glass and water so shimmering caustic light ribbons dance across the table instead of a flat gray shadow.",
    tagline:
      "Bright, crisp patterns of concentrated light cast onto a surface after rays refract through curved glass, liquid, or ripples.",
    desc: "Transparent glass looks fake when it casts a solid gray shadow. Pairing clear curved glass or water with low direct sunlight produces unmistakable caustic light patterns that immediately convey physical realism and clarity.",
    demo: '<img src="/images/terms/caustics.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Caustics",
        visualKind: "caustics",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Use direct light",
            text: "Sun through glass can concentrate light into sharp patterns.",
          },
          {
            title: "Try curved surfaces",
            text: "Ridges or ripples bend the light into changing lines.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Opaque matte objects under diffuse light will not produce sharp projected patterns.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["backdrop-blur"],
      },
    ],
    lessonPractice: {
      title:
        "Your sunlit perfume bottle photo casts a solid dark opaque shadow on the table, looking fake and heavy. How do you fix it?",
      options: [
        {
          id: "add-direct-caustics",
          label:
            "Specify low direct sunlight passing through the clear glass to cast crisp shimmering caustic patterns across the table",
          feedback:
            "Correct. Physical caustic light patterns instantly sell clear glass and liquid realism.",
          correct: true,
        },
        {
          id: "switch-overcast",
          label: "Switch to heavy overcast diffused lighting with no direct sun",
          feedback: "Diffused overcast light flattens shadows and cannot form crisp caustics.",
          correct: false,
        },
        {
          id: "paint-opaque",
          label: "Change the bottle to solid opaque matte plastic",
          feedback: "Opaque plastic eliminates transparency and refracted light entirely.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Photograph this ribbed crystal glass of water under low direct afternoon sunlight so bright, sharp caustic light ribbons refract cleanly across the warm stone table instead of casting a dull opaque shadow.",
    },
    learning: {
      assumes:
        "Let direct sunlight pass through the ribbed glass and water so shimmering caustic light ribbons dance across the table instead of a flat gray shadow.",
      outcome:
        "Low direct sunlight refracts through ribbed glass and water into crisp bright caustic ribbons.",
    },
    distinctions: [
      {
        targetId: "backdrop-blur",
        label: "Backdrop Blur",
        text: "Backdrop blur softens details behind a surface. Caustics cast bright patterns onto another surface.",
      },
    ],
  },
  references: [
    {
      title: "Caustic (Optics)",
      title_en: "Caustic (Optics)",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Caustic_(optics)",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/caustics.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "焦散光斑",
      visualKind: "caustics",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "透明介质 + 直射硬光 = 清晰焦散",
          text: "阴天散射光几乎出不来焦散；一定要配合低角度直射阳光或点光源，折射亮纹才会锐利通透。",
        },
        {
          title: "带棱纹或曲面最出效果",
          text: "长虹棱纹玻璃、微皱水面、多面切角香水瓶能把光线折成丰富精致的光带纹理。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "磨砂不透明材质和漫射阴天环境里不会出现锐利焦散，强行加上会违背物理常识显得不真实。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["backdrop-blur"],
    },
  ],
  lessonPractice: {
    title:
      "你让 AI 生成一张香水瓶的阳光桌面大片，结果玻璃瓶投在桌上的是一块实心黑影，毫无通透感。怎么补救？",
    options: [
      {
        id: "add-direct-caustics",
        label: "让低角度硬光穿过玻璃瓶，在浅色桌面投出亮纹",
        feedback: "对。加入物理真实的折射焦散光纹，透明玻璃质感一秒就活了。",
        correct: true,
      },
      {
        id: "switch-overcast",
        label: "改成厚重阴天漫射光，去掉所有阳光",
        feedback: "阴天漫射光没有聚焦折射，无法产生晶莹光斑。",
        correct: false,
      },
      {
        id: "paint-opaque",
        label: "把玻璃瓶改成不透明磨砂塑料瓶",
        feedback: "不透明材质无法折射光线，直接偏离了透明香氛大片的目标。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your sunlit perfume bottle photo casts a solid dark opaque shadow on the table, looking fake and heavy. How do you fix it?",
      options: [
        {
          id: "add-direct-caustics",
          label:
            "Specify low direct sunlight passing through the clear glass to cast crisp shimmering caustic patterns across the table",
          feedback:
            "Correct. Physical caustic light patterns instantly sell clear glass and liquid realism.",
          correct: true,
        },
        {
          id: "switch-overcast",
          label: "Switch to heavy overcast diffused lighting with no direct sun",
          feedback: "Diffused overcast light flattens shadows and cannot form crisp caustics.",
          correct: false,
        },
        {
          id: "paint-opaque",
          label: "Change the bottle to solid opaque matte plastic",
          feedback: "Opaque plastic eliminates transparency and refracted light entirely.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "在低角度直射午后阳光下拍摄这只透明竖纹玻璃杯：让光线穿过杯壁和清水，在浅暖石材桌面上投出清晰晶莹的焦散折射光斑，明暗利落，不要平淡无光的死灰影子。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Photograph this ribbed crystal glass of water under low direct afternoon sunlight so bright, sharp caustic light ribbons refract cleanly across the warm stone table instead of casting a dull opaque shadow.",
    },
  },
});
