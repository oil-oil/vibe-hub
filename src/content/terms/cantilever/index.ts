import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "cantilever",
  name: "Cantilever",
  cn: "悬挑结构",
  cat: "材质与肌理",
  aliases: ["悬臂出挑", "无柱悬空", "悬挑建筑"],
  prerequisites: ["board-formed-concrete", "scale-contrast"],
  quote:
    "让现代混凝土玻璃建筑大胆向山谷外深远悬挑出去，底下完全不设任何立柱，既有失重轻盈感又有结构震撼力。",
  tagline: "结构一端牢牢固定、另一端大跨度水平伸出悬空且下方无柱支撑，制造强烈的轻盈感与张力。",
  desc: "流水别墅之所以一眼震撼，核心就是大跨度的“悬挑结构”。把沉重的混凝土、石材或整块展示台横向伸到半空、底部留出大片干净虚空，会产生强烈的“反重力戏剧张力”。除了建筑与空间概念图，在高端家具（悬臂椅）、展台设计甚至悬浮卡片布局里，适当运用悬挑也能打破呆板的四脚落地对称，带来锐利的现代设计感。",
  distinctions: [
    {
      targetId: "scale-contrast",
      label: "大小对比构图",
      text: "{c:scale-contrast} 靠小人物和大体量对比营造宏伟尺度；{c:cantilever} 是利用一端固定、一端无柱悬空的力学造型制造视觉惊叹。",
    },
    {
      targetId: "board-formed-concrete",
      label: "清水混凝土",
      text: "{c:board-formed-concrete} 讲材质本身的素雅肌理；{c:cantilever} 讲建筑体块大胆向外悬空伸展的空间结构形态。",
    },
  ],
  learning: {
    assumes:
      "想让建筑概念图、展陈空间或现代装置显得充满现代张力与高级悬浮感，而不是四平八稳的方盒子。",
    outcome: "准确描述“大跨度横向伸出 + 下方无立柱留空”，让 AI 稳稳画出惊艳的悬挑结构。",
  },
  en: {
    quote:
      "Project the minimalist concrete-and-glass volume far out over the misty slope as a bold cantilever with zero columns underneath.",
    tagline:
      "A horizontal architectural projection anchored at one end and suspended freely with no columns beneath it.",
    desc: "Cantilevers create instant modern drama by balancing heavy mass over open air. Explicitly ask for zero supporting columns below the overhang and shoot slightly from the side so the depth of the projection reads unmistakably.",
    learning: {
      assumes:
        "Project the minimalist concrete-and-glass volume far out over the misty slope as a bold cantilever with zero columns underneath.",
      outcome:
        "A crisp concrete volume projecting column-free over the hillside creates poised anti-gravity tension.",
    },
    distinctions: [
      {
        label: "Scale Contrast",
        targetId: "scale-contrast",
        text: "Scale contrast uses a familiar object for size.",
      },
      {
        label: "Architectural Concrete",
        targetId: "board-formed-concrete",
        text: "Concrete describes the finish of the slab.",
      },
    ],
    demo: '<img src="/images/terms/cantilever.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "cantilever", title: "Cantilever" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Look underneath",
            text: "The open space under the projecting end makes the span visible.",
          },
          {
            title: "Move to one side",
            text: "A low side view shows how far the slab extends from its support.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "A heavy enclosed fortress calls for a grounded silhouette.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["scale-contrast", "board-formed-concrete"],
      },
    ],
    lessonPractice: {
      title:
        "AI added four thick pillars underneath your cantilevered hillside gallery, making it look ordinary. How do you fix the prompt?",
      options: [
        {
          id: "zero-columns",
          label:
            "Specify a deep horizontal overhang projecting over the slope with zero columns or supports underneath, framed from a low side angle to show the open void",
          feedback:
            "Correct. Explicitly excluding underneath columns and showing the void from the side restores cantilever drama.",
          correct: true,
        },
        {
          id: "add-more-pillars",
          label:
            "Replace the four posts with a full row of ornate marble Roman columns and decorative arches",
          feedback:
            "Classical colonnades are traditional load-bearing supports, the opposite of a cantilever.",
          correct: false,
        },
        {
          id: "top-down-flat",
          label:
            "Switch to a flat top-down roof plan view that hides the side profile and hillside completely",
          feedback: "A flat roof-only view cannot show the dramatic unsupported overhang.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Minimalist architectural exterior of a modern concrete and glass house dramatically cantilevering far out over a misty pine hillside with zero columns underneath, crisp geometry in calm overcast daylight.",
    },
  },
  references: [
    {
      title: "Cantilever in Architecture",
      title_en: "Cantilever in Architecture",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Cantilever",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/cantilever.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "cantilever", title: "悬挑结构" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "「下方留空无柱」是视觉魔力所在",
          text: "一定要强调悬挑下方无立柱、无支架，让沉重体块与下方虚空形成最直观的视觉冲突。",
        },
        {
          title: "低角度侧视最显出挑跨度",
          text: "正面平视容易把悬挑拍成普通平房；稍微从侧下方仰拍，伸向空中的跨度一眼震撼。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "乡村木屋、古典对称宫殿或讲究厚重封闭堡垒感的场景，大幅悬空会违背时代与结构气质。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["scale-contrast", "board-formed-concrete"],
    },
  ],
  lessonPractice: {
    title:
      "你想让 AI 画一座现代悬挑山间美术馆，结果它在伸出去的露台下面加了四根粗柱子，整栋楼看起来平平无奇。怎么改最直接？",
    options: [
      {
        id: "zero-columns",
        label:
          "明确要求主体水平大跨度悬挑出山坡，悬挑下方完全无任何立柱与斜撑，并用侧低视角突出底部大片虚空",
        feedback: "对。去掉底部支柱并从侧低角度交代下方悬空空间，悬挑的视觉张力立刻成立。",
        correct: true,
      },
      {
        id: "add-more-pillars",
        label: "把底部的四根柱子换成一排华丽的古典大理石罗马柱廊，并增加对称拱门装饰",
        feedback: "柱廊和拱门是古典承重结构，完全消除了现代悬挑的反重力特征。",
        correct: false,
      },
      {
        id: "top-down-flat",
        label: "改成完全垂直俯视屋顶平面图视角，只展示屋顶瓦片而不拍建筑侧面和底部山坡",
        feedback: "纯俯视屋顶完全看不出下方是否悬空，无法传达悬挑结构感。",
        correct: false,
      },
    ],
    en: {
      title:
        "AI added four thick pillars underneath your cantilevered hillside gallery, making it look ordinary. How do you fix the prompt?",
      options: [
        {
          id: "zero-columns",
          label:
            "Specify a deep horizontal overhang projecting over the slope with zero columns or supports underneath, framed from a low side angle to show the open void",
          feedback:
            "Correct. Explicitly excluding underneath columns and showing the void from the side restores cantilever drama.",
          correct: true,
        },
        {
          id: "add-more-pillars",
          label:
            "Replace the four posts with a full row of ornate marble Roman columns and decorative arches",
          feedback:
            "Classical colonnades are traditional load-bearing supports, the opposite of a cantilever.",
          correct: false,
        },
        {
          id: "top-down-flat",
          label:
            "Switch to a flat top-down roof plan view that hides the side profile and hillside completely",
          feedback: "A flat roof-only view cannot show the dramatic unsupported overhang.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "现代极简建筑摄影：一座清水混凝土与落地玻璃打造的山间住宅，巨大而利落的水平体块向薄雾松林山谷深远悬挑出去，悬挑下方完全无立柱支撑，干净的几何线条在阴天柔光下展现克制而震撼的反重力张力。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Minimalist architectural exterior of a modern concrete and glass house dramatically cantilevering far out over a misty pine hillside with zero columns underneath, crisp geometry in calm overcast daylight.",
    },
  },
});
