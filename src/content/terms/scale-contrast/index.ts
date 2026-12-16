import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "scale-contrast",
  name: "Scale Contrast",
  cn: "大小对比构图",
  cat: "色彩与构图",
  aliases: ["尺度对比", "人景比例对比", "宏大史诗构图"],
  prerequisites: ["negative-space", "cantilever"],
  quote:
    "在巍峨高耸的巨型混凝土建筑峡谷脚下，放进一个安静伫立的极小人物剪影——建筑的史诗尺度感瞬间让人屏息。",
  tagline:
    "在宏伟建筑、自然奇观或巨型装置旁放入一个极小的人物或熟悉物件作为尺子，一秒把宏大尺度感拉到极致。",
  desc: "单拍一座巨大的雪山、峡谷或美术馆高墙时，照片里往往很难看出它到底有 3 米高还是 300 米高——因为画面缺少人类大脑熟悉的“比例尺”。只要在画面底部不动声色地放进一个极小的独行身影，整个空间的震撼体量瞬间被具象化，既带来《沙丘》或美术馆大片般的史诗震撼，又增添了一抹安静诗意的人文情绪。",
  distinctions: [
    {
      targetId: "negative-space",
      label: "留白构图",
      text: "{c:negative-space} 强调用大片纯粹空白烘托孤立主体的呼吸感；{c:scale-contrast} 强调把极小人物与庞然巨物直接并置，靠极端体量悬殊制造敬畏与史诗感。",
    },
    {
      targetId: "focal-length-perspective",
      label: "广角与长焦透视",
      text: "{c:focal-length-perspective} 靠不同镜头焦段改变近大远小或压缩空间；{c:scale-contrast} 靠引入熟悉尺寸的小人物做参照物来凸显巨物尺度。",
    },
  ],
  learning: {
    assumes: "拍出来的壮丽建筑或宏伟自然风景看起来像小模型，完全传递不出肉眼看到的震撼体量。",
    outcome: "学会用“微小独行人物参照物 + 顶天立地巨型主体”把史诗尺度感一次立住。",
  },
  en: {
    quote:
      "Place one tiny solitary figure in a dark coat at the base of the towering monolithic concrete wall so its monumental scale hits instantly.",
    tagline:
      "Placing a tiny recognizable figure beside an immense architectural or natural mass to make epic scale immediately felt.",
    desc: "Without a familiar human ruler, massive architecture or canyons can look miniature on a screen. Adding a single crisp, tiny figure near the base anchors scale instantly and adds quiet cinematic poetry.",
    learning: {
      assumes:
        "Place one tiny solitary figure in a dark coat at the base of the towering monolithic concrete wall so its monumental scale hits instantly.",
      outcome:
        "One tiny solitary figure at the base of a soaring monolithic wall makes epic scale unmistakable.",
    },
    distinctions: [
      {
        label: "Negative Space",
        targetId: "negative-space",
        text: "Negative space isolates a subject with empty surroundings.",
      },
      {
        label: "Wide-Angle vs. Telephoto",
        targetId: "focal-length-perspective",
        text: "Perspective changes the apparent size of near and distant objects.",
      },
    ],
    demo: '<img src="/images/terms/scale-contrast.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "scale-contrast", title: "Scale Contrast" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Use a familiar measure",
            text: "A person beside a building gives the eye a unit of scale.",
          },
          {
            title: "Keep the figure distinct",
            text: "One small silhouette is easier to read than a crowd.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Move closer when expressions or clothing details matter.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["negative-space", "focal-length-perspective"],
      },
    ],
    lessonPractice: {
      title:
        "Your futuristic mega-library concept art shows huge columns and shelves, yet viewers cannot tell whether the room is 5 meters or 100 meters tall. What fixes it immediately?",
      options: [
        {
          id: "add-tiny-person",
          label:
            "Place one or two tiny, crisp human figures walking along the lower steps as a scale reference beneath the towering bookshelves",
          feedback:
            "Correct. A tiny human silhouette gives the eye an instant ruler, making monumental scale unmistakable.",
          correct: true,
        },
        {
          id: "zoom-single-book",
          label:
            "Zoom in tightly on the spine of one hardcover book and crop out the columns and ceiling completely",
          feedback: "Cropping out the hall removes the monumental scale altogether.",
          correct: false,
        },
        {
          id: "add-giant-person",
          label:
            "Put a huge close-up portrait of a person filling half the foreground right in front of the shelves",
          feedback:
            "An oversized person dwarfs the architecture instead of emphasizing its grandeur.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Minimalist fine-art architectural photograph with dramatic scale contrast: a single tiny person in a dark coat stands quietly at the base of an immense monolithic brutalist concrete wall soaring across the entire frame under soft diffused light.",
    },
  },
  references: [
    {
      title: "Scale & Proportion in Composition",
      title_en: "Scale & Proportion in Composition",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Scale_(ratio)",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/scale-contrast.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "scale-contrast", title: "大小对比构图" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "「人」是最直觉的万能比例尺",
          text: "每个人的大脑都知道成年人大概多高；放一个小巧清晰的站立剪影，哪怕建筑没有门窗，也能一秒读出它的惊人高度。",
        },
        {
          title: "人物要小而清晰，别放太多人",
          text: "一两个安静独行的身影最有史诗寂寥感；挤满一大群游客就会立刻变成景区打卡照。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "近景人像特写或想重点展示衣服、表情和手持商品细节的画面，不适合把人缩成画面里的小蚂蚁。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["negative-space", "focal-length-perspective"],
    },
  ],
  lessonPractice: {
    title:
      "你用 AI 生成了一张未来感巨型地下图书馆概念图，画面里全是书架和巨柱，但完全看不出它到底有多宏伟壮观。加上什么最一针见血？",
    options: [
      {
        id: "add-tiny-person",
        label:
          "在底部宽阔石阶上加入一两个身形极小、轮廓清晰的独行读者剪影作为比例参照，让巨型书墙向上顶满画框",
        feedback: "对。微小人物剪影立刻给大脑提供精确比例尺，图书馆的史诗宏伟感瞬间炸裂。",
        correct: true,
      },
      {
        id: "zoom-single-book",
        label: "把镜头推近到只拍书架上一本精装书的书脊特写，把高大空间和巨柱全部裁出画面外",
        feedback: "裁掉宏伟空间只留一本书，完全失去了壮观建筑尺度的表达。",
        correct: false,
      },
      {
        id: "add-giant-person",
        label: "在画面中央画一个和巨柱差不多高的大特写半身人物把整排书墙挡住一半",
        feedback: "人物太大反而压倒了建筑体量，彻底破坏了大小悬殊的尺度震撼。",
        correct: false,
      },
    ],
    en: {
      title:
        "Your futuristic mega-library concept art shows huge columns and shelves, yet viewers cannot tell whether the room is 5 meters or 100 meters tall. What fixes it immediately?",
      options: [
        {
          id: "add-tiny-person",
          label:
            "Place one or two tiny, crisp human figures walking along the lower steps as a scale reference beneath the towering bookshelves",
          feedback:
            "Correct. A tiny human silhouette gives the eye an instant ruler, making monumental scale unmistakable.",
          correct: true,
        },
        {
          id: "zoom-single-book",
          label:
            "Zoom in tightly on the spine of one hardcover book and crop out the columns and ceiling completely",
          feedback: "Cropping out the hall removes the monumental scale altogether.",
          correct: false,
        },
        {
          id: "add-giant-person",
          label:
            "Put a huge close-up portrait of a person filling half the foreground right in front of the shelves",
          feedback:
            "An oversized person dwarfs the architecture instead of emphasizing its grandeur.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "极简建筑艺术摄影，展现强烈的大小对比构图：一座顶天立地、巍峨宏伟的粗野主义巨型清水混凝土墙体占据几乎整个画框，底部站着一位身穿深色大衣、身形极小的独行人物作为比例参照，柔和散射光下史诗尺度感扑面而来。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Minimalist fine-art architectural photograph with dramatic scale contrast: a single tiny person in a dark coat stands quietly at the base of an immense monolithic brutalist concrete wall soaring across the entire frame under soft diffused light.",
    },
  },
});
