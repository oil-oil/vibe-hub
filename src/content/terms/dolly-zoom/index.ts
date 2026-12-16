import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "dolly-zoom",
  name: "Dolly Zoom",
  cn: "推轨变焦 / 希区柯克变焦",
  cat: "布光与镜头",
  aliases: ["希区柯克变焦", "Vertigo Effect", "眩晕变焦", "滑动变焦"],
  prerequisites: ["focal-length-perspective"],
  quote:
    "让镜头里的主角大小保持不变，但他身后的长走廊像被突然向深处猛地拉长，制造强烈的眩晕和冲击感。",
  tagline:
    "拍摄时镜头向前移动同时把焦段往广角拉（或向后退同时推长焦），让主角在画面里的大小不变、背景空间却骤然拉伸或压迫过来的电影技法。",
  desc: "因希区柯克在《迷魂记》里封神而得名，也是《大白鲨》等无数经典悬疑镜头的心理震撼利器。它打破了人眼对稳定空间的信任：主角还站在原地、尺寸分毫不差，背后的走廊、楼梯或街道却突然向深处塌陷或逼近，一秒传递惊愕、顿悟或晕眩的情绪。现在在 AI 视频生成提示词里直接写 `Dolly Zoom`，就能精准调出这种大片运镜。",
  distinctions: [
    {
      targetId: "focal-length-perspective",
      label: "静态焦段透视",
      text: "{c:focal-length-perspective} 是单张静图选用广角或长焦定格一种透视；{c:dolly-zoom} 是在动态运动中同步做「机位位移 + 反向变焦」，让背景透视实时剧变。",
    },
  ],
  learning: {
    assumes: "在电影或 AI 视频里见过“人没动、身后走廊突然无限拉长”的震撼镜头，想知道专业叫法。",
    outcome: "写视频脚本或 AI 视频提示词时，能准确调用 `Dolly Zoom` 表达惊愕、觉醒或空间压迫感。",
  },
  en: {
    quote:
      "Keep the character the exact same size in frame while the long hallway behind them stretches suddenly into dizzying depth.",
    tagline:
      "Moving the camera forward while zooming out (or vice versa) so the subject stays the same size while background perspective warps dramatically.",
    desc: "Made iconic by Hitchcock's Vertigo, the dolly zoom creates instant psychological shock or disorientation. It requires deep background lines—like hallways, colonnades, or city streets—and works best as a rare, decisive climax shot.",
    demo: '<img src="/images/terms/dolly-zoom.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Dolly Zoom",
        visualKind: "dolly-zoom",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Give the background depth",
            text: "A corridor or rows of buildings make the shift visible.",
          },
          {
            title: "Watch the subject",
            text: "Keep its size steady as the world behind it stretches.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Save the effect for a turning point. Repeated moves can make viewers dizzy.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["focal-length-perspective"],
      },
    ],
    lessonPractice: {
      title:
        "You want a dramatic dolly zoom in an AI video shot. Which background makes the Vertigo effect unmistakably clear?",
      options: [
        {
          id: "deep-corridor",
          label:
            "A lone subject centered in a deep geometric hallway or street with strong depth cues",
          feedback:
            "Correct. Strong receding lines and depth layers stretch dramatically while the subject stays the same size.",
          correct: true,
        },
        {
          id: "blank-white-wall",
          label: "A subject standing right against a flat seamless white wall",
          feedback: "Without depth behind the subject, the perspective shift is invisible.",
          correct: false,
        },
        {
          id: "static-closeup",
          label: "A locked camera simply zooming tighter onto the person's face",
          feedback: "Plain zooming enlarges the subject rather than warping background depth.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Apply a classic Hitchcock dolly zoom (Vertigo effect): keep the lone subject centered at a constant size in frame while dollying forward and zooming wide so the minimalist corridor walls behind them stretch dramatically toward a deep vanishing point.",
    },
    learning: {
      assumes:
        "Keep the character the exact same size in frame while the long hallway behind them stretches suddenly into dizzying depth.",
      outcome:
        "The centered figure stays anchored while the corridor walls stretch dramatically into a deep vanishing point.",
    },
    distinctions: [
      {
        targetId: "focal-length-perspective",
        label: "Wide-Angle vs. Telephoto",
        text: "A still image shows one perspective. A dolly zoom shows it changing around a stable subject.",
      },
    ],
  },
  references: [
    {
      title: "Dolly Zoom (Vertigo Effect)",
      title_en: "Dolly Zoom (Vertigo Effect)",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Dolly_zoom",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/dolly-zoom.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "推轨变焦 / 希区柯克变焦",
      visualKind: "dolly-zoom",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "必须有清晰纵深背景才看得出来",
          text: "走廊、街道、树林、拱门这类有明显前景/远景层次的空间，做推轨变焦才惊艳；背后如果是一堵光秃秃的白墙，变焦几乎看不出任何变化。",
        },
        {
          title: "主角大小不变，世界在变",
          text: "这是它和普通“镜头拉近（Zoom In）”的本质区别——主体尺寸稳稳锁死，背景空间剧烈呼吸。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "属于高强度情绪镜头，一条短片里最多在高潮转折点用一次；日常平淡口播或商品展示反复用会让人头晕反胃。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["focal-length-perspective"],
    },
  ],
  lessonPractice: {
    title:
      "你想用 AI 视频生成一段推轨变焦（希区柯克变焦）表现主角的震撼瞬间，哪种场景背景效果最明显？",
    options: [
      {
        id: "deep-corridor",
        label: "主角站在有清晰纵深透视线和柱列的长走廊或街道中央",
        feedback: "对。丰富的纵深透视参照物在推轨变焦时会剧烈拉伸压缩，眩晕感一秒拉满。",
        correct: true,
      },
      {
        id: "blank-white-wall",
        label: "主角紧贴在一面纯白无纹理的影棚背景墙前",
        feedback: "没有远近纵深参照物，镜头再怎么变焦背景也看不出空间变化。",
        correct: false,
      },
      {
        id: "static-closeup",
        label: "固定机位把主角的大脸放大到铺满全屏",
        feedback: "单纯放大画面只是普通 Zoom In，没有透视空间拉伸。",
        correct: false,
      },
    ],
    en: {
      title:
        "You want a dramatic dolly zoom in an AI video shot. Which background makes the Vertigo effect unmistakably clear?",
      options: [
        {
          id: "deep-corridor",
          label:
            "A lone subject centered in a deep geometric hallway or street with strong depth cues",
          feedback:
            "Correct. Strong receding lines and depth layers stretch dramatically while the subject stays the same size.",
          correct: true,
        },
        {
          id: "blank-white-wall",
          label: "A subject standing right against a flat seamless white wall",
          feedback: "Without depth behind the subject, the perspective shift is invisible.",
          correct: false,
        },
        {
          id: "static-closeup",
          label: "A locked camera simply zooming tighter onto the person's face",
          feedback: "Plain zooming enlarges the subject rather than warping background depth.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "为这段视频镜头使用希区柯克推轨变焦（Dolly Zoom）：画面正中的人物站定且在画框中的大小保持不变，随着镜头前移并同步拉向广角，他身后纵深的极简几何走廊剧烈向深处延伸拉长，营造强烈心理震撼感。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Apply a classic Hitchcock dolly zoom (Vertigo effect): keep the lone subject centered at a constant size in frame while dollying forward and zooming wide so the minimalist corridor walls behind them stretch dramatically toward a deep vanishing point.",
    },
  },
});
