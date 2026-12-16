import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "pvd-coating",
  name: "PVD Coating",
  cn: "PVD 镀膜",
  cat: "材质与肌理",
  aliases: ["真空镀膜", "钛金镀层", "烟熏金属镀膜"],
  prerequisites: ["anodized-aluminum", "fresnel-effect"],
  quote:
    "给金属表圈和容器表面做深香槟铜和烟熏钛的 PVD 镀膜质感：色泽深沉通透，像一层融进金属里的丝绸微光。",
  tagline: "在真空环境下给金属覆上的超薄高密度镀层，呈现出深邃、均匀且带微妙色调光泽的高级金属感。",
  desc: "腕表里的深空黑、烟熏钛、香槟金，以及高端卫浴、咖啡器具上那种既像镜面又带深沉色调的金属，几乎都用 PVD 真空镀膜工艺。它比普通喷漆更薄更通透，高光里始终带着金属本体的冷冽锐度，绝不会像厚油漆那样闷住光泽。做高端硬件、腕表、香水瓶盖或轻奢产品概念图时，用“烟熏钛 PVD 镀膜”或“香槟铜 PVD 镀层”，质感远比干巴巴写“金色/黑色金属”细腻。",
  distinctions: [
    {
      targetId: "anodized-aluminum",
      label: "阳极氧化铝",
      text: "{c:anodized-aluminum} 偏向轻盈细腻的哑光喷砂铝合金；{c:pvd-coating} 则在不锈钢或钛金属上呈现出更深邃、带丝绸或镜面色泽的高密度镀层。",
    },
    {
      targetId: "liquid-metal",
      label: "液态金属",
      text: "{c:liquid-metal} 强调流动融合的液态水银造型；{c:pvd-coating} 是附着在规整实体金属表面的薄透有色镀层。",
    },
  ],
  learning: {
    assumes:
      "想让 AI 渲染出有色高级金属（烟熏黑、香槟铜、深钛灰），而不是廉价土豪金或发闷的彩色喷漆。",
    outcome: "学会用 PVD 镀膜和克制色调描述高级有色金属，兼顾深沉色彩与金属通透锐度。",
  },
  en: {
    quote:
      "Finish the steel vessels in champagne-bronze and smoked-titanium PVD coating—deep, silky metallic sheen without gaudy glare.",
    tagline:
      "An ultra-thin vacuum-deposited metallic finish prized for deep, refined tones like smoked titanium and champagne bronze.",
    desc: "Unlike thick paint that dulls metal edges, PVD coating preserves sharp metallic sheen while tinting steel or titanium in understated hues. Pair it with soft studio reflections so the color reads rich and calm.",
    learning: {
      assumes:
        "Finish the steel vessels in champagne-bronze and smoked-titanium PVD coating—deep, silky metallic sheen without gaudy glare.",
      outcome:
        "Champagne-bronze and smoked-titanium PVD finishes combine muted tone with crisp metallic depth.",
    },
    distinctions: [
      {
        label: "Anodized Aluminum",
        targetId: "anodized-aluminum",
        text: "Anodizing grows an oxide layer on the metal.",
      },
      {
        label: "Liquid Metal",
        targetId: "liquid-metal",
        text: "Liquid metal describes a flowing shape.",
      },
    ],
    demo: '<img src="/images/terms/pvd-coating.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "pvd-coating", title: "PVD Coating" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Keep the tint subtle",
            text: "Look for smoky graphite or warm champagne in the reflection.",
          },
          {
            title: "Check the grain",
            text: "A thin finish lets the underlying texture show through.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Choose untreated wood or clay for a rustic scene.",
      },
      { type: "learning-path", title: "Learn next", ids: ["anodized-aluminum", "liquid-metal"] },
    ],
    lessonPractice: {
      title:
        "Your smoked-titanium watch case render came out looking like dull flat gray plastic. How do you bring back authentic metallic depth?",
      options: [
        {
          id: "pvd-smoked-titanium",
          label:
            "Specify a smoked-titanium PVD vapor-deposited steel finish with deep, smooth metallic luster and crisp edge reflections",
          feedback:
            "Correct. Naming PVD coating on steel restores dense metallic sheen while keeping the tone restrained.",
          correct: true,
        },
        {
          id: "add-matte-paint",
          label:
            "Coat the watch case in thick flat matte house paint so the surface absorbs all light with chalky texture",
          feedback: "Thick matte paint kills metallic reflections completely.",
          correct: false,
        },
        {
          id: "rainbow-glitter",
          label:
            "Cover the case in bright rainbow glitter flakes illuminated by multicolored disco spotlights",
          feedback: "Glitter and disco lights destroy the understated luxury watch feel.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Editorial studio shot of minimalist steel vessels finished in warm champagne-bronze and smoked-titanium PVD coating, showing deep smooth metallic luster with subtle tonal sheen against dark charcoal.",
    },
  },
  references: [
    {
      title: "Physical Vapor Deposition",
      title_en: "Physical Vapor Deposition",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Physical_vapor_deposition",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/pvd-coating.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "pvd-coating", title: "PVD 镀膜" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "色调深沉克制，才像真镀膜",
          text: "香槟铜、烟熏钛、枪灰这类低饱和金属色最能体现 PVD 的精致感，避免刺眼的亮黄色土豪金。",
        },
        {
          title: "比喷漆更「透金属骨子」",
          text: "PVD 镀层极薄，边缘高光依旧锐利干净，不会像厚烤漆那样圆钝发闷。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "纯手工陶艺、自然原木或朴素无印风场景里加入炫目 PVD 镀膜会显得过于冷峻摩登。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["anodized-aluminum", "liquid-metal"] },
  ],
  lessonPractice: {
    title:
      "你想为一款高端手表渲染深空烟熏钛表壳，结果 AI 画成了灰扑扑、毫无金属通透感的哑光塑料。怎么调整描述？",
    options: [
      {
        id: "pvd-smoked-titanium",
        label: "明确指定烟熏钛灰色 PVD 真空镀膜不锈钢材质，保留深邃顺滑的金属光泽与边缘锐利反射",
        feedback: "对。PVD 镀膜结合金属基底与柔和棚拍光，能同时保留深色调与高密度金属光泽。",
        correct: true,
      },
      {
        id: "add-matte-paint",
        label: "给表壳喷上一层厚实的哑光灰色墙面乳胶漆，让整个表面完全吸光且充满粗糙颗粒",
        feedback: "厚乳胶漆会彻底抹杀金属光泽，只会让表壳更像石头或塑料。",
        correct: false,
      },
      {
        id: "rainbow-glitter",
        label: "把表壳涂满高饱和彩虹闪粉贴纸，并用彩色迪斯科球灯光从四面八方同时照射",
        feedback: "彩虹闪粉偏离了烟熏钛的深邃精工气质，显得浮夸杂乱。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your smoked-titanium watch case render came out looking like dull flat gray plastic. How do you bring back authentic metallic depth?",
      options: [
        {
          id: "pvd-smoked-titanium",
          label:
            "Specify a smoked-titanium PVD vapor-deposited steel finish with deep, smooth metallic luster and crisp edge reflections",
          feedback:
            "Correct. Naming PVD coating on steel restores dense metallic sheen while keeping the tone restrained.",
          correct: true,
        },
        {
          id: "add-matte-paint",
          label:
            "Coat the watch case in thick flat matte house paint so the surface absorbs all light with chalky texture",
          feedback: "Thick matte paint kills metallic reflections completely.",
          correct: false,
        },
        {
          id: "rainbow-glitter",
          label:
            "Cover the case in bright rainbow glitter flakes illuminated by multicolored disco spotlights",
          feedback: "Glitter and disco lights destroy the understated luxury watch feel.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "静物棚拍一枚极简金属雕塑环与圆柱容器，表面采用深香槟铜与烟熏钛灰色 PVD 真空镀膜工艺：光泽顺滑深邃、带极微妙的冷暖过渡，静置在深炭灰背景中，克制优雅，无廉价土豪金炫光。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Editorial studio shot of minimalist steel vessels finished in warm champagne-bronze and smoked-titanium PVD coating, showing deep smooth metallic luster with subtle tonal sheen against dark charcoal.",
    },
  },
});
