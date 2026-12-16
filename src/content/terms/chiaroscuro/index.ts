import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "chiaroscuro",
  name: "Chiaroscuro",
  cn: "明暗对照法",
  cat: "布光与镜头",
  aliases: ["强明暗对比", "卡拉瓦乔式光影", "古典明暗法"],
  prerequisites: ["contrast", "rembrandt-lighting"],
  quote:
    "把四周环境大面积压进深暗里，只让一束斜射光精准照亮画面最核心的静物，像古典油画一样有力量。",
  tagline: "用大面积深邃暗部去反衬极小一块精准受光主体的强烈明暗对比美学。",
  desc: "源自文艺复兴与巴洛克油画（如卡拉瓦乔），中文直译就是「明与暗」。它不是简单把整张图调黑，而是克制地收窄光源范围：让画面 70% 以上退入如天鹅绒般深沉的暗影，把全部亮度和视线死死集中在唯一一处被斜光击中的主体上。暗部要留一点细腻过渡而不是死黑成一块色块，这样画面既有油画般的沉静力量，又极具聚焦力。",
  distinctions: [
    {
      targetId: "spotlight-stage",
      label: "暗棚聚光灯",
      text: "{c:spotlight-stage} 多指现代产品发布页的柔光聚光展台；{c:chiaroscuro} 是艺术与摄影里的强明暗对照构图，暗部占比更大、戏剧张力和油画质感更强烈。",
    },
  ],
  learning: {
    assumes: "觉得自己生成的暗色画面不够有焦点，到处都半亮不暗、缺少电影和画廊的沉静张力。",
    outcome: "会用「大片深暗 + 极窄一束精准斜光」把读者视线牢牢锁在唯一焦点上。",
  },
  en: {
    quote:
      "Let most of the frame fall into rich darkness and strike just the main subject with one tight diagonal beam of light, like an old master painting.",
    tagline:
      "Strong dramatic contrast where generous deep shadows surround a small, tightly illuminated focal area.",
    desc: "Rooted in Renaissance and Baroque painting, chiaroscuro locks attention onto a single lit subject by letting 70% or more of the frame sink into velvety darkness. Keep subtle tonal detail in the shadows so the scene feels atmospheric rather than flat black.",
    demo: '<img src="/images/terms/chiaroscuro.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Chiaroscuro",
        visualKind: "chiaroscuro",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Reserve the light",
            text: "A small lit area draws attention when most of the scene stays dark.",
          },
          {
            title: "Keep texture in shadow",
            text: "Look for faint surface detail even in the darkest parts.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Product listings and instruction diagrams need the smaller parts to stay visible.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["spotlight-stage"],
      },
    ],
    lessonPractice: {
      title:
        "Your chiaroscuro hero image lights four separate objects brightly across a gray background. What is missing?",
      options: [
        {
          id: "single-tight-beam",
          label:
            "Restraint in the shadows—narrow the light to one beam illuminating a single focal subject while letting the rest recede into deep shadow",
          feedback:
            "Correct. Chiaroscuro works because generous darkness makes the one lit area feel luminous.",
          correct: true,
        },
        {
          id: "more-lights",
          label: "Add more lights until the background turns bright white",
          feedback: "Brightening everything destroys the dramatic light-dark contrast.",
          correct: false,
        },
        {
          id: "max-saturation",
          label: "Crank color saturation to fluorescent levels",
          feedback: "Chiaroscuro is driven by tonal contrast, not neon saturation.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Compose this still life with classic chiaroscuro lighting: let most of the room recede into rich velvety shadow while one tight diagonal beam of warm light strikes only the focal object and its texture.",
    },
    learning: {
      assumes:
        "Let most of the frame fall into rich darkness and strike just the main subject with one tight diagonal beam of light, like an old master painting.",
      outcome:
        "Generous velvety shadow focuses all attention on a single narrow beam of warm light.",
    },
    distinctions: [
      {
        targetId: "spotlight-stage",
        label: "Spotlight Stage",
        text: "A spotlight picks out a subject. Chiaroscuro depends on the balance of light and dark across the whole image.",
      },
    ],
  },
  references: [
    {
      title: "Chiaroscuro — Art Term",
      title_en: "Chiaroscuro — Art Term",
      source: "Tate",
      url: "https://www.tate.org/art/art-terms/c/chiaroscuro",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/chiaroscuro.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "明暗对照法",
      visualKind: "chiaroscuro",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "留暗，是为了让那一点亮更亮",
          text: "整张图到处都亮等于哪里都不亮；敢于把七八成画面压暗，剩下的两成高光自然就成了绝对主角。",
        },
        {
          title: "暗部要有质感，不是死黑一片",
          text: "好的明暗对照在深暗里仍隐约能感受到桌面、布纹或空间的延伸，比硬抠在纯黑底上高级得多。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "电商白底主图、需要清晰展示产品全部细节的功能说明书不适合用明暗对照法，大面积阴影会遮挡次要部件。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["spotlight-stage"],
    },
  ],
  lessonPractice: {
    title:
      "用明暗对照法生成品牌故事主图时，画面里三四个物体各自都被一盏强灯照得通亮，背景也泛灰。缺少什么？",
    options: [
      {
        id: "single-tight-beam",
        label: "收窄主光只照主体，让其余部分暗下来",
        feedback: "对。明暗对照法的力量来自极高的暗部占比与精准的唯一亮部焦点。",
        correct: true,
      },
      {
        id: "more-lights",
        label: "再多加几盏灯把背景也照成纯白",
        feedback: "到处打亮会彻底破坏明暗对照的聚焦感。",
        correct: false,
      },
      {
        id: "max-saturation",
        label: "把所有物体调成高饱和荧光色",
        feedback: "明暗对照靠明度反差说话，而不是刺眼荧光色。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your chiaroscuro hero image lights four separate objects brightly across a gray background. What is missing?",
      options: [
        {
          id: "single-tight-beam",
          label:
            "Restraint in the shadows—narrow the light to one beam illuminating a single focal subject while letting the rest recede into deep shadow",
          feedback:
            "Correct. Chiaroscuro works because generous darkness makes the one lit area feel luminous.",
          correct: true,
        },
        {
          id: "more-lights",
          label: "Add more lights until the background turns bright white",
          feedback: "Brightening everything destroys the dramatic light-dark contrast.",
          correct: false,
        },
        {
          id: "max-saturation",
          label: "Crank color saturation to fluorescent levels",
          feedback: "Chiaroscuro is driven by tonal contrast, not neon saturation.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "用古典明暗对照法（Chiaroscuro）呈现这组静物：画面大部分环境沉入深邃静谧的暗影，只留一束从侧面落下的温暖窄光精准照亮核心器物与表面纹理，拉出强烈而克制的明暗反差。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Compose this still life with classic chiaroscuro lighting: let most of the room recede into rich velvety shadow while one tight diagonal beam of warm light strikes only the focal object and its texture.",
    },
  },
});
