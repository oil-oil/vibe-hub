import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "bokeh",
  name: "Shallow DoF & Bokeh",
  cn: "浅景深与焦外散景",
  cat: "布光与镜头",
  aliases: ["大光圈虚化", "焦外光斑", "浅景深", "Shallow Depth of Field"],
  prerequisites: ["visual-hierarchy", "backdrop-blur"],
  quote:
    "把焦点死死锁在前景的咖啡杯上，让远处杂乱的街景和路灯虚化成柔和的大圆光斑，主体一下就跳出来了。",
  tagline:
    "只让画面里一小段距离清晰合焦、把前后景自然虚化的镜头效果（浅景深），以及远处点光源虚化出的柔和光斑（散景）。",
  desc: "想在信息杂乱的真实环境里让主角一眼跳出来，大光圈浅景深是最直接的镜头语言：前景人物或产品纤毫毕现，身后的背景和城市灯火化开成如奶油般柔和的圆形光晕（Bokeh）。注意焦平面不能浅到把产品主体本身也虚掉一半，商业静物和人物眼神都必须保持锐利扎实。",
  distinctions: [
    {
      targetId: "backdrop-blur",
      label: "背景模糊",
      text: "{c:backdrop-blur} 是网页卡片把背后的像素均匀糊成一块磨砂玻璃；{c:bokeh} 是光学镜头按真实远近距离渐进虚化，并且会把远处的灯光化成晶莹的圆形光斑。",
    },
  ],
  learning: {
    assumes: "看过单反或电影里背景虚化、背后满是柔和圆形光斑的高级质感照片。",
    outcome: "会用「大光圈浅景深 + 奶油般焦外光斑」突出主体，同时提醒 AI 保持主体全貌清晰合焦。",
  },
  en: {
    quote:
      "Lock sharp focus onto the coffee cup in front and let the distant street lights melt into soft round bokeh orbs.",
    tagline:
      "A narrow zone of sharp focus that separates the subject from a softly blurred background, turning distant points of light into smooth glowing orbs.",
    desc: "Shallow depth of field cleans up busy real-world backgrounds instantaneously while distant lights dissolve into creamy bokeh. Just make sure the focus plane stays wide enough to keep the entire hero subject sharp.",
    demo: '<img src="/images/terms/bokeh.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      {
        type: "concept-visual",
        title: "Shallow DoF & Bokeh",
        visualKind: "bokeh",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Quiet a busy scene",
            text: "Keep the subject sharp while background clutter fades away.",
          },
          {
            title: "Look for points of light",
            text: "Distant lamps turn into soft discs outside the focus plane.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Keep more depth in focus when viewers need to read a landscape or an entire room.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["backdrop-blur"],
      },
    ],
    lessonPractice: {
      title:
        "In a shallow-DoF watch shot, only the left bezel is sharp while the watch hands and dial fall out of focus. How should you adjust it?",
      options: [
        {
          id: "deepen-dof-slightly",
          label:
            "Give slightly more depth of field so the whole dial stays crisp while only the background melts into bokeh",
          feedback:
            "Correct. Shallow DoF should separate the subject cleanly without blurring vital parts of the subject itself.",
          correct: true,
        },
        {
          id: "blur-more",
          label: "Make the blur even heavier until the whole watch goes soft",
          feedback: "A blurry subject defeats the goal of a product shot.",
          correct: false,
        },
        {
          id: "sharp-everything",
          label: "Keep the messy shelves behind the watch just as sharp as the dial",
          feedback: "Sharp background clutter competes directly with the watch.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Shoot this foreground brass coffee cup with an 85mm shallow depth of field: keep the entire cup razor sharp while distant street lights and café background melt naturally into creamy round bokeh orbs.",
    },
    learning: {
      assumes:
        "Lock sharp focus onto the coffee cup in front and let the distant street lights melt into soft round bokeh orbs.",
      outcome:
        "Razor-sharp foreground focus separates the subject cleanly as distant lights dissolve into creamy bokeh.",
    },
    distinctions: [
      {
        targetId: "backdrop-blur",
        label: "Backdrop Blur",
        text: "Backdrop blur filters a layer. Bokeh describes the appearance of out-of-focus details.",
      },
    ],
  },
  references: [
    {
      title: "Bokeh & Depth of Field",
      title_en: "Bokeh & Depth of Field",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Bokeh",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/bokeh.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    {
      type: "concept-visual",
      title: "浅景深与焦外散景",
      visualKind: "bokeh",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "强行清理杂乱背景的利器",
          text: "实拍或生图环境里免不了有路人、建筑和灯牌，用浅景深把远景化开，观众眼睛立刻锁死在唯一清晰的主体上。",
        },
        {
          title: "点光源越多，焦外光斑越迷人",
          text: "背景里如果有树隙阳光、夜市灯串或车灯，虚化后会自然变成一圈圈柔和光晕，极大提升画面电影感。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "建筑全景、风景大片或需要同时看清前中后景关系的产品场景图不适合强虚化，用大景深让全画面通透清晰反而更宏大。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["backdrop-blur"],
    },
  ],
  lessonPractice: {
    title: "用浅景深拍一只精巧手表特写时，只有表盘左边缘清晰，表盘右边和指针全虚掉了。应该怎么调？",
    options: [
      {
        id: "deepen-dof-slightly",
        label: "稍微收小一点光圈让整块表盘都在清晰合焦范围内，只虚化表身背后的远景",
        feedback: "对。浅景深是为了虚化背景衬托主体，绝不能把主角本身的关键细节也虚糊了。",
        correct: true,
      },
      {
        id: "blur-more",
        label: "继续把虚化拉到极致，让整只表都糊掉",
        feedback: "主体看不清就失去了产品展示的基本意义。",
        correct: false,
      },
      {
        id: "sharp-everything",
        label: "把身后 100 米外的杂乱货架也拍得和手表一样清晰",
        feedback: "杂乱背景全拍清晰会和精致手表抢戏。",
        correct: false,
      },
    ],
    en: {
      title:
        "In a shallow-DoF watch shot, only the left bezel is sharp while the watch hands and dial fall out of focus. How should you adjust it?",
      options: [
        {
          id: "deepen-dof-slightly",
          label:
            "Give slightly more depth of field so the whole dial stays crisp while only the background melts into bokeh",
          feedback:
            "Correct. Shallow DoF should separate the subject cleanly without blurring vital parts of the subject itself.",
          correct: true,
        },
        {
          id: "blur-more",
          label: "Make the blur even heavier until the whole watch goes soft",
          feedback: "A blurry subject defeats the goal of a product shot.",
          correct: false,
        },
        {
          id: "sharp-everything",
          label: "Keep the messy shelves behind the watch just as sharp as the dial",
          feedback: "Sharp background clutter competes directly with the watch.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "用 85mm 大光圈浅景深拍摄前景的黄铜咖啡杯：杯身纹理和边缘绝对清晰锐利，远处的暖色街灯和咖啡馆环境自然虚化成柔和的大圆焦外光斑，层次立体克制。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Shoot this foreground brass coffee cup with an 85mm shallow depth of field: keep the entire cup razor sharp while distant street lights and café background melt naturally into creamy round bokeh orbs.",
    },
  },
});
