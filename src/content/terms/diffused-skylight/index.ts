import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "diffused-skylight",
  name: "Diffused Skylight",
  cn: "漫射天光",
  cat: "材质与肌理",
  aliases: ["美术馆天光", "柔光天花板", "散射自然顶光"],
  prerequisites: ["hard-soft-light", "ambient-occlusion"],
  quote:
    "给整个空间加上整片乳白透光玻璃吊顶的漫射天光：光线从上方极均匀地洒满全场，几乎没有刺眼硬影，安静如现代美术馆。",
  tagline:
    "阳光经过大面积磨砂玻璃或半透顶棚均匀打散后洒下的无影自然光，呈现宁静纯净的美术馆级空间氛围。",
  desc: "走进现代顶级美术馆或极简旗舰店，你常常会觉得整个空间亮得极其舒服、物体边缘却找不到一道刺眼的黑影——秘密就在头顶那整片“漫射天光”。它把刺眼直射日光转化成一整块巨型柔光顶棚，让建筑体块、家具纹理和产品本色在最真实、最宁静的光线里展现出来，也是高级产品棚拍与建筑效果图里最常借用的氛围光。",
  distinctions: [
    {
      targetId: "hard-soft-light",
      label: "柔光与硬光",
      text: "{c:hard-soft-light} 是任何方向大面积光源的通用对比概念；{c:diffused-skylight} 特指从建筑顶部整片透光顶棚均匀散射而下的美术馆式空间自然光。",
    },
    {
      targetId: "volumetric-lighting",
      label: "体积光",
      text: "{c:volumetric-lighting} 追求空气中戏剧性的清晰斜射光柱；{c:diffused-skylight} 则追求完全打散、无方向压迫感的极致纯净均匀顶光。",
    },
  ],
  learning: {
    assumes:
      "想让建筑空间、家居展示或产品白棚图拥有现代美术馆般的安静高级亮度，而不是刺眼筒灯斑块。",
    outcome: "用“大面积透光漫射顶棚 + 均匀柔和无硬影”稳定生成纯净通透的美术馆空间感。",
  },
  en: {
    quote:
      "Top the minimalist gallery with a full translucent diffused skylight ceiling so ultra-even, shadowless daylight fills the room calmly.",
    tagline:
      "Natural daylight scattered evenly through an expansive translucent ceiling for calm, shadowless museum illumination.",
    desc: "Diffused skylight turns the entire ceiling into one giant softbox, eliminating harsh spotlight hot spots and hard shadows so architecture, color, and surfaces breathe in quiet clarity.",
    learning: {
      assumes:
        "Top the minimalist gallery with a full translucent diffused skylight ceiling so ultra-even, shadowless daylight fills the room calmly.",
      outcome:
        "A translucent skylight ceiling bathes limestone and plaster in calm, even museum daylight.",
    },
    distinctions: [
      {
        label: "Hard vs. Soft Light",
        targetId: "hard-soft-light",
        text: "Softness describes shadow edges regardless of source.",
      },
      {
        label: "Volumetric Lighting",
        targetId: "volumetric-lighting",
        text: "Volumetric light makes a beam visible.",
      },
    ],
    demo: '<img src="/images/terms/diffused-skylight.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "diffused-skylight", title: "Diffused Skylight" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Compare the colors",
            text: "Broad overhead light reveals color without hard patches of glare.",
          },
          {
            title: "Check the corners",
            text: "Faint shadows at the joints keep the room from looking flat.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Use directional light for a dramatic thriller scene.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["hard-soft-light", "volumetric-lighting"],
      },
    ],
    lessonPractice: {
      title:
        "Your modern gallery render has dozens of harsh ceiling spotlights creating patchy glare and messy overlapping shadows. How do you achieve a serene museum glow?",
      options: [
        {
          id: "skylight-ceiling",
          label:
            "Replace the scattered spotlights with an expansive translucent diffused skylight ceiling that washes the room in ultra-even, shadowless daylight",
          feedback:
            "Correct. A full diffused skylight eliminates hot spots and overlapping shadows for calm museum lighting.",
          correct: true,
        },
        {
          id: "more-spotlights",
          label:
            "Double the number of spotlights and tint them in bright red, yellow, and blue theatrical beams",
          feedback: "Colored stage beams create chaotic glare rather than serene daylight.",
          correct: false,
        },
        {
          id: "pitch-black",
          label:
            "Seal the ceiling completely in black and light the gallery with a single flickering candle on the floor",
          feedback: "A single candle creates a dark dungeon mood instead of an airy gallery.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Minimalist modern art gallery topped with an expansive translucent milk-glass diffused skylight ceiling, flooding pale limestone floors and white walls with serene, ultra-even shadowless daylight.",
    },
  },
  references: [
    {
      title: "Daylighting in Museum Architecture",
      title_en: "Daylighting in Museum Architecture",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Daylighting",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/diffused-skylight.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "diffused-skylight", title: "漫射天光" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "最真实还原材质与本色",
          text: "没有浓重黑影和偏色聚光灯干扰，雕塑、画作、家具和商品原本的色彩与纹理一目了然。",
        },
        {
          title: "依赖细微角落暗影立住立体感",
          text: "漫射天光下没有生硬投射影，画面立体感主要靠墙角和地面接缝处柔和的接触暗部自然托起。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "如果你想拍暗黑悬疑电影感或强烈明暗戏剧冲突，均匀明亮的漫射天光会显得过于平和寡淡。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["hard-soft-light", "volumetric-lighting"],
    },
  ],
  lessonPractice: {
    title:
      "你正在渲染一个现代艺术画廊空间，结果天花板上密密麻麻的射灯在墙面打出一圈圈刺眼的亮斑和杂乱重影。怎么改成宁静的美术馆氛围？",
    options: [
      {
        id: "skylight-ceiling",
        label:
          "取消杂乱点状射灯，改用整片大面积乳白透光漫射天光顶棚，让自然光均匀柔和地洒满全场、消除生硬重影",
        feedback: "对。整片漫射天光吊顶能瞬间消除射灯光斑与杂乱阴影，建立纯粹静谧的美术馆光感。",
        correct: true,
      },
      {
        id: "more-spotlights",
        label: "把顶部的射灯数量再翻一倍，并分别调成红黄蓝三种高饱和舞台聚光色交叉照射展墙",
        feedback: "更多彩色聚光灯只会让光斑和阴影更加杂乱，像演唱会而非宁静画廊。",
        correct: false,
      },
      {
        id: "pitch-black",
        label: "把整片天花板完全封死涂黑，只在地板角落放一根昏暗闪烁的蜡烛照亮展厅",
        feedback: "昏暗烛光会变成阴郁地窖风，无法看清明亮纯净的空间与展品。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your modern gallery render has dozens of harsh ceiling spotlights creating patchy glare and messy overlapping shadows. How do you achieve a serene museum glow?",
      options: [
        {
          id: "skylight-ceiling",
          label:
            "Replace the scattered spotlights with an expansive translucent diffused skylight ceiling that washes the room in ultra-even, shadowless daylight",
          feedback:
            "Correct. A full diffused skylight eliminates hot spots and overlapping shadows for calm museum lighting.",
          correct: true,
        },
        {
          id: "more-spotlights",
          label:
            "Double the number of spotlights and tint them in bright red, yellow, and blue theatrical beams",
          feedback: "Colored stage beams create chaotic glare rather than serene daylight.",
          correct: false,
        },
        {
          id: "pitch-black",
          label:
            "Seal the ceiling completely in black and light the gallery with a single flickering candle on the floor",
          feedback: "A single candle creates a dark dungeon mood instead of an airy gallery.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "现代极简美术馆室内摄影：顶部覆盖整片宽阔的乳白透光漫射天光顶棚，将自然日光极其均匀温柔地洒满浅色石灰岩地面与素白展墙，全场几乎没有生硬暗影，氛围纯净宁静。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Minimalist modern art gallery topped with an expansive translucent milk-glass diffused skylight ceiling, flooding pale limestone floors and white walls with serene, ultra-even shadowless daylight.",
    },
  },
});
