import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "frame-within-a-frame",
  name: "Frame Within a Frame",
  cn: "框中框构图",
  cat: "色彩与构图",
  aliases: ["画中画构图", "框架式构图", "门框借景"],
  prerequisites: ["negative-space", "vignette"],
  quote:
    "用幽暗石亭的方正门框做前景框架，正好框住外面阳光明亮的庭院与那棵橄榄树，一眼拉出前后纵深和窥探故事感。",
  tagline:
    "借用门廊、窗框、拱门或树枝在画面内部再搭出一个“小画框”，把观众视线牢牢锁在框里的主角身上。",
  desc: "中国古典园林的“框景”和电影大师最爱的门框长镜头，本质上都是“框中框构图”。当你的镜头站在稍暗的室内或廊檐下，透过一扇规整的门窗看向明亮的远景主体时，前景暗框会自动挡掉四周杂物、立刻拉开前中后三层纵深空间，还赋予画面一种“推门见景”的沉浸代入感。",
  distinctions: [
    {
      targetId: "vignette",
      label: "暗角",
      text: "{c:vignette} 是镜头四周柔和渐变的光学压暗；{c:frame-within-a-frame} 则是用场景里真实存在的门框、窗口或拱廊实体结构去框住主体。",
    },
    {
      targetId: "leading-lines",
      label: "引导线构图",
      text: "{c:leading-lines} 用向远处汇聚的透视线条把目光引向深处；{c:frame-within-a-frame} 用四周合围的前景框架把主体像展品一样装裱出来。",
    },
  ],
  learning: {
    assumes: "拍出来的场景照显得扁平像一张纸，缺少前后景纵深层次和代入故事感。",
    outcome: "善于寻找门框、拱廊、车窗或镜框做前景遮罩，一秒拍出前后层次分明的电影景深。",
  },
  en: {
    quote:
      "Shoot from inside the shaded stone pavilion through its clean dark doorway to frame the sunlit olive tree courtyard beyond.",
    tagline:
      "Using real foreground structures like doorways, windows, or archways to frame your subject inside the image for instant depth.",
    desc: "A shaded foreground frame naturally masks distracting edges and layers the scene into foreground, midground, and subject—giving photography and AI scenes a quiet sense of stepping into a story.",
    learning: {
      assumes:
        "Shoot from inside the shaded stone pavilion through its clean dark doorway to frame the sunlit olive tree courtyard beyond.",
      outcome:
        "A shaded stone doorway naturally frames the bright courtyard olive tree with layered spatial depth.",
    },
    distinctions: [
      {
        label: "Vignette",
        targetId: "vignette",
        text: "A vignette darkens the edges without a physical frame.",
      },
      {
        label: "Leading Lines",
        targetId: "leading-lines",
        text: "Leading lines point toward a destination.",
      },
    ],
    demo: '<img src="/images/terms/frame-within-a-frame.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "frame-within-a-frame", title: "Frame Within a Frame" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Compare foreground and distance",
            text: "A dark arch draws attention to the brighter view beyond.",
          },
          { title: "Trim distractions", text: "Use the opening to hide busy edges." },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "A heavy frame can crowd out a small subject.",
      },
      { type: "learning-path", title: "Learn next", ids: ["vignette", "leading-lines"] },
    ],
    lessonPractice: {
      title:
        "You want to photograph a quiet sunlit chapel at the end of a cluttered alleyway while adding depth and hiding messy sides. How does frame-within-a-frame help?",
      options: [
        {
          id: "shoot-through-arch",
          label:
            "Step back under a shaded stone archway so its clean dark silhouette masks the cluttered sides and neatly frames the bright chapel ahead",
          feedback:
            "Correct. A real shaded foreground archway hides clutter and instantly builds front-to-back depth.",
          correct: true,
        },
        {
          id: "include-all-clutter",
          label:
            "Stand in the open with an ultra-wide lens to include every trash bin, neon sign, and passerby along both sides",
          feedback: "Including all surrounding distractions buries the quiet chapel.",
          correct: false,
        },
        {
          id: "paste-sticker-border",
          label:
            "Take a flat snapshot and paste a decorative digital clipart border around the photo afterward",
          feedback: "A pasted digital border adds no spatial depth inside the scene.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Minimalist architectural travel photograph using frame-within-a-frame composition: shot from inside a shaded stone pavilion looking through a crisp dark rectangular doorway that neatly frames a sunlit courtyard and a lone sculpted olive tree.",
    },
  },
  references: [
    {
      title: "Framing in Visual Arts",
      title_en: "Framing in Visual Arts",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Framing_(visual_arts)",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/frame-within-a-frame.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "frame-within-a-frame", title: "框中框构图" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "「暗前景框 + 亮远景主体」最出大片",
          text: "前景门框微暗压住四周，框里的阳光花园或人物明亮跳出，视线聚拢效果比后期加暗角自然十倍。",
        },
        {
          title: "天然帮你遮掉杂乱边缘",
          text: "环境两侧有杂物、路人或杂乱电线时，退一步找扇门框或廊柱挡住两边，画面立马干净。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "前景框架本身不能过于花哨或占满太多画面把主角挤得太小，框只是配角，框里的景才是主角。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["vignette", "leading-lines"] },
  ],
  lessonPractice: {
    title:
      "你在一条游客较多、两侧建筑杂乱的小巷里，想拍远端阳光下安静的一座小教堂，怎样用「框中框构图」既遮杂物又拉纵深？",
    options: [
      {
        id: "shoot-through-arch",
        label:
          "退进旁边一座幽暗的石拱门廊里，透过线条干净的暗色拱门把远端沐浴阳光的小教堂稳稳框在中央",
        feedback: "对。微暗的石拱门既挡掉了两侧杂乱背景，又拉出了强烈的前后景纵深层次。",
        correct: true,
      },
      {
        id: "include-all-clutter",
        label: "走到巷口最开阔处用超广角把两侧的垃圾桶、招牌、电线和人群全部完整收进画面左右两边",
        feedback: "收进全部杂物会让画面极度凌乱，远端小教堂完全淹没在干扰里。",
        correct: false,
      },
      {
        id: "paste-sticker-border",
        label: "随便直拍一张平淡照片后，后期在软件里给照片四周套一圈花哨的卡通贴纸相框边框",
        feedback: "后期硬贴的平面装饰框没有真实三维空间纵深，不属于摄影里的框中框构图。",
        correct: false,
      },
    ],
    en: {
      title:
        "You want to photograph a quiet sunlit chapel at the end of a cluttered alleyway while adding depth and hiding messy sides. How does frame-within-a-frame help?",
      options: [
        {
          id: "shoot-through-arch",
          label:
            "Step back under a shaded stone archway so its clean dark silhouette masks the cluttered sides and neatly frames the bright chapel ahead",
          feedback:
            "Correct. A real shaded foreground archway hides clutter and instantly builds front-to-back depth.",
          correct: true,
        },
        {
          id: "include-all-clutter",
          label:
            "Stand in the open with an ultra-wide lens to include every trash bin, neon sign, and passerby along both sides",
          feedback: "Including all surrounding distractions buries the quiet chapel.",
          correct: false,
        },
        {
          id: "paste-sticker-border",
          label:
            "Take a flat snapshot and paste a decorative digital clipart border around the photo afterward",
          feedback: "A pasted digital border adds no spatial depth inside the scene.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "极简建筑旅行摄影，采用经典框中框构图：机位位于微暗宁静的石亭内部，透过一扇线条利落的深色矩形门框望向外部，门框恰好把阳光满溢的庭院与中央一棵优雅橄榄树完整装裱其中，纵深层次极强。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Minimalist architectural travel photograph using frame-within-a-frame composition: shot from inside a shaded stone pavilion looking through a crisp dark rectangular doorway that neatly frames a sunlit courtyard and a lone sculpted olive tree.",
    },
  },
});
