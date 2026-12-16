import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "chamfer-highlight",
  name: "Chamfer Highlight",
  cn: "倒角高光",
  cat: "材质与肌理",
  aliases: ["钻石切边高光", "CNC 倒角亮边", "高光切边"],
  prerequisites: ["anodized-aluminum", "rim-lighting"],
  quote:
    "在哑光黑铝机身边缘切一圈极细的 45 度钻石倒角，只让那条窄边闪出一道锋利的银色高光线，高级感瞬间立住。",
  tagline: "在哑光物体棱角处切出极窄的 45 度抛光斜面，让光线精准捕捉出一道细如发丝的锐利亮边。",
  desc: "如果一个深色哑光硬件或者深色卡片界面全都是平直死黑，很容易沉闷看不清边界；在棱边做一圈极细的“倒角高光”，就像给黑曜石镶了一道极窄银线——大面依然安静沉稳，边缘却锐利精工、一眼能看出体块转折。在工业产品渲染、3D 图标和暗黑 UI 卡片设计里，这一笔克制的亮边往往比加粗边框精致十倍。",
  distinctions: [
    {
      targetId: "rim-lighting",
      label: "轮廓光",
      text: "{c:rim-lighting} 靠从物体背后打灯来照亮整圈外轮廓；{c:chamfer-highlight} 是物体本身切出的 45 度抛光斜面反射出的一条极细精工亮线。",
    },
    {
      targetId: "anodized-aluminum",
      label: "阳极氧化铝",
      text: "{c:anodized-aluminum} 负责大面积的哑光低调底面；{c:chamfer-highlight} 常用来点缀它的棱角边缘，一哑一亮形成绝佳反差。",
    },
  ],
  learning: {
    assumes: "想让深色硬件渲染或暗色 UI 质感摆脱沉闷，学会用一条克制的精工亮边点亮轮廓。",
    outcome: "用“哑光机身 + 细窄抛光倒角亮边”的反差写法，精准提升工业特写与精工产品的质感。",
  },
  en: {
    quote:
      "Keep the housing matte black, with one razor-thin 45-degree diamond-cut chamfer catching a crisp silver line of light.",
    tagline:
      "A narrow 45-degree polished bevel along a matte edge that catches a sharp, hairline specular gleam.",
    desc: "Nothing elevates dark hardware renders faster than pairing a quiet matte surface with one razor-thin bright chamfer edge. Keep the bevel narrow so the highlight reads as precision craftsmanship rather than heavy chrome trim.",
    learning: {
      assumes:
        "Keep the housing matte black, with one razor-thin 45-degree diamond-cut chamfer catching a crisp silver line of light.",
      outcome:
        "One razor-thin gleaming bevel line brings precision depth to a quiet matte black block.",
    },
    distinctions: [
      {
        label: "Rim Lighting",
        targetId: "rim-lighting",
        text: "Rim light comes from behind the subject.",
      },
      {
        label: "Anodized Aluminum",
        targetId: "anodized-aluminum",
        text: "A satin finish describes the broad surface.",
      },
    ],
    demo: '<img src="/images/terms/chamfer-highlight.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "chamfer-highlight", title: "Chamfer Highlight" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Compare the faces",
            text: "A narrow polished bevel stands out against broad matte planes.",
          },
          {
            title: "Trace the outline",
            text: "Even in the dark, the glint reveals where the surface turns.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Rounded toys and fabrics suit softer edges.",
      },
      { type: "learning-path", title: "Learn next", ids: ["rim-lighting", "anodized-aluminum"] },
    ],
    lessonPractice: {
      title:
        "Your matte-black metal audio player blends too darkly into a dark studio backdrop. What adds refined precision without ruining its understated mood?",
      options: [
        {
          id: "thin-chamfer",
          label:
            "Keep the body matte black and add a razor-thin 45-degree polished chamfer edge that catches one crisp silver highlight line",
          feedback:
            "Correct. Contrasting a quiet matte surface with a hairline bright bevel delivers instant hardware precision.",
          correct: true,
        },
        {
          id: "glossy-whole",
          label:
            "Convert the entire body into full mirror chrome surrounded by colorful reflector panels",
          feedback: "All-over mirror chrome destroys the calm matte-black aesthetic.",
          correct: false,
        },
        {
          id: "bright-white-bg",
          label:
            "Switch to a glaring white lightbox background and draw a thick flat white cartoon outline around the shell",
          feedback: "A flat cartoon border breaks photorealism and the moody studio direction.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Close-up product shot of a matte black anodized aluminum block whose razor-thin 45-degree diamond-cut chamfer catches one continuous gleaming silver highlight line against the quiet matte body.",
    },
  },
  references: [
    {
      title: "Chamfer in Industrial Design",
      title_en: "Chamfer in Industrial Design",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Chamfer",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/chamfer-highlight.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "chamfer-highlight", title: "倒角高光" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "「大面哑光 + 细边抛光」最显克制",
          text: "倒角一定要窄而锐利；斜面切得太宽就会显得笨重，失去钻石切边的精致感。",
        },
        {
          title: "暗色场景下的天然视觉边界",
          text: "在黑底拍黑产品或做暗黑模式卡片时，一道极细的倒角高光比灰蒙蒙的粗描边高级得多。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "主打圆润亲和、儿童玩具或柔软织物风格的产品不适合锋利金属倒角，大圆角柔光过渡更贴合。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["rim-lighting", "anodized-aluminum"] },
  ],
  lessonPractice: {
    title:
      "你在暗色背景下渲染一台哑光黑金属随身播放器，主体几乎融进黑背景里显得沉闷无细节。哪种加光方式最显精工克制？",
    options: [
      {
        id: "thin-chamfer",
        label:
          "保持主体哑光黑不变，只在机身边缘切出极窄的 45 度抛光倒角，借一道纤细银色亮边勾勒轮廓",
        feedback: "对。大面哑光与极细倒角亮边的反差既保住了沉稳感，又让轮廓精工锐利。",
        correct: true,
      },
      {
        id: "glossy-whole",
        label: "把整台机身改成全面镜面抛光镀铬，并在四周摆满彩色反光板照亮整个机身表面",
        feedback: "全面高反光会彻底失去哑光黑的沉稳克制感，画面容易显油腻杂乱。",
        correct: false,
      },
      {
        id: "bright-white-bg",
        label: "放弃深色氛围，把背景换成刺眼的纯白发光灯箱并给机身外圈加上粗白色卡通描边",
        feedback: "粗描边和白灯箱改变了产品摄影氛围，也不属于真实硬件工艺质感。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your matte-black metal audio player blends too darkly into a dark studio backdrop. What adds refined precision without ruining its understated mood?",
      options: [
        {
          id: "thin-chamfer",
          label:
            "Keep the body matte black and add a razor-thin 45-degree polished chamfer edge that catches one crisp silver highlight line",
          feedback:
            "Correct. Contrasting a quiet matte surface with a hairline bright bevel delivers instant hardware precision.",
          correct: true,
        },
        {
          id: "glossy-whole",
          label:
            "Convert the entire body into full mirror chrome surrounded by colorful reflector panels",
          feedback: "All-over mirror chrome destroys the calm matte-black aesthetic.",
          correct: false,
        },
        {
          id: "bright-white-bg",
          label:
            "Switch to a glaring white lightbox background and draw a thick flat white cartoon outline around the shell",
          feedback: "A flat cartoon border breaks photorealism and the moody studio direction.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "特写拍摄一块哑光深黑阳极氧化铝块体的棱角：主体大面保持安静吸光的细腻磨砂黑，仅在 45 度钻石切边倒角上反射出一道连续、极细、锋利的银白色高光线，展现极致精工质感。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Close-up product shot of a matte black anodized aluminum block whose razor-thin 45-degree diamond-cut chamfer catches one continuous gleaming silver highlight line against the quiet matte body.",
    },
  },
});
