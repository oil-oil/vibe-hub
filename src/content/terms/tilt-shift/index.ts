import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "tilt-shift",
  name: "Tilt-Shift",
  cn: "移轴微缩",
  cat: "布光与镜头",
  aliases: ["移轴摄影", "小人国效果", "Miniature Faking", "选择性合焦"],
  prerequisites: ["bokeh"],
  quote:
    "从高空俯拍这座真实城市港口，用移轴镜头只让画面正中间一条窄带清晰、上下两头虚化，把实景拍成精致的微缩模型。",
  tagline:
    "通过倾斜镜头焦平面，只保留一条极窄清晰带、将上下方快速虚化，从而把真实大场景拍出玩具微缩模型感的光学手法。",
  desc: "我们在俯拍真实微缩沙盘时，只有视线正中一小条是清楚的、近处和远处都极快变模糊。移轴摄影从高处俯拍真实街道、海港或建筑群，刻意把上下两头虚化、再略微提亮色彩，大脑立刻就会把真实世界错认成精细的手工模型“小人国”。移轴镜头另一个专业本职是平移校正高楼向上倾斜的透视畸变，让建筑竖线笔直端正。",
  distinctions: [
    {
      targetId: "bokeh",
      label: "普通浅景深",
      text: "普通 {c:bokeh} 按物体真实远近虚化，通常在平视近景突出单个人物；{c:tilt-shift} 配合高角度俯拍并倾斜焦平面，故意制造整座城市缩小成玩具模型的奇妙错觉。",
    },
  ],
  learning: {
    assumes: "见过把真实城市街道拍得像乐高沙盘一样的“小人国”照片，想知道这是什么镜头语言。",
    outcome: "知道「高空俯拍 + 中段窄条合焦 + 上下渐进虚化」才能出真实微缩模型感。",
  },
  en: {
    quote:
      "Shoot the sunlit harbor from high above with a tilt-shift focus slice so the real town looks like a handcrafted miniature model.",
    tagline:
      "Tilting the lens focal plane from a high viewpoint so only a narrow strip stays sharp while top and bottom blur, making real scenes look like toy miniatures.",
    desc: "Because our eyes see extreme shallow focus only when looking closely at tiny objects, pairing a high elevated angle with a narrow horizontal focus band tricks the brain into reading full-scale harbors and streets as tabletop dioramas.",
    demo: '<img src="/images/terms/tilt-shift.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Tilt-Shift",
        visualKind: "tilt-shift",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Look down from above",
            text: "A high viewpoint makes a city resemble a tabletop model.",
          },
          {
            title: "Include a scale cue",
            text: "Tiny cars, people and boats sell the illusion.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "On a straight-on portrait, the blur can obscure the forehead and chin.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["bokeh"],
      },
    ],
    lessonPractice: {
      title:
        "You want a city block to look like a handcrafted miniature diorama via tilt-shift. Which setup sells the illusion?",
      options: [
        {
          id: "high-angle-thin-band",
          label:
            "Shoot from an elevated high angle looking down, keeping only a narrow central band sharp while top and bottom fall smoothly out of focus",
          feedback:
            "Correct. An elevated viewpoint mimics looking down at a tabletop model, completing the illusion.",
          correct: true,
        },
        {
          id: "ground-level-up",
          label: "Shoot from ground level looking up with deep front-to-back sharpness",
          feedback: "Low-angle deep focus makes buildings look monumental rather than miniature.",
          correct: false,
        },
        {
          id: "blur-center",
          label: "Blur the middle of the frame and keep only the four outer corners sharp",
          feedback:
            "The sharp focus plane should sit cleanly across the subject zone, never solely in the corners.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Photograph a sunny harbor town from a high elevated vantage point with true tilt-shift selective focus: keep only a crisp narrow horizontal band across the center razor sharp while both the foreground and far background blur smoothly into a toy diorama illusion.",
    },
    learning: {
      assumes:
        "Shoot the sunlit harbor from high above with a tilt-shift focus slice so the real town looks like a handcrafted miniature model.",
      outcome:
        "An elevated angle plus a narrow central focus band transforms a real harbor into a crisp miniature diorama.",
    },
    distinctions: [
      {
        targetId: "bokeh",
        label: "Shallow DoF & Bokeh",
        text: "Bokeh concerns out-of-focus detail. A tilted focus plane can isolate a narrow strip of a scene.",
      },
    ],
  },
  references: [
    {
      title: "Tilt-Shift Photography & Miniature Faking",
      title_en: "Tilt-Shift Photography & Miniature Faking",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Miniature_faking",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/tilt-shift.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "移轴微缩",
      visualKind: "tilt-shift",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "一定要「高角度俯拍」",
          text: "平视街头硬加一点上下模糊只像镜头坏了；从高楼或航拍俯视往下看，才符合人低头看桌面上玩具沙盘的真实心理错觉。",
        },
        {
          title: "画面里要有小车、行人或船只做尺度参照",
          text: "整齐的小汽车、彩色屋顶和行走的小人，在窄清晰带里最像精致微缩手办。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "平视人像和普通商品正拍不要套用移轴微缩，不仅没有小人国感，还会把人物额头和下巴莫名其妙虚糊。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["bokeh"],
    },
  ],
  lessonPractice: {
    title: "想用移轴效果把一片街区拍出精致微缩模型感，哪一组机位和焦点组合最有效？",
    options: [
      {
        id: "high-angle-thin-band",
        label: "从高处斜向下俯拍，只保留画面中间一条窄带清晰、上下前后自然虚化",
        feedback: "对。高角度俯视叠加极窄清晰焦平面，最能触发“俯看桌上微缩模型”的视觉错觉。",
        correct: true,
      },
      {
        id: "ground-level-up",
        label: "蹲在地面仰拍高楼大厦，全画面从近到远都同样清晰",
        feedback: "仰拍加全景深会让建筑显得高大压迫，和微缩小人国正好相反。",
        correct: false,
      },
      {
        id: "blur-center",
        label: "把画面正中间全部打码模糊，只留四个角落清晰",
        feedback: "移轴合焦带应落在主体视线区，中间全糊只会让观众找不到焦点。",
        correct: false,
      },
    ],
    en: {
      title:
        "You want a city block to look like a handcrafted miniature diorama via tilt-shift. Which setup sells the illusion?",
      options: [
        {
          id: "high-angle-thin-band",
          label:
            "Shoot from an elevated high angle looking down, keeping only a narrow central band sharp while top and bottom fall smoothly out of focus",
          feedback:
            "Correct. An elevated viewpoint mimics looking down at a tabletop model, completing the illusion.",
          correct: true,
        },
        {
          id: "ground-level-up",
          label: "Shoot from ground level looking up with deep front-to-back sharpness",
          feedback: "Low-angle deep focus makes buildings look monumental rather than miniature.",
          correct: false,
        },
        {
          id: "blur-center",
          label: "Blur the middle of the frame and keep only the four outer corners sharp",
          feedback:
            "The sharp focus plane should sit cleanly across the subject zone, never solely in the corners.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "用移轴微缩风格高角度俯拍阳光下的海港小镇：画面正中一条横向街道与小船保持极致锐利，画面上方远景和下方前景自然平滑虚化，色彩明快干净，呈现精致微缩模型般的趣味视角。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Photograph a sunny harbor town from a high elevated vantage point with true tilt-shift selective focus: keep only a crisp narrow horizontal band across the center razor sharp while both the foreground and far background blur smoothly into a toy diorama illusion.",
    },
  },
});
