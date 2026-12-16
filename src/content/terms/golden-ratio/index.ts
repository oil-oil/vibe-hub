import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "golden-ratio",
  name: "Golden Ratio",
  cn: "黄金比例构图",
  cat: "色彩与构图",
  aliases: ["黄金螺旋构图", "斐波那契螺旋", "1.618 构图"],
  prerequisites: ["rule-of-thirds", "modular-scale"],
  quote:
    "从正上方垂直俯拍这座螺旋楼梯，让盘旋的石阶曲线沿着黄金螺旋层层收束进画面右下方的黄金焦点，几何韵律极度舒适。",
  tagline:
    "依据自然界常见的 1:1.618 比例与黄金螺旋曲线编排元素轨迹，让观众视线沿着舒展弧线自然滑向核心焦点。",
  desc: "从鹦鹉螺壳、向日葵籽到古典名画与顶级建筑，黄金比例（约 1:1.618）和它衍生出的“黄金螺旋”之所以看着莫名顺眼，是因为它同时兼具秩序感与有机流动性。相比直来直去的三分法井字格，黄金螺旋更擅长驾驭曲线、旋转楼梯、海浪弧度或层层递进的构图，把观众目光不动声色地一圈圈卷进视觉中心。",
  distinctions: [
    {
      targetId: "rule-of-thirds",
      label: "三分法构图",
      text: "{c:rule-of-thirds} 用规整平直的 3×3 网格快速定位焦点；{c:golden-ratio} 焦点略微更靠内聚，并用流畅螺旋曲线串联整张画面的视觉动线。",
    },
    {
      targetId: "modular-scale",
      label: "模数阶梯",
      text: "{c:modular-scale} 用比例系数推导字号与排版尺寸层级；{c:golden-ratio} 在摄影和构图里用 1:1.618 螺旋和分割引导画面流动。",
    },
  ],
  learning: {
    assumes: "想让建筑摄影、海报曲线或自然风光不仅稳重，还能有一气呵成的流动韵律感。",
    outcome: "看懂黄金螺旋引导视线的曲线逻辑，在拍摄螺旋楼梯、海浪弧线或海报排版时精准运用。",
  },
  en: {
    quote:
      "Shoot straight down the limestone spiral staircase so its sweeping curve coils smoothly inward toward the lower-right golden focal point.",
    tagline:
      "Guiding the viewer's eye along a natural 1:1.618 spiral curve from wide breathing space inward to a poised focal point.",
    desc: "More fluid than straight grid lines, the golden spiral shines whenever architecture, waves, or organic curves sweep across the frame. Toggle the spiral overlay below to trace how the staircase naturally follows the curve.",
    learning: {
      assumes:
        "Shoot straight down the limestone spiral staircase so its sweeping curve coils smoothly inward toward the lower-right golden focal point.",
      outcome:
        "The limestone spiral coils gracefully inward along the golden ratio curve toward its focal eye.",
    },
    distinctions: [
      {
        label: "Rule of Thirds",
        targetId: "rule-of-thirds",
        text: "Thirds divide the frame into equal parts.",
      },
      {
        label: "Modular Scale",
        targetId: "modular-scale",
        text: "A modular scale sets related sizes.",
      },
    ],
    demo: '<img src="/images/terms/golden-ratio.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "golden-ratio", title: "Golden Ratio" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Follow a curve",
            text: "A winding staircase draws the eye toward a small center.",
          },
          {
            title: "Check the destination",
            text: "Use the curve as a guide and let the subject determine the final crop.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "A regular grid works well for a product listing.",
      },
      { type: "learning-path", title: "Learn next", ids: ["rule-of-thirds", "modular-scale"] },
    ],
    lessonPractice: {
      title:
        "You are photographing a graceful spiral staircase in a museum. How do you compose it with the golden spiral for maximum visual pull?",
      options: [
        {
          id: "coil-to-golden-point",
          label:
            "Shoot straight down so the wide outer railing curves smoothly inward, coiling the tightest inner eye onto the lower-right golden focal point",
          feedback:
            "Correct. Matching the staircase's natural tightening curve to the golden spiral pulls the eye effortlessly inward.",
          correct: true,
        },
        {
          id: "flat-straight-step",
          label:
            "Crouch down and shoot a tight flat view of just three straight steps, hiding the curve completely",
          feedback: "Shooting straight steps throws away the spiral flow entirely.",
          correct: false,
        },
        {
          id: "chaotic-clutter",
          label:
            "Snap a tilted corner crop half-blocked by trash bins and passersby so the railing cuts off abruptly",
          feedback: "Clutter and abrupt cropping break the smooth flowing curve of the spiral.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Minimalist overhead architectural photograph composed on the golden spiral: looking straight down into a pale limestone and bronze spiral staircase coiling smoothly inward toward the lower-right golden focal point under soft skylight.",
    },
  },
  references: [
    {
      title: "Golden Ratio in Composition",
      title_en: "Golden Ratio in Composition",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Golden_ratio",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/golden-ratio.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "golden-ratio", title: "黄金比例构图" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "天生适合曲线与盘旋轨迹",
          text: "楼梯、海浪、山脊、树枝或人物优雅转身弧线，用黄金螺旋组织起来比死板直线自然十倍。",
        },
        {
          title: "不必拿尺子精确到小数点",
          text: "构图时抓住“外松内紧、视线顺着弧线一路卷向黄金焦点”的节奏即可，切忌生硬套公式。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "普通双栏列表卡片或规整多宫格电商墙，直接用清晰对齐网格更利落，不必强扯黄金螺旋玄学。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["rule-of-thirds", "modular-scale"] },
  ],
  lessonPractice: {
    title: "你在美术馆里拍一座漂亮的圆形螺旋楼梯，怎样利用「黄金螺旋构图」拍出最强的视觉吸引力？",
    options: [
      {
        id: "coil-to-golden-point",
        label:
          "从正上方俯拍，让宽阔的外圈扶手弧线从画框外围优雅盘旋收窄，最终把楼梯最深处的中心点落在偏右下方的黄金焦点上",
        feedback: "对。顺着螺旋楼梯外宽内紧的天然弧度对齐黄金螺旋焦点，视线会被自然卷进画面深处。",
        correct: true,
      },
      {
        id: "flat-straight-step",
        label: "蹲在楼梯间平拍三节笔直的水泥台阶局部，完全避开扶手弧线和上下旋转的透视关系",
        feedback: "只拍三节直线台阶完全浪费了螺旋楼梯的流畅曲线，无法发挥黄金螺旋优势。",
        correct: false,
      },
      {
        id: "chaotic-clutter",
        label: "随意斜着抓拍半截被路人和垃圾桶挡住的楼梯角落，让曲线在画框边缘生硬截断",
        feedback: "视觉动线被杂物打断和硬截断，完全破坏了黄金螺旋流畅收束的秩序感。",
        correct: false,
      },
    ],
    en: {
      title:
        "You are photographing a graceful spiral staircase in a museum. How do you compose it with the golden spiral for maximum visual pull?",
      options: [
        {
          id: "coil-to-golden-point",
          label:
            "Shoot straight down so the wide outer railing curves smoothly inward, coiling the tightest inner eye onto the lower-right golden focal point",
          feedback:
            "Correct. Matching the staircase's natural tightening curve to the golden spiral pulls the eye effortlessly inward.",
          correct: true,
        },
        {
          id: "flat-straight-step",
          label:
            "Crouch down and shoot a tight flat view of just three straight steps, hiding the curve completely",
          feedback: "Shooting straight steps throws away the spiral flow entirely.",
          correct: false,
        },
        {
          id: "chaotic-clutter",
          label:
            "Snap a tilted corner crop half-blocked by trash bins and passersby so the railing cuts off abruptly",
          feedback: "Clutter and abrupt cropping break the smooth flowing curve of the spiral.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "极简建筑俯拍摄影，运用黄金螺旋构图：从正上方垂直俯视一座浅色石灰岩与深铜扶手打造的优雅螺旋楼梯，阶梯如鹦鹉螺般顺滑盘旋并层层收束向画面右下方的黄金焦点，柔和自然天光洒满弧面。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Minimalist overhead architectural photograph composed on the golden spiral: looking straight down into a pale limestone and bronze spiral staircase coiling smoothly inward toward the lower-right golden focal point under soft skylight.",
    },
  },
});
