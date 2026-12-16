import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "focal-length-perspective",
  name: "Wide-Angle vs. Telephoto",
  cn: "广角畸变与长焦压缩",
  cat: "布光与镜头",
  aliases: ["焦段透视", "广角拉伸", "长焦空间压缩", "35mm/85mm/200mm"],
  prerequisites: ["bokeh"],
  quote:
    "不要用平淡的默认视角：拍宏大建筑就贴近用 16mm 超广角拉出仰望张力；拍山海远景或精致人像就换 200mm 长焦把前后景压得紧凑史诗。",
  tagline:
    "广角近拍夸大“近大远小”制造强烈视觉冲击（广角畸变）；长焦远拍拉近前后景距离让背景显得巨大紧凑（长焦压缩）。",
  desc: "AI 生图时加上具体焦段，比空喊“要有张力”或“更有质感”管用十倍：16–24mm 广角贴近拍摄，能让建筑线条剧烈汇聚、前景扑面而来，充满动感与空间感；85–200mm 长焦退远拍摄，能消除脸部近拍显胖的透视变形，还能把远处的雪山、落日或城市天际线稳稳“拉近”压在主体身后，显得沉稳史诗。",
  distinctions: [
    {
      targetId: "dolly-zoom",
      label: "推轨变焦",
      text: "{c:focal-length-perspective} 是在广角夸张纵深和长焦扁平压缩之间选定一种静态画面语言；{c:dolly-zoom} 是在动态视频里一边退机位一边推长焦，让空间透视在几秒内剧烈变形。",
    },
  ],
  learning: {
    assumes: "知道手机有 0.5x 和 3x 镜头，但还不清楚为什么它们拍出来的空间感差别这么大。",
    outcome:
      "拍宏大建筑/动感冲击会指定 16–24mm 广角，拍端正产品/肖像/史诗山海会指定 85–200mm 长焦。",
  },
  en: {
    quote:
      "Use a 16mm wide-angle lens up close for dramatic architectural scale, or switch to a 200mm telephoto to stack distant mountains right behind the subject.",
    tagline:
      "Wide-angle lenses exaggerate near-far perspective for dramatic depth, while telephoto lenses compress distant layers close together.",
    desc: "Naming a real focal length guides AI visuals far better than vague adjectives. Choose 16–24mm wide-angle for bold architectural perspective and expansive rooms; choose 85–200mm telephoto for undistorted hardware, flattering portraits, and stacked monumental landscapes.",
    demo: '<img src="/images/terms/wide-angle.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Wide-Angle vs. Telephoto",
        visualKind: "focal-length-perspective",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Change camera distance",
            text: "Move closer with a wide lens to exaggerate depth or step back with a long lens to compress it.",
          },
          {
            title: "Watch proportions",
            text: "Close wide shots can distort faces and precision hardware.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "A cramped room may leave too little space to step back. Use a moderate wide angle.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["dolly-zoom"],
      },
    ],
    lessonPractice: {
      title:
        "You want a minimalist rectangular speaker to look crisp, true-to-proportion, and free of skewed edges. Which lens focal length should you specify?",
      options: [
        {
          id: "pick-telephoto",
          label:
            "An 85mm–135mm medium telephoto lens to keep perspective flat and geometric lines straight",
          feedback:
            "Correct. Medium telephoto lenses eliminate near-far distortion, making them the studio standard for hardware.",
          correct: true,
        },
        {
          id: "pick-ultrawide",
          label: "A 12mm ultra-wide lens pressed right up against one corner",
          feedback: "Close ultra-wide shots exaggerate corners and skew box geometry.",
          correct: false,
        },
        {
          id: "random-crop",
          label: "Shoot anything and stretch the final image horizontally",
          feedback: "Stretching ruins true product proportions.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Shoot this coastal lighthouse and layered mountain ridges from afar with a 200mm telephoto lens: use telephoto compression so distant peaks stack closely like monumental flat planes behind the lighthouse with zero wide-angle distortion.",
    },
    learning: {
      assumes:
        "Use a 16mm wide-angle lens up close for dramatic architectural scale, or switch to a 200mm telephoto to stack distant mountains right behind the subject.",
      outcome:
        "Close 16mm wide-angle perspective stretches foreground steps and converges architectural lines dramatically.",
    },
    distinctions: [
      {
        targetId: "dolly-zoom",
        label: "Dolly Zoom",
        text: "A dolly zoom changes distance and focal length during the shot while keeping the subject the same size.",
      },
    ],
  },
  references: [
    {
      title: "Perspective Distortion & Focal Length",
      title_en: "Perspective Distortion & Focal Length",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Perspective_distortion",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/wide-angle.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "广角畸变与长焦压缩",
      visualKind: "focal-length-perspective",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "广角拉纵深，长焦压层次",
          text: "广角（16–24mm）把近处拉大、远处推远，适合建筑仰拍和室内显大；长焦（85–200mm）把远景拉到跟前叠成画卷，适合肖像、产品正拍和日落远山。",
        },
        {
          title: "拍人像和精密硬件，躲开超广角贴脸",
          text: "超广角近拍会让人的鼻子变大、方正手机拍歪成梯形；换成 85mm 中长焦，线条立刻笔直端正。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "在极窄小房间里如果硬用长焦会根本退不开、只能拍到一块墙角，空间受限时仍需用适度广角交代环境。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["dolly-zoom"],
    },
  ],
  lessonPractice: {
    title: "你想把一款方正的极简工业音箱拍得横平竖直、比例端正不显歪斜，应该给 AI 指定哪种焦段？",
    options: [
      {
        id: "pick-telephoto",
        label: "退远改用 85–135mm 中长焦，减轻透视变形",
        feedback: "对。中长焦透视平直不畸变，是工业产品棚拍最经典的黄金焦段。",
        correct: true,
      },
      {
        id: "pick-ultrawide",
        label: "用 12mm 鱼眼超广角紧贴音箱一角拍摄",
        feedback: "超广角贴近拍会把方正音箱扯成夸张的倾斜梯形。",
        correct: false,
      },
      {
        id: "random-crop",
        label: "随便拍完再横向拉扁图片",
        feedback: "拉伸图片会直接破坏产品的真实长宽比。",
        correct: false,
      },
    ],
    en: {
      title:
        "You want a minimalist rectangular speaker to look crisp, true-to-proportion, and free of skewed edges. Which lens focal length should you specify?",
      options: [
        {
          id: "pick-telephoto",
          label:
            "An 85mm–135mm medium telephoto lens to keep perspective flat and geometric lines straight",
          feedback:
            "Correct. Medium telephoto lenses eliminate near-far distortion, making them the studio standard for hardware.",
          correct: true,
        },
        {
          id: "pick-ultrawide",
          label: "A 12mm ultra-wide lens pressed right up against one corner",
          feedback: "Close ultra-wide shots exaggerate corners and skew box geometry.",
          correct: false,
        },
        {
          id: "random-crop",
          label: "Shoot anything and stretch the final image horizontally",
          feedback: "Stretching ruins true product proportions.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "请用 200mm 长焦镜头从远处拍摄海岸灯塔与层叠山脊：利用长焦空间压缩感让远方山峦一层层紧贴在灯塔身后，构图端正沉稳、带有细腻的空气层次，不要广角拉伸畸变。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Shoot this coastal lighthouse and layered mountain ridges from afar with a 200mm telephoto lens: use telephoto compression so distant peaks stack closely like monumental flat planes behind the lighthouse with zero wide-angle distortion.",
    },
  },
});
