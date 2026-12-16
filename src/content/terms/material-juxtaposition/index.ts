import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "material-juxtaposition",
  name: "Material Juxtaposition",
  cn: "材质对撞",
  cat: "材质与肌理",
  aliases: ["材质对比", "异质拼接", "冷暖材质搭配"],
  prerequisites: ["board-formed-concrete", "brushed-metal"],
  quote:
    "把冷峻粗糙的浅灰混凝土、温润的胡桃木、利落的拉丝不锈钢和半透磨砂玻璃克制地拼在一起，冷暖刚柔彼此成就。",
  tagline:
    "刻意把冷与暖、粗与细、透与实等性格迥异的材质并置交接，用触觉反差制造丰富的层次与高级感。",
  desc: "如果整个空间或画面从头到尾全是同一种材质，哪怕再昂贵也容易显得单调发闷；反过来如果乱堆十种花里胡哨的材料，又会变得杂乱像建材市场。真正高级的“材质对撞”，是在统一克制的色调里精选 2 到 4 种触感反差鲜明的材质——比如粗粝原石配细腻拉丝金属、冷灰混凝土配温润胡桃木、厚实石材配轻盈长虹玻璃——让每种材质在彼此衬托下更有存在感。",
  distinctions: [
    {
      targetId: "board-formed-concrete",
      label: "清水混凝土",
      text: "{c:board-formed-concrete} 展示单一建筑材料的纯粹美学；{c:material-juxtaposition} 讲究把冷硬混凝土与温润木材、金属、玻璃并置出触觉对话。",
    },
    {
      targetId: "contrast",
      label: "对比",
      text: "{c:contrast} 泛指大小、明暗、色彩等视觉差异；{c:material-juxtaposition} 聚焦在物理触感维度上的冷暖、粗细、软硬交接对比。",
    },
  ],
  learning: {
    assumes: "觉得纯单一材质的场景太冰冷单调，但又怕混搭太多元素显得土气杂乱。",
    outcome: "学会用“冷暖/粗细/虚实”三组反差维度精选 2–4 种材质，搭出高级耐看的空间与产品静物。",
  },
  en: {
    quote:
      "Bring raw concrete, warm walnut timber, brushed steel, and frosted glass into clean contact so cool and warm textures elevate each other.",
    tagline:
      "Pairing contrasting surfaces—such as cool stone, warm wood, crisp metal, and translucent glass—to create rich tactile depth.",
    desc: "Great minimalism rarely relies on a single surface. Select two to four tactile opposites across cool/warm or matte/glossy while keeping colors restrained so every material feels more vivid beside its neighbor.",
    learning: {
      assumes:
        "Bring raw concrete, warm walnut timber, brushed steel, and frosted glass into clean contact so cool and warm textures elevate each other.",
      outcome:
        "Raw concrete, warm walnut, brushed steel, and frosted glass meet cleanly in poised tactile contrast.",
    },
    distinctions: [
      {
        label: "Architectural Concrete",
        targetId: "board-formed-concrete",
        text: "Concrete can stand alone as one surface.",
      },
      {
        label: "Contrast",
        targetId: "contrast",
        text: "Contrast can also come from size or color.",
      },
    ],
    demo: '<img src="/images/terms/material-juxtaposition.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        visualKind: "material-juxtaposition",
        title: "Material Juxtaposition",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Compare how surfaces feel",
            text: "Try rough stone against smooth glass or warm wood against cool steel.",
          },
          {
            title: "Limit the mix",
            text: "Two to four materials in related tones keep the joint easy to read.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "One texture is often clearer in a small icon.",
      },
      { type: "learning-path", title: "Learn next", ids: ["board-formed-concrete", "contrast"] },
    ],
    lessonPractice: {
      title:
        "Your minimalist cafe render made entirely of gray stone and steel feels as cold as a laboratory. How can material juxtaposition warm it up cleanly?",
      options: [
        {
          id: "warm-walnut-linen",
          label:
            "Keep the stone and steel frame, and pair them with warm oiled walnut tabletops and tactile oatmeal linen seating for calm tactile contrast",
          feedback:
            "Correct. Warm organic timber and linen balance cool stone and steel while keeping the space cohesive.",
          correct: true,
        },
        {
          id: "all-stainless",
          label:
            "Convert the floor, ceiling, chairs, and cups to matching cold stainless steel for total uniformity",
          feedback: "All-steel makes the space feel even colder and flatter.",
          correct: false,
        },
        {
          id: "ten-materials",
          label:
            "Mix glossy red vinyl, leopard velvet, gold mirror, patterned tiles, neon acrylic, and wicker all at once",
          feedback:
            "Piling on clashing materials creates visual chaos rather than restrained contrast.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Minimalist architectural detail showcasing deliberate material juxtaposition where raw pale concrete, warm oiled walnut timber, crisp brushed stainless steel, and translucent frosted glass meet cleanly under soft museum daylight.",
    },
  },
  references: [
    {
      title: "Materiality in Architecture",
      title_en: "Materiality in Architecture",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Materiality_(architecture)",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/material-juxtaposition.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "material-juxtaposition", title: "材质对撞" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "抓牢三对经典触感反差",
          text: "冷暖反差（钢/石 vs 原木/织物）、粗细反差（粗石/陶土 vs 镜面/抛光）、虚实反差（实体墙 vs 玻璃）。",
        },
        {
          title: "控制在 2–4 种材质，色调保持收敛",
          text: "材质触感拉开反差，但色相保持低饱和克制，才能既丰富又绝不杂乱。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "小尺寸徽标或简单信息卡片不需要硬凑多种材质，克制单一肌理反而更干净易读。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["board-formed-concrete", "contrast"] },
  ],
  lessonPractice: {
    title:
      "你设计了一个全是灰白石材和不锈钢的极简咖啡馆空间图，整体显得冰冷像实验室。怎样用「材质对撞」快速注入温度？",
    options: [
      {
        id: "warm-walnut-linen",
        label:
          "保留冷峻石材与不锈钢骨架，引入温润的胡桃木桌面和米色亚麻织物软垫，拉出冷暖软硬的克制反差",
        feedback: "对。用温润天然木质与织物对撞冷硬石材金属，既保住了极简骨架又立刻有了人情温度。",
        correct: true,
      },
      {
        id: "all-stainless",
        label: "把地面、天花板、桌椅和咖啡杯也全部替换成同一种冷银色拉丝不锈钢保持彻底统一",
        feedback: "全金属只会让“实验室”般的冰冷感变本加厉，缺乏触觉层次。",
        correct: false,
      },
      {
        id: "ten-materials",
        label: "同时塞进亮红漆皮、豹纹绒布、金色镜面、花纹瓷砖、霓虹亚克力和竹编藤条十种不同材质",
        feedback: "缺乏克制地堆砌高饱和异材质会变成杂乱建材市场，不是高级材质对撞。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your minimalist cafe render made entirely of gray stone and steel feels as cold as a laboratory. How can material juxtaposition warm it up cleanly?",
      options: [
        {
          id: "warm-walnut-linen",
          label:
            "Keep the stone and steel frame, and pair them with warm oiled walnut tabletops and tactile oatmeal linen seating for calm tactile contrast",
          feedback:
            "Correct. Warm organic timber and linen balance cool stone and steel while keeping the space cohesive.",
          correct: true,
        },
        {
          id: "all-stainless",
          label:
            "Convert the floor, ceiling, chairs, and cups to matching cold stainless steel for total uniformity",
          feedback: "All-steel makes the space feel even colder and flatter.",
          correct: false,
        },
        {
          id: "ten-materials",
          label:
            "Mix glossy red vinyl, leopard velvet, gold mirror, patterned tiles, neon acrylic, and wicker all at once",
          feedback:
            "Piling on clashing materials creates visual chaos rather than restrained contrast.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "极简室内建筑细节摄影，展现克制的材质对撞：粗粝素净的浅灰混凝土墙、温润上油的胡桃木长凳、利落的冷调拉丝不锈钢收边与半透明磨砂玻璃干净利落地交接在一起，在柔和自然美术馆天光下彼此衬托。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Minimalist architectural detail showcasing deliberate material juxtaposition where raw pale concrete, warm oiled walnut timber, crisp brushed stainless steel, and translucent frosted glass meet cleanly under soft museum daylight.",
    },
  },
});
