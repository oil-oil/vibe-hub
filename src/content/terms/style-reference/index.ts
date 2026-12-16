import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "style-reference",
  name: "Style Reference",
  cn: "风格参考与一致性",
  cat: "请求与输出",
  aliases: ["风格一致性", "Style Consistency", "参考图锁风格", "--sref"],
  prerequisites: ["moodboard", "negative-prompt"],
  quote:
    "一套官网要做五张不同产品的配图，让它们全锁死同一套燕麦灰底色、左上柔光和鼠尾草绿质感，别每张画风乱跳。",
  tagline:
    "用同一张视觉锚点参考图和固定的布光、底色与质感语言，让 AI 生成的多张不同主题图片始终像出自同一套系列。",
  desc: "单张图画得好看很容易，难的是同一个品牌官网或一套演示文稿里的 5 张图摆在一起像亲兄弟，而不是东拼西凑的网图大杂烩。做法叫风格参考（Style Reference）：先打磨出 1 张最满意的锚点样图，后续每画新主体时都把这张锚点图作为参考输入，并锁死相同的背景材质、主光方向、色调盘和留白比例，只替换中间的主体物件。",
  distinctions: [
    {
      targetId: "moodboard",
      label: "情绪板",
      text: "{c:moodboard} 是开工前用来对齐审美方向的多张灵感拼贴；{c:style-reference} 是在实际批量生图时，拿定稿后的单张视觉锚点喂给 AI 锁死多图一致性。",
    },
  ],
  learning: {
    assumes: "给官网或文章配过多张 AI 图，发现第一张很好看，第二张画风、打光和底色就跑偏了。",
    outcome: "掌握「先定 1 张锚点图 + 图生图参考 + 锁死底色/布光/留白只换主体」的成套出图法。",
  },
  en: {
    quote:
      "Lock every image in this launch series to the same warm oatmeal surface, soft top-left skylight, and matte sage palette so they look shot in one studio session.",
    tagline:
      "Using a visual anchor image plus locked lighting, palette, and framing rules so multiple AI-generated visuals share one cohesive look.",
    desc: "Generating one strong image is easy; making five images sit side by side like one studio shoot is the real craft. Perfect one anchor shot first, pass it as a style reference, explicitly lock backdrop, lighting direction, and negative space, and swap only the hero object.",
    demo: '<img src="/images/terms/style-reference-a.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb ai-card-visual">',
    modules: [
      {
        type: "concept-visual",
        title: "Style Reference",
        visualKind: "style-reference",
      },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Choose one reference",
            text: "Settle on one image before making the rest of a series.",
          },
          {
            title: "Specify what stays",
            text: "Keep lighting, palette and texture fixed while changing the subject.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "If the original silhouette carries over, explicitly ask to replace the object and borrow only the lighting and style.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["moodboard"],
      },
    ],
    lessonPractice: {
      title:
        "You need 4 cohesive hero visuals for 4 feature cards on one website. Which workflow keeps them looking like one unified shoot?",
      options: [
        {
          id: "anchor-then-derive",
          label:
            "Perfect 1 anchor visual first, then pass it as a style reference while locking backdrop, lighting, and framing and swapping only the subject for the other 3",
          feedback:
            "Correct. One visual anchor with locked environment variables keeps series imagery genuinely cohesive.",
          correct: true,
        },
        {
          id: "four-random-prompts",
          label: "Write four completely different style descriptions from scratch",
          feedback:
            "Generating independently causes lighting, color temperature, and texture to drift apart.",
          correct: false,
        },
        {
          id: "same-image-four-times",
          label: "Reuse the exact same image on all four cards",
          feedback: "Identical imagery fails to illustrate four distinct features.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Match the exact visual language, warm oatmeal stone pedestal, soft top-left skylight, matte shadow, and generous negative space of Image 1 to create the second piece in this series: swap only the subject to a matte sage-green portable speaker with a brushed aluminum dial so both images feel shot in the same studio session.",
    },
    learning: {
      assumes:
        "Lock every image in this launch series to the same warm oatmeal surface, soft top-left skylight, and matte sage palette so they look shot in one studio session.",
      outcome:
        "Establish the visual anchor: oatmeal stone surface, top-left skylight, matte sage tone, and open whitespace.",
    },
    distinctions: [
      {
        targetId: "moodboard",
        label: "Moodboard",
        text: "A moodboard collects directions to explore. A style reference guides a specific output.",
      },
    ],
  },
  references: [
    {
      title: "Consistent Style Generation with Reference Images",
      title_en: "Consistent Style Generation with Reference Images",
      source: "OpenAI / Image Guides",
      url: "https://platform.openai.com/docs/guides/image-generation",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/style-reference-a.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb ai-card-visual">',
  modules: [
    {
      type: "concept-visual",
      title: "风格参考与一致性",
      visualKind: "style-reference",
    },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "先死磕 1 张锚点图，再批量派生",
          text: "别一口气盲生 10 张；先把第 1 张底色、光线、材质打磨到满意，后面全部拿它当参考图只换主体，效率和一致性最高。",
        },
        {
          title: "写清楚「什么绝对不能变，只换什么」",
          text: "显式锁定底色、光源方向、景别距离和主体占比四件事，AI 就不会在换主体时顺手把背景和打光全改掉。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "强锁风格参考图时，如果新主体和原图主体形状太像，AI 有时会直接把原物体轮廓抄过来，需要在提示词里明确写出“图 1 仅作风格与布光参考，完全替换主体”。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["moodboard"],
    },
  ],
  lessonPractice: {
    title: "你要给产品官网的 4 个功能卡片生成一套风格完全统一的配图，哪种工作流最不容易画风乱跳？",
    options: [
      {
        id: "anchor-then-derive",
        label: "用首图固定底色、布光与留白，后三张只换主体",
        feedback: "对。单锚点参考 + 锁死环境变量只换主体，是让成套 AI 配图高度统一的最稳方法。",
        correct: true,
      },
      {
        id: "four-random-prompts",
        label: "用四个完全不同的风格形容词各自从零生图",
        feedback: "每张图从零随机发挥，摆在一起必然底色、光线、质感各走各的。",
        correct: false,
      },
      {
        id: "same-image-four-times",
        label: "四张卡片全放一模一样的同一张图",
        feedback: "虽然统一，但失去了每张图表达不同功能主体的信息价值。",
        correct: false,
      },
    ],
    en: {
      title:
        "You need 4 cohesive hero visuals for 4 feature cards on one website. Which workflow keeps them looking like one unified shoot?",
      options: [
        {
          id: "anchor-then-derive",
          label:
            "Perfect 1 anchor visual first, then pass it as a style reference while locking backdrop, lighting, and framing and swapping only the subject for the other 3",
          feedback:
            "Correct. One visual anchor with locked environment variables keeps series imagery genuinely cohesive.",
          correct: true,
        },
        {
          id: "four-random-prompts",
          label: "Write four completely different style descriptions from scratch",
          feedback:
            "Generating independently causes lighting, color temperature, and texture to drift apart.",
          correct: false,
        },
        {
          id: "same-image-four-times",
          label: "Reuse the exact same image on all four cards",
          feedback: "Identical imagery fails to illustrate four distinct features.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "严格沿用图 1 的视觉风格、燕麦灰石材展台底色、左上方柔和天光、克制哑光阴影和大留白构图，生成同系列第二张产品图：把主体换成一台鼠尾草绿哑光配拉丝铝旋钮的便携音箱，确保两张图并排放在官网上像同一场棚拍。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Match the exact visual language, warm oatmeal stone pedestal, soft top-left skylight, matte shadow, and generous negative space of Image 1 to create the second piece in this series: swap only the subject to a matte sage-green portable speaker with a brushed aluminum dial so both images feel shot in the same studio session.",
    },
  },
});
