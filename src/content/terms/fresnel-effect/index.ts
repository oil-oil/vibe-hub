import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "fresnel-effect",
  name: "Fresnel Effect",
  cn: "菲涅尔反射",
  cat: "布光与镜头",
  aliases: ["菲涅尔效应", "掠射高光", "边缘镜面反射"],
  prerequisites: ["rim-lighting", "specular-border"],
  quote:
    "玻璃球或深色曲面物体正对着看是通透深沉的，越转到边缘弧度处反光越亮，这样材质才像真玻璃不像廉价塑料。",
  tagline: "视线越斜着掠过光滑曲面边缘、表面反射就越强的真实光学现象——正看通透，侧边缘发亮。",
  desc: "站在湖边低头看脚下水面，能直接看清湖底石子；抬头望向远处湖面，水面却像镜子一样反射天空——这就是菲涅尔反射。把这条物理规律放进 3D 球体、汽车烤漆、玻璃图标或黑色曲面硬件里：正对镜头的部分保持深邃通透，贴近边缘弧线的地方自然亮起柔和反光，一眼就能告别“均匀假反光”的塑料 CG 味。",
  distinctions: [
    {
      targetId: "rim-lighting",
      label: "轮廓逆光",
      text: "{c:rim-lighting} 是摄影师在物体背后专门架一盏灯去照亮轮廓；{c:fresnel-effect} 是光滑透明或漆面材质本身的物理特性，哪怕在柔和均匀的环境光里，边缘反射也天然比正面强。",
    },
  ],
  learning: {
    assumes: "觉得自己生成的玻璃球、曲面屏幕或暗色光滑材质显得像死板塑料，不够有真实光学层次。",
    outcome: "理解“正视通透、掠射强反射”的物理表现，用来检验和描述玻璃、漆面与液态曲面质感。",
  },
  en: {
    quote:
      "Make the dark glass dome look deep and clear straight-on, with reflections growing brighter and crisper as the curve turns toward the edges.",
    tagline:
      "The real-world optical behavior where glossy surfaces reflect much more light at shallow grazing edges than when viewed straight on.",
    desc: "Just as a lake looks clear straight down at your feet yet reflects the sky near the horizon, curved glass, lacquer, and dark screens gain unmistakable physical depth when reflections intensify smoothly toward their silhouette edges.",
    demo: '<img src="/images/terms/fresnel-effect.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Fresnel Effect",
        visualKind: "fresnel-effect",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Check the edges",
            text: "Look straight through the center and watch reflections strengthen toward the edge.",
          },
          {
            title: "Choose a smooth surface",
            text: "Polished glass makes the shift easier to see.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Sharp reflective edges make paper, linen and plaster look wrapped in plastic.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["rim-lighting"],
      },
    ],
    lessonPractice: {
      title:
        "A dark glass sphere reflects light evenly across both its center and its outer rim, making it look like dull plastic. Which optical trait is missing?",
      options: [
        {
          id: "add-fresnel",
          label:
            "The Fresnel effect—the center facing the viewer should stay deep and translucent while reflections brighten sharply along the curved grazing edges",
          feedback:
            "Correct. Angle-dependent reflection is what makes curved glass and lacquer look physically real.",
          correct: true,
        },
        {
          id: "make-flat-color",
          label: "Fill the entire sphere with one flat gray color",
          feedback: "Flat shading removes all dimensional realism.",
          correct: false,
        },
        {
          id: "add-pixel-noise",
          label: "Cover the sphere in heavy color noise",
          feedback: "Noise does not fix unrealistic reflection physics.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Render this dark smoked-glass sphere with realistic Fresnel reflection: deep and translucent straight-on at the center, transitioning smoothly into crisp bright specular reflections along the curved grazing edges.",
    },
    learning: {
      assumes:
        "Make the dark glass dome look deep and clear straight-on, with reflections growing brighter and crisper as the curve turns toward the edges.",
      outcome:
        "The smoked-glass sphere stays dark straight-on while bright specular reflections gather cleanly along its curved edges.",
    },
    distinctions: [
      {
        targetId: "rim-lighting",
        label: "Rim Lighting",
        text: "A rim light needs a source behind the object. Fresnel reflections change with viewing angle.",
      },
    ],
  },
  references: [
    {
      title: "Fresnel Equations & Reflections",
      title_en: "Fresnel Equations & Reflections",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Fresnel_equations",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/fresnel-effect.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "菲涅尔反射",
      visualKind: "fresnel-effect",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "正看深，边看亮，真实感立刻出来",
          text: "无论是玻璃、水面、陶瓷釉还是汽车烤漆，加上边缘掠射增强，曲面弧度不用画线条也能瞬间立起来。",
        },
        {
          title: "材质粗糙度越低越明显",
          text: "镜面玻璃和光面烤漆的菲涅尔边缘高光最利落；哑光磨砂面会把边缘光散成柔和雾晕。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "粗麻布、素纸、哑光石膏这类高度漫反射材质几乎没有锐利菲涅尔亮边，套错材质反而会显得像裹了一层保鲜膜。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["rim-lighting"],
    },
  ],
  lessonPractice: {
    title:
      "做一颗深色透明玻璃球的视觉图时，整个球面从正中心到边缘反光强度完全一样，看起来像灰扑扑的哑光塑胶。缺少哪项物理特征？",
    options: [
      {
        id: "add-fresnel",
        label: "加强边缘的菲涅尔反射，中心保持通透",
        feedback: "对。中心通透、边缘反光渐强是玻璃与烤漆曲面真实感的核心。",
        correct: true,
      },
      {
        id: "make-flat-color",
        label: "把整颗球涂成完全均匀的纯灰色",
        feedback: "均匀单色会彻底抹掉曲面的光学体积感。",
        correct: false,
      },
      {
        id: "add-pixel-noise",
        label: "铺满彩色马赛克噪点",
        feedback: "噪点改变不了缺失真实角度反射的硬伤。",
        correct: false,
      },
    ],
    en: {
      title:
        "A dark glass sphere reflects light evenly across both its center and its outer rim, making it look like dull plastic. Which optical trait is missing?",
      options: [
        {
          id: "add-fresnel",
          label:
            "The Fresnel effect—the center facing the viewer should stay deep and translucent while reflections brighten sharply along the curved grazing edges",
          feedback:
            "Correct. Angle-dependent reflection is what makes curved glass and lacquer look physically real.",
          correct: true,
        },
        {
          id: "make-flat-color",
          label: "Fill the entire sphere with one flat gray color",
          feedback: "Flat shading removes all dimensional realism.",
          correct: false,
        },
        {
          id: "add-pixel-noise",
          label: "Cover the sphere in heavy color noise",
          feedback: "Noise does not fix unrealistic reflection physics.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "为这枚深色烟熏玻璃球体表现真实的菲涅尔反射：正对镜头的中心深沉通透，越靠近球体圆弧外边缘镜面反射越明亮锐利，在暗棚柔光里自然勾勒出物理体积感，避免均匀发灰的假塑料反光。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Render this dark smoked-glass sphere with realistic Fresnel reflection: deep and translucent straight-on at the center, transitioning smoothly into crisp bright specular reflections along the curved grazing edges.",
    },
  },
});
