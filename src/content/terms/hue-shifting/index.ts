import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "hue-shifting",
  name: "Hue Shifting",
  cn: "色相偏移",
  cat: "色彩与构图",
  aliases: ["明暗偏色", "冷暗暖亮技法", "高级渐变调色"],
  prerequisites: ["contrast", "shadow"],
  quote:
    "调明暗渐变时别只是往纯色里加黑加白，而是做「色相偏移」：亮部微微往暖黄靠，暗部微微往冷紫或深蓝偏，色彩立马鲜活通透。",
  tagline:
    "明暗变化时不单调叠加纯黑或纯白，而是顺势让亮部偏暖、暗部偏冷的调色技法，让色彩告别脏灰发闷。",
  desc: "为什么新手做的插画阴影或 UI 按钮渐变常常显得脏脏的、像蒙了一层灰尘？因为直接往黄色或橙色里“加黑”会得到发脏的泥褐色。专业画师和设计系统做色阶时都会用“色相偏移”：变亮时把色相悄悄往暖黄偏一点，变暗时把色相往深蓝、深紫或红棕偏一点——比如阳光下的柠檬黄，阴影不是暗泥黄而是带点暖橘红，画面瞬间饱满通透。",
  distinctions: [
    {
      targetId: "muted-palette",
      label: "低饱和莫兰迪色",
      text: "{c:muted-palette} 是刻意混入柔和灰度来营造安静优雅的氛围；{c:hue-shifting} 讲的是同一颜色从亮到暗过渡时悄悄转动色相，避免加黑变脏。",
    },
    {
      targetId: "teal-and-orange",
      label: "青橙色调",
      text: "{c:teal-and-orange} 是整张电影画面冷青与暖橙的大跨度对比；{c:hue-shifting} 是单色梯度或局部光影里细腻自然的色相微移。",
    },
  ],
  learning: {
    assumes: "做插画阴影、3D 渲染或 UI 渐变色板时，暗部总显得发脏发灰不够通透。",
    outcome: "记住“亮部偏暖、暗部偏冷（或往深邻色移）”的色相偏移心法，让 AI 调色瞬间高级通透。",
  },
  en: {
    quote:
      "Use natural hue shifting instead of muddy black shadows—nudge highlights gently warmer and shadows slightly cooler for luminous color.",
    tagline:
      "Slightly rotating hue as color gets lighter or darker—rather than adding pure white or black—to keep gradients and shadows vibrant.",
    desc: "Adding pure black to warm colors creates dull, muddy shadows. Hue shifting solves this by rotating highlights slightly toward warmer tones and shadows toward cooler neighboring hues, giving illustrations and UI gradients instant vitality.",
    learning: {
      assumes:
        "Use natural hue shifting instead of muddy black shadows—nudge highlights gently warmer and shadows slightly cooler for luminous color.",
      outcome:
        "Slightly rotating hue as color gets lighter or darker—rather than adding pure white or black—to keep gradients and shadows vibrant.",
    },
    distinctions: [
      { label: "Muted Palette", targetId: "muted-palette", text: "Muting reduces intensity." },
      {
        label: "Teal & Orange",
        targetId: "teal-and-orange",
        text: "Teal and orange pairs two specific colors.",
      },
    ],
    demo: '<svg width="100%" height="162" viewBox="0 0 200 120" aria-hidden="true"><rect x="10" y="14" width="36" height="44" fill="#ffec56"/><rect x="46" y="14" width="36" height="44" fill="#ffd034"/><rect x="82" y="14" width="36" height="44" fill="#f08019"/><rect x="118" y="14" width="36" height="44" fill="#cf5321"/><rect x="154" y="14" width="36" height="44" fill="#a63432"/><rect x="10" y="62" width="36" height="44" fill="#89ea85"/><rect x="46" y="62" width="36" height="44" fill="#42d789"/><rect x="82" y="62" width="36" height="44" fill="#009b95"/><rect x="118" y="62" width="36" height="44" fill="#017590"/><rect x="154" y="62" width="36" height="44" fill="#164e77"/></svg>',
    modules: [
      { type: "concept-visual", visualKind: "hue-shifting", title: "Hue Shifting" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Follow the shadows",
            text: "Compare yellow turning brown with yellow moving toward amber.",
          },
          { title: "Try a hover state", text: "Shift green toward teal as a button darkens." },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "A grayscale table needs no hue change.",
      },
      { type: "learning-path", title: "Learn next", ids: ["muted-palette", "teal-and-orange"] },
    ],
    lessonPractice: {
      title:
        "Shading a bright yellow fruit by mixing in pure black turned its shadow into muddy brown-gray. How does hue shifting fix it?",
      options: [
        {
          id: "shift-yellow-to-amber",
          label:
            "Drop pure black and shift the shadow hue warmly toward rich orange-amber while nudging highlights toward crisp pale lemon",
          feedback:
            "Correct. Shifting hue along the color wheel keeps shadows rich and luminous instead of muddy.",
          correct: true,
        },
        {
          id: "add-more-black",
          label:
            "Mix even more pure black and flat gray into the yellow until the shadow turns heavy charcoal",
          feedback: "Adding more black only deepens the muddy dullness.",
          correct: false,
        },
        {
          id: "remove-all-shadows",
          label:
            "Delete every shadow and highlight so the fruit is filled with one completely flat yellow tone",
          feedback: "Removing shading flattens the object rather than improving its color depth.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Apply natural hue shifting across highlights and shadows: avoid muddy black shading by nudging highlights subtly warmer and shifting shadows cooler toward deep indigo or rich burgundy for luminous, clean color depth.",
    },
  },
  references: [
    {
      title: "Hue Shifting in Color Theory",
      title_en: "Hue Shifting in Color Theory",
      source: "Color Theory Guide",
      url: "https://en.wikipedia.org/wiki/Color_theory",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<svg width="100%" height="162" viewBox="0 0 200 120" aria-hidden="true"><rect x="10" y="14" width="36" height="44" fill="#ffec56"/><rect x="46" y="14" width="36" height="44" fill="#ffd034"/><rect x="82" y="14" width="36" height="44" fill="#f08019"/><rect x="118" y="14" width="36" height="44" fill="#cf5321"/><rect x="154" y="14" width="36" height="44" fill="#a63432"/><rect x="10" y="62" width="36" height="44" fill="#89ea85"/><rect x="46" y="62" width="36" height="44" fill="#42d789"/><rect x="82" y="62" width="36" height="44" fill="#009b95"/><rect x="118" y="62" width="36" height="44" fill="#017590"/><rect x="154" y="62" width="36" height="44" fill="#164e77"/></svg>',
  modules: [
    { type: "concept-visual", visualKind: "hue-shifting", title: "色相偏移" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "告别「加黑发脏」的万能心法",
          text: "黄色阴影偏暖橘、绿色阴影偏青蓝、红色阴影偏冷紫，色彩立刻像专业绘本和顶级设计系统一样通透。",
        },
        {
          title: "UI 渐变色和按钮悬停同样好用",
          text: "从天蓝渐变到靛紫、从暖橙渐变到玫红，比纯色硬加黑加白顺眼得多。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "严格无彩度的纯黑白灰素描或极简灰度表格不需要强行加入彩色偏移。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["muted-palette", "teal-and-orange"] },
  ],
  lessonPractice: {
    title:
      "你画了一颗阳光下的明黄色水果，给阴影直接混入纯黑后，暗部变成了脏兮兮的暗泥巴色。怎么用「色相偏移」把它救活？",
    options: [
      {
        id: "shift-yellow-to-amber",
        label:
          "去掉死黑，把暗部色相顺势往饱满的暖橘红或赭棕方向微移，同时让高光轻轻偏向通透的淡柠檬黄",
        feedback: "对。顺着色环偏移阴影与高光色相，黄色暗部既深沉又极其通透饱满。",
        correct: true,
      },
      {
        id: "add-more-black",
        label: "继续往黄色暗部里加入更多纯黑和纯灰，直到整个阴影区域彻底变成死沉的炭黑色块",
        feedback: "继续加黑只会让泥泞发脏的问题更严重，完全失去通透光感。",
        correct: false,
      },
      {
        id: "remove-all-shadows",
        label: "干脆删掉全部阴影和高光过渡，整颗水果只涂一种完全平直均匀的纯黄色",
        feedback: "删掉阴影会让立体感完全消失，并没有解决调色问题。",
        correct: false,
      },
    ],
    en: {
      title:
        "Shading a bright yellow fruit by mixing in pure black turned its shadow into muddy brown-gray. How does hue shifting fix it?",
      options: [
        {
          id: "shift-yellow-to-amber",
          label:
            "Drop pure black and shift the shadow hue warmly toward rich orange-amber while nudging highlights toward crisp pale lemon",
          feedback:
            "Correct. Shifting hue along the color wheel keeps shadows rich and luminous instead of muddy.",
          correct: true,
        },
        {
          id: "add-more-black",
          label:
            "Mix even more pure black and flat gray into the yellow until the shadow turns heavy charcoal",
          feedback: "Adding more black only deepens the muddy dullness.",
          correct: false,
        },
        {
          id: "remove-all-shadows",
          label:
            "Delete every shadow and highlight so the fruit is filled with one completely flat yellow tone",
          feedback: "Removing shading flattens the object rather than improving its color depth.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "为这组插画和卡片色阶运用自然的「色相偏移」光影：不要用死黑压暗阴影，而是让受光亮部轻轻偏向温暖明亮的奶油黄，背光暗部自然偏向深邃通透的冷紫蓝或红棕，让整组色彩鲜活干净。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Apply natural hue shifting across highlights and shadows: avoid muddy black shading by nudging highlights subtly warmer and shifting shadows cooler toward deep indigo or rich burgundy for luminous, clean color depth.",
    },
  },
});
