import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "ceramic-glaze",
  name: "Ceramic Glaze",
  cn: "陶瓷釉面",
  cat: "材质与肌理",
  aliases: ["窑变釉面", "温润瓷釉", "开片釉"],
  prerequisites: ["hard-soft-light", "fresnel-effect"],
  quote:
    "给器物表面刷一层厚润的青白陶瓷釉面：边沿自然微聚、带一点点极细的窑变开片和温润水光，像手作孤品。",
  tagline: "覆在陶土上的半透明玻璃质釉层，自带温润柔和的光泽、自然的釉色深浅积聚与手作呼吸感。",
  desc: "和冷冰冰的工业漆面或亮面塑料不同，陶瓷釉面是一种烧制而成的半透明玻璃层：光不仅在表面滑过，还会轻微透进釉里再泛出来，再加上器皿凹处釉色变深、边沿微微露出温润胎土的细节，让画面自带手作温度。给茶饮品牌、生活美学官网或静物插画定调时，用“温润陶瓷釉面”比笼统写“瓷器”更容易出高级手作氛围。",
  distinctions: [
    {
      targetId: "anodized-aluminum",
      label: "阳极氧化铝",
      text: "{c:anodized-aluminum} 是精确冰冷的工业喷砂金属；{c:ceramic-glaze} 是带有机厚薄变化与温润微光的自然手作质感。",
    },
    {
      targetId: "fluted-glass",
      label: "长虹玻璃",
      text: "{c:fluted-glass} 透过竖向条纹折射背后景物；{c:ceramic-glaze} 则是包裹在不透明陶土表面的一层半透温润釉层。",
    },
  ],
  learning: {
    assumes: "想让静物、器物或生活美学配图拥有真实手作陶瓷的温润釉感，而不是死白的 3D 塑料碗。",
    outcome: "学会用“半透积釉、柔和窗光、细微开片或手工胎土”精准唤出温润陶瓷质感。",
  },
  en: {
    quote:
      "Coat the stoneware bowl in thick translucent celadon ceramic glaze with natural pooling and soft window sheen.",
    tagline:
      "A kiln-fired translucent glass layer over clay prized for soft luminous sheen and organic pooling.",
    desc: "Unlike sterile plastic gloss, ceramic glaze gets its warmth from slight variations in thickness, delicate crackle, and how light penetrates slightly before reflecting back. Pair it with soft side window light to highlight its handmade character.",
    learning: {
      assumes:
        "Coat the stoneware bowl in thick translucent celadon ceramic glaze with natural pooling and soft window sheen.",
      outcome:
        "Thick translucent glaze with natural pooling and fine crackle glows warmly under soft window light.",
    },
    distinctions: [
      {
        label: "Anodized Aluminum",
        targetId: "anodized-aluminum",
        text: "Anodized aluminum has a metallic base.",
      },
      {
        label: "Fluted Glass",
        targetId: "fluted-glass",
        text: "Fluted glass distorts the view through ridges.",
      },
    ],
    demo: '<img src="/images/terms/ceramic-glaze.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "ceramic-glaze", title: "Ceramic Glaze" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Look in the grooves",
            text: "Glaze pools in small hollows and changes color with depth.",
          },
          { title: "Use soft light", text: "A broad reflection reveals the curve of the vessel." },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Try matte metal for a more precise industrial look.",
      },
      { type: "learning-path", title: "Learn next", ids: ["anodized-aluminum", "fluted-glass"] },
    ],
    lessonPractice: {
      title:
        "Your handmade ceramic cup render looks like a sterile mass-produced plastic mug. Which prompt detail brings back tactile authenticity?",
      options: [
        {
          id: "glaze-pooling",
          label:
            "Describe thick translucent glaze with subtle pooling, faint kiln crackle, bare stoneware rim hints, and soft natural window light",
          feedback:
            "Correct. Organic glaze depth, subtle craft imperfections, and soft window light immediately read as authentic ceramic.",
          correct: true,
        },
        {
          id: "neon-chrome",
          label:
            "Switch the cup to flawless electroplated mirror chrome lit by harsh multicolored overhead laser beams",
          feedback: "Mirror chrome and lasers create a sci-fi metal look, not handmade ceramic.",
          correct: false,
        },
        {
          id: "flat-vector",
          label:
            "Remove all shading and surface texture in favor of flat solid vector colors with a thick black outline",
          feedback: "Flat vector fills eliminate the tactile glaze finish entirely.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Close-up still life of a handmade stoneware tea bowl with thick translucent celadon and cream ceramic glaze, natural pooling and delicate kiln crackle catching soft directional window light on warm linen.",
    },
  },
  references: [
    {
      title: "Ceramic Glaze",
      title_en: "Ceramic Glaze",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Ceramic_glaze",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/ceramic-glaze.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "ceramic-glaze", title: "陶瓷釉面" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "「微妙不完美」是手作感的灵魂",
          text: "釉面厚薄不均、边缘微微发深、极细开片或点点铁斑，正是它区别于流水线塑料感的关键。",
        },
        {
          title: "自然柔光最衬瓷釉",
          text: "用柔和侧窗光最容易在曲面留下温润拉长的窗形高光，强闪光灯会把瓷釉打得像油腻白瓷砖。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "如果追求极致精密的科技数码氛围，有机窑变釉面会显得过于田园复古，金属与磨砂玻璃会更贴切。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["anodized-aluminum", "fluted-glass"] },
  ],
  lessonPractice: {
    title:
      "你让 AI 画一只日系手作陶瓷杯，结果画得像表面死白、反光生硬的工厂塑料杯。加上哪组细节最能救回来？",
    options: [
      {
        id: "glaze-pooling",
        label: "强调厚润半透明的青白釉面、杯口自然釉色积聚与轻微露胎细节，并配以柔和自然侧窗光",
        feedback: "对。半透明釉层厚薄变化、手工胎土细节与柔光组合，能立刻还原温润手作质感。",
        correct: true,
      },
      {
        id: "neon-chrome",
        label: "把杯身改成完美无瑕的电镀银色镜面材质，并用刺眼的彩色激光束从正上方直射",
        feedback: "电镀镜面和激光直射会把它彻底变成赛博金属杯，毫无手作陶艺气息。",
        correct: false,
      },
      {
        id: "flat-vector",
        label: "去掉所有光影层次和表面微纹理，用纯平单色矢量色块加上粗黑色外轮廓线来绘制",
        feedback: "纯平矢量色块会抹掉全部釉面材质信息，无法表现真实瓷釉。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your handmade ceramic cup render looks like a sterile mass-produced plastic mug. Which prompt detail brings back tactile authenticity?",
      options: [
        {
          id: "glaze-pooling",
          label:
            "Describe thick translucent glaze with subtle pooling, faint kiln crackle, bare stoneware rim hints, and soft natural window light",
          feedback:
            "Correct. Organic glaze depth, subtle craft imperfections, and soft window light immediately read as authentic ceramic.",
          correct: true,
        },
        {
          id: "neon-chrome",
          label:
            "Switch the cup to flawless electroplated mirror chrome lit by harsh multicolored overhead laser beams",
          feedback: "Mirror chrome and lasers create a sci-fi metal look, not handmade ceramic.",
          correct: false,
        },
        {
          id: "flat-vector",
          label:
            "Remove all shading and surface texture in favor of flat solid vector colors with a thick black outline",
          feedback: "Flat vector fills eliminate the tactile glaze finish entirely.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "近景静物拍摄一只手工陶艺茶碗，表面施以厚润半透明的青白陶瓷釉面：釉层在转折处自然积聚出微妙深浅，隐约可见极细的窑变开片纹理，柔和自然窗光在釉面泛出温润水光，摆放在素色亚麻布上。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Close-up still life of a handmade stoneware tea bowl with thick translucent celadon and cream ceramic glaze, natural pooling and delicate kiln crackle catching soft directional window light on warm linen.",
    },
  },
});
