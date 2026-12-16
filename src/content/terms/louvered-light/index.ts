import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "louvered-light",
  name: "Louvered Light",
  cn: "百叶光影",
  cat: "材质与肌理",
  aliases: ["格栅光影", "条纹投影", "百叶窗阴影"],
  prerequisites: ["hard-soft-light", "shadow"],
  quote:
    "让下午暖阳穿过竖向木格栅，在素色墙面和石材地面投下一排排整齐利落的平行光影条纹，时间流动感立刻拉满。",
  tagline: "光线穿过整齐排列的百叶或格栅后，在墙面、地面或主体上投出富有韵律感的平行明暗光带。",
  desc: "素净的墙面或桌面如果只是均匀铺满光，画面往往显得平淡无故事；只要引入一扇百叶窗或建筑木格栅，光线立刻被切割成一排排有节奏的几何亮条与暗带。这种手法在建筑摄影、电影 noir 悬疑片、护肤品静物拍和极简官网头图里屡试不爽，既不增加任何多余物件，又能瞬间赋予画面空间深度和午后松弛感。",
  distinctions: [
    {
      targetId: "fluted-glass",
      label: "长虹玻璃",
      text: "{c:fluted-glass} 是视线穿过竖纹玻璃产生的柔和条纹折射；{c:louvered-light} 是实体百叶格栅挡光后直接投射在物体表面的明暗条纹投影。",
    },
    {
      targetId: "volumetric-lighting",
      label: "体积光",
      text: "{c:volumetric-lighting} 呈现悬浮在空气里的可见光束；{c:louvered-light} 重点落在墙面和地面上清晰规整的平行条纹投影。",
    },
  ],
  learning: {
    assumes: "觉得纯色背景太单调，想不用堆叠道具就能给画面加上高级节奏感与午后氛围。",
    outcome: "用“格栅/百叶投影 + 素净受光面”的组合，干净地丰富纯色静物或室内构图层次。",
  },
  en: {
    quote:
      "Let warm afternoon sun pass through tall timber louvers, casting crisp parallel bands of light and shadow across the pale plaster wall.",
    tagline:
      "Rhythmic parallel bands of light and shadow cast through slats or architectural louvers onto calm surfaces.",
    desc: "Louvered light is one of the cleanest ways to bring life and a sense of time to minimalist walls or product tables without adding physical clutter. Keep the receiving surface plain so the geometric shadow pattern reads crisply.",
    learning: {
      assumes:
        "Let warm afternoon sun pass through tall timber louvers, casting crisp parallel bands of light and shadow across the pale plaster wall.",
      outcome:
        "Sunlight through timber louvers paints crisp rhythmic bands across quiet plaster and stone.",
    },
    distinctions: [
      {
        label: "Fluted Glass",
        targetId: "fluted-glass",
        text: "Fluted glass refracts the scene behind it.",
      },
      {
        label: "Volumetric Lighting",
        targetId: "volumetric-lighting",
        text: "Volumetric light reveals beams in the air.",
      },
    ],
    demo: '<img src="/images/terms/louvered-light.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "louvered-light", title: "Louvered Light" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          { title: "Start with a bare wall", text: "Repeated bands give a plain surface rhythm." },
          {
            title: "Keep the surface quiet",
            text: "A busy pattern makes the edges of the shadows hard to see.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Avoid stripes across eyes and lettering.",
      },
      { type: "learning-path", title: "Learn next", ids: ["fluted-glass", "volumetric-lighting"] },
    ],
    lessonPractice: {
      title:
        "Your perfume still life on a plain white table feels too sterile, yet you want to keep it minimal with zero extra props. What works best?",
      options: [
        {
          id: "add-louver-shadows",
          label:
            "Introduce angled afternoon louvered light casting crisp, rhythmic parallel light and shadow bands across the pale wall and table",
          feedback: "Correct. Louvered shadows add rhythm, warmth, and depth using light alone.",
          correct: true,
        },
        {
          id: "pile-props",
          label:
            "Fill every empty inch around the bottle with colorful ribbons, magazines, coffee cups, and string lights",
          feedback: "Piling on props destroys minimalism and clutters the product.",
          correct: false,
        },
        {
          id: "busy-wallpaper",
          label: "Replace the plain wall with dense high-contrast multicolored polka-dot wallpaper",
          feedback: "Busy patterned wallpaper fights the subject instead of framing it calmly.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Minimalist architectural interior where warm afternoon sunlight passes through tall timber louvers, casting crisp rhythmic parallel bands of golden light and clean shadow across a pale plaster wall and stone floor.",
    },
  },
  references: [
    {
      title: "Louver in Architecture",
      title_en: "Louver in Architecture",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Louver",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/louvered-light.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "louvered-light", title: "百叶光影" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "空荡墙面的零成本救星",
          text: "给极简商品图或纯色留白加上斜斜一道百叶投影，不用添任何装饰物，画面立刻生动起来。",
        },
        {
          title: "受光面越素，光影节奏越清晰",
          text: "如果墙面本身花纹复杂，百叶投影就会糊在一起显得脏；纯色石膏墙、木桌或石台是最佳画布。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "人物面部特写或需要完整清晰展示产品 Logo 的区域，不要让硬黑百叶条纹正好横切过眼睛或文字。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["fluted-glass", "volumetric-lighting"] },
  ],
  lessonPractice: {
    title:
      "你拍了一张放在纯白桌面上的香水静物图，背景显得过于空洞呆板，想保持极简又不添多余道具。哪种办法最优雅？",
    options: [
      {
        id: "add-louver-shadows",
        label: "引入午后斜照的百叶窗光影，让柔和整齐的平行明暗光带斜斜掠过素白墙面与桌面",
        feedback: "对。百叶光影只用光和影就能给素净背景注入节奏感与真实时空氛围。",
        correct: true,
      },
      {
        id: "pile-props",
        label: "在香水瓶四周塞满彩色丝带、杂志、枯花、咖啡杯和装饰闪灯把所有空白处填满",
        feedback: "堆满杂物会破坏极简气质，反而分散主体注意力。",
        correct: false,
      },
      {
        id: "busy-wallpaper",
        label: "把纯白墙面换成高对比度的密密麻麻彩色波点花纹壁纸来消除画面空旷感",
        feedback: "高对比花纹壁纸会和主体抢视线，不再克制极简。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your perfume still life on a plain white table feels too sterile, yet you want to keep it minimal with zero extra props. What works best?",
      options: [
        {
          id: "add-louver-shadows",
          label:
            "Introduce angled afternoon louvered light casting crisp, rhythmic parallel light and shadow bands across the pale wall and table",
          feedback: "Correct. Louvered shadows add rhythm, warmth, and depth using light alone.",
          correct: true,
        },
        {
          id: "pile-props",
          label:
            "Fill every empty inch around the bottle with colorful ribbons, magazines, coffee cups, and string lights",
          feedback: "Piling on props destroys minimalism and clutters the product.",
          correct: false,
        },
        {
          id: "busy-wallpaper",
          label: "Replace the plain wall with dense high-contrast multicolored polka-dot wallpaper",
          feedback: "Busy patterned wallpaper fights the subject instead of framing it calmly.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "极简建筑室内摄影：午后温暖阳光穿过高大竖向木格栅，在素色灰泥墙面与浅色洞石地板上投射出清晰、富有节奏感的平行明暗光影条纹，宁静克制，充满时间流动感。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Minimalist architectural interior where warm afternoon sunlight passes through tall timber louvers, casting crisp rhythmic parallel bands of golden light and clean shadow across a pale plaster wall and stone floor.",
    },
  },
});
