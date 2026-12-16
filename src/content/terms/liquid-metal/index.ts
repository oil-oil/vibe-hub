import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "liquid-metal",
  name: "Liquid Metal",
  cn: "液态金属",
  cat: "材质与肌理",
  aliases: ["液态铬", "水银流体质感", "铬银雕塑"],
  prerequisites: ["fresnel-effect", "pvd-coating"],
  quote:
    "在素雅哑光石台上方悬浮一团流动的液态水银铬金属雕塑，表面像镜子般顺滑弯折，反射出柔和天光曲线。",
  tagline: "像流动水银或熔融镀铬一样光滑无缝的金属造型，兼具液体的有机张力与镜面的未来科幻光泽。",
  desc: "液态金属是潮流海报、音乐专辑封面、前沿 AI 品牌官网和 3D 艺术字里极具辨识度的视觉语言。它的迷人之处在于反差：造型像水滴一样柔软流动、饱满鼓胀，材质却像镜面镀铬一样冷冽锐利，把周围环境的明暗线条顺着曲面弯折成极具张力的光带。想做出高级感而不是廉价油腻感，秘诀在于“克制干净的环境反光”和“搭配素雅哑光背景”。",
  distinctions: [
    {
      targetId: "pvd-coating",
      label: "PVD 镀膜",
      text: "{c:pvd-coating} 是硬朗精密的实体硬件表面镀层；{c:liquid-metal} 强调整体像熔融水银般的有机流动形态与镜面弯曲反射。",
    },
    {
      targetId: "brushed-metal",
      label: "拉丝金属",
      text: "{c:brushed-metal} 带有工整精细的机械丝纹；{c:liquid-metal} 则完全无缝顺滑，如水银滴落般拥有饱满表面张力。",
    },
  ],
  learning: {
    assumes: "想生成高级未来感的液态金属主视觉或 3D 雕塑，避免画面反射杂乱像廉价锡纸。",
    outcome: "掌握“纯净棚拍环境 + 哑光底色衬托 + 饱满流动张力”的液态金属出图配方。",
  },
  en: {
    quote:
      "Suspend a sleek flowing chrome liquid-mercury sculpture above a matte stone plinth, bending clean studio light curves across its mirror surface.",
    tagline:
      "Seamless, mirror-like molten chrome forms combining fluid surface tension with sleek futuristic shine.",
    desc: "Because liquid metal acts like a curved mirror, its elegance depends on what surrounds it. Pair taut, smooth fluid shapes with clean studio light strips and a calm matte backdrop so reflections stay crisp instead of noisy.",
    learning: {
      assumes:
        "Suspend a sleek flowing chrome liquid-mercury sculpture above a matte stone plinth, bending clean studio light curves across its mirror surface.",
      outcome:
        "Smooth flowing chrome bends clean studio skylight curves above a calm matte stone base.",
    },
    distinctions: [
      { label: "PVD Coating", targetId: "pvd-coating", text: "PVD changes the surface finish." },
      {
        label: "Anisotropic Brushed Metal",
        targetId: "brushed-metal",
        text: "Brush marks stretch light in one direction.",
      },
    ],
    demo: '<img src="/images/terms/liquid-metal.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "liquid-metal", title: "Liquid Metal" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Clear the surroundings",
            text: "Every object nearby can appear in the curved reflection.",
          },
          {
            title: "Set it on matte paper",
            text: "A quiet base makes the flowing outline easier to trace.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Keep large reflections away from long reading passages.",
      },
      { type: "learning-path", title: "Learn next", ids: ["pvd-coating", "brushed-metal"] },
    ],
    lessonPractice: {
      title:
        "Your liquid chrome render looks muddy and messy like crumpled tin foil. What key element was likely missing?",
      options: [
        {
          id: "clean-reflections",
          label:
            "Clean, controlled studio light-band reflections and smooth, tension-filled fluid curves rather than noisy reflections",
          feedback:
            "Correct. Mirror-like liquid metal relies on clean studio light reflections and taut organic surfaces.",
          correct: true,
        },
        {
          id: "more-wrinkles",
          label:
            "Dense sharp creases, deep dents, and rough stone-like bumpiness across the surface to break smoothness",
          feedback: "Creases and rough bumps make it look even more like crumpled foil.",
          correct: false,
        },
        {
          id: "remove-light",
          label:
            "Turning off all studio light sources completely so no bright light bands appear on the chrome",
          feedback: "Without light sources to reflect, chrome turns into a flat black silhouette.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Minimalist studio art photograph of a sculpted flowing chrome liquid-mercury form hovering over a quiet matte warm-stone slab, reflecting clean curved studio skylights with mirror-like fluidity.",
    },
  },
  references: [
    {
      title: "Chrome / Mirror Finish Aesthetics",
      title_en: "Chrome / Mirror Finish Aesthetics",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Chrome_plating",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/liquid-metal.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "liquid-metal", title: "液态金属" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "环境越干净，液态金属越高级",
          text: "镜面金属就像一面弯折的镜子，环境里东西一多反光就会脏成一团；用极简棚拍光带反光最惊艳。",
        },
        {
          title: "用哑光底色托住镜面流动感",
          text: "把冷冽发亮的液态金属放在温润哑光石材、深炭灰或浅米白底色上，一柔一锐最容易出画廊大片。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "政务、医疗、严肃金融或以文字阅读为主的内容页面慎用大面积液态金属，容易喧宾夺主显浮躁。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["pvd-coating", "brushed-metal"] },
  ],
  lessonPractice: {
    title: "你生成的液态铬银雕塑看起来灰暗脏乱，像一团揉皱的旧锡纸。最可能忽略了哪个关键条件？",
    options: [
      {
        id: "clean-reflections",
        label: "没有设定干净利落的棚拍光带反射与光滑饱满的曲面张力，导致镜面反射了杂乱环境噪点",
        feedback: "对。镜面液态金属的美感几乎全由“饱满光滑的曲面 + 干净克制的环境光反射”决定。",
        correct: true,
      },
      {
        id: "more-wrinkles",
        label: "没有在金属表面刻满密集的折痕、凹坑与粗糙石材颗粒，导致表面看起来过于光滑平整",
        feedback: "折痕和粗糙颗粒只会让它更像揉皱锡纸或石头，背离液态水银的顺滑流体感。",
        correct: false,
      },
      {
        id: "remove-light",
        label: "没有把四周灯光全部关掉，导致金属表面出现了明亮的白色反光条带和阴影对比",
        feedback: "关掉全部灯光会让镜面金属变成一团死黑，失去所有立体轮廓。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your liquid chrome render looks muddy and messy like crumpled tin foil. What key element was likely missing?",
      options: [
        {
          id: "clean-reflections",
          label:
            "Clean, controlled studio light-band reflections and smooth, tension-filled fluid curves rather than noisy reflections",
          feedback:
            "Correct. Mirror-like liquid metal relies on clean studio light reflections and taut organic surfaces.",
          correct: true,
        },
        {
          id: "more-wrinkles",
          label:
            "Dense sharp creases, deep dents, and rough stone-like bumpiness across the surface to break smoothness",
          feedback: "Creases and rough bumps make it look even more like crumpled foil.",
          correct: false,
        },
        {
          id: "remove-light",
          label:
            "Turning off all studio light sources completely so no bright light bands appear on the chrome",
          feedback: "Without light sources to reflect, chrome turns into a flat black silhouette.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "极简艺术棚拍：一滴正在轻盈流动融合的镜面铬银液态金属雕塑，悬停在素雅的暖灰哑光石板上，表面无缝顺滑、优雅弯折出柔和的白色天光线条，未来主义雕塑质感，干净克制无杂乱反光。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Minimalist studio art photograph of a sculpted flowing chrome liquid-mercury form hovering over a quiet matte warm-stone slab, reflecting clean curved studio skylights with mirror-like fluidity.",
    },
  },
});
