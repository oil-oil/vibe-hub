import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "brushed-metal",
  name: "Anisotropic Brushed Metal",
  cn: "拉丝金属",
  cat: "材质与肌理",
  aliases: ["各向异性拉丝", "金属拉丝纹理", "同心圆拉丝"],
  prerequisites: ["anodized-aluminum", "contrast"],
  quote:
    "给旋钮顶面做同心圆拉丝金属工艺：光线打上去顺着细密丝纹拉出扇形高光，精密机械味一下子就出来了。",
  tagline:
    "金属表面刻有极细的平行或同心圆纹路，让高光沿着垂直于纹路的方向拉长散开，呈现精密工业质感。",
  desc: "你在高端音响旋钮、机械腕表表盘或专业器材面板上，经常能看到两束对称旋转的扇形高光——这就是拉丝金属的典型表现。因为表面有统一方向的细微丝纹，光线不再均匀向四周反射，而是被拉扯成有方向感的丝绸光带（专业上叫各向异性高光）。用 AI 画工业器材、按钮特写或金属质感图标时，加上“细密直纹拉丝”或“同心圆拉丝”，画面立刻多出几分精密手感。",
  distinctions: [
    {
      targetId: "anodized-aluminum",
      label: "阳极氧化铝",
      text: "{c:anodized-aluminum} 是无方向的细腻喷砂哑光面，反光均匀柔和；{c:brushed-metal} 有明确的直纹或同心圆丝纹，反光会拉成醒目的条带或扇形。",
    },
    {
      targetId: "chamfer-highlight",
      label: "倒角高光",
      text: "{c:chamfer-highlight} 聚焦在边缘切斜面上那一道极细的锐利亮边；{c:brushed-metal} 指整片金属平面上的方向性丝纹与光带。",
    },
  ],
  learning: {
    assumes: "想让旋钮、面板或硬件渲染图呈现精密拉丝工艺和标志性的扇形金属光带。",
    outcome: "分清直纹拉丝与同心圆拉丝的视觉差异，并用自然语言让 AI 稳定画出方向性金属光泽。",
  },
  en: {
    quote:
      "Finish the volume knob in concentric brushed steel so side light stretches into a crisp sweeping fan highlight.",
    tagline:
      "Fine directional hairline grooves machined into metal that stretch highlights into silky bands or sweeping fans.",
    desc: "Whether linear on a sleek housing or radial on an audio dial, brushed metal creates directional light bands that signal precision craftsmanship. Emphasize fine hairline texture so it reads as refined hardware rather than rough raw steel.",
    learning: {
      assumes:
        "Finish the volume knob in concentric brushed steel so side light stretches into a crisp sweeping fan highlight.",
      outcome: "Concentric and linear hairline grooves stretch light into directional silky bands.",
    },
    distinctions: [
      {
        label: "Anodized Aluminum",
        targetId: "anodized-aluminum",
        text: "Bead-blasted aluminum scatters light more evenly.",
      },
      {
        label: "Chamfer Highlight",
        targetId: "chamfer-highlight",
        text: "A chamfer catches light along an edge.",
      },
    ],
    demo: '<img src="/images/terms/brushed-metal.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "brushed-metal", title: "Anisotropic Brushed Metal" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Follow the grain",
            text: "Look for parallel lines on a case or concentric rings on a dial.",
          },
          {
            title: "Watch the reflection",
            text: "Fine grooves stretch a highlight across the grain.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Tiny icons lose this detail. Use a close-up instead.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["anodized-aluminum", "chamfer-highlight"],
      },
    ],
    lessonPractice: {
      title:
        "You want AI to render a precision metal dial with that iconic sweeping fan-shaped highlight on top. Which prompt gets it right?",
      options: [
        {
          id: "radial-brushed",
          label:
            "Apply ultra-fine concentric radial brushed steel texture on the dial top so soft side light stretches into a crisp fan-shaped sheen",
          feedback:
            "Correct. Concentric hairline brushing naturally creates the signature anisotropic fan highlight.",
          correct: true,
        },
        {
          id: "random-scratches",
          label:
            "Cover the metal surface with chaotic deep scratches, dents, and weathered rust patches for an aged industrial feel",
          feedback:
            "Random wear breaks the directional sheen instead of creating clean brushed highlights.",
          correct: false,
        },
        {
          id: "pure-white-matte",
          label:
            "Coat the entire knob in flat non-reflective white soft-touch rubber with zero directional highlights",
          feedback: "Matte rubber has no directional metallic reflections.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Finish the dial in finely brushed stainless steel with concentric radial hairline grooves catching a sweeping fan-shaped highlight, paired with a linear brushed metal plate under quiet studio side light.",
    },
  },
  references: [
    {
      title: "Brushed Metal Finish",
      title_en: "Brushed Metal Finish",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Brushed_metal",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/brushed-metal.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "brushed-metal", title: "拉丝金属" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "两种常见纹路：直纹与同心圆",
          text: "面板与机身常用平行直纹拉丝显利落；旋钮、镜头环和表盘常用同心圆拉丝，一转起来光影随之流动。",
        },
        {
          title: "丝纹越细越显贵",
          text: "粗犷深划痕会像工业铁皮或厨具；描述时强调“极细密丝纹”能保持现代精致感。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "小尺寸移动端界面图标里不要硬塞复杂拉丝纹理，缩小后会糊成噪点，更适合大图渲染或特写视觉。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["anodized-aluminum", "chamfer-highlight"],
    },
  ],
  lessonPractice: {
    title:
      "你让 AI 渲染一个精密金属旋钮特写，想做出顶面那种标志性的旋转扇形高光，哪句描述最容易一次出片？",
    options: [
      {
        id: "radial-brushed",
        label: "给旋钮顶面做极细密的同心圆拉丝不锈钢纹理，让柔和侧光拉出清晰的扇形金属光带",
        feedback: "对。同心圆拉丝纹理配合侧光，自然会形成经典的对称扇形高光。",
        correct: true,
      },
      {
        id: "random-scratches",
        label: "在金属表面布满杂乱无章的深划痕与做旧斑驳铁锈，让整体看起来饱经风霜",
        feedback: "无序划痕和铁锈是战损做旧风，不会产生规整的拉丝扇形高光。",
        correct: false,
      },
      {
        id: "pure-white-matte",
        label: "把旋钮做成完全不反光的纯白色软胶哑光表面，并取消所有侧向高光与阴影变化",
        feedback: "纯哑光软胶没有金属丝纹和定向高光，完全体现不出拉丝金属工艺。",
        correct: false,
      },
    ],
    en: {
      title:
        "You want AI to render a precision metal dial with that iconic sweeping fan-shaped highlight on top. Which prompt gets it right?",
      options: [
        {
          id: "radial-brushed",
          label:
            "Apply ultra-fine concentric radial brushed steel texture on the dial top so soft side light stretches into a crisp fan-shaped sheen",
          feedback:
            "Correct. Concentric hairline brushing naturally creates the signature anisotropic fan highlight.",
          correct: true,
        },
        {
          id: "random-scratches",
          label:
            "Cover the metal surface with chaotic deep scratches, dents, and weathered rust patches for an aged industrial feel",
          feedback:
            "Random wear breaks the directional sheen instead of creating clean brushed highlights.",
          correct: false,
        },
        {
          id: "pure-white-matte",
          label:
            "Coat the entire knob in flat non-reflective white soft-touch rubber with zero directional highlights",
          feedback: "Matte rubber has no directional metallic reflections.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "为这枚音响旋钮顶面和面板应用精密拉丝不锈钢材质：旋钮表面为细密同心圆拉丝并呈现出对称的扇形高光，面板为精细平行直纹拉丝，在安静深灰背景和柔和侧光下展现精密工艺触感。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Finish the dial in finely brushed stainless steel with concentric radial hairline grooves catching a sweeping fan-shaped highlight, paired with a linear brushed metal plate under quiet studio side light.",
    },
  },
});
