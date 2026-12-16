import { defineTerm } from "../../define-term.ts";
export default defineTerm({
  id: "negative-space",
  name: "Negative Space",
  cn: "留白构图",
  cat: "色彩与构图",
  aliases: ["大留白构图", "负空间构图", "极简呼吸感"],
  prerequisites: ["space", "negative-space-logo"],
  quote:
    "给画面留出 80% 的安静米灰素墙大留白，只在右下角安静放一只小巧陶土花瓶，呼吸感拉满，也刚好方便右侧放标题文案。",
  tagline: "刻意把画面绝大部分面积留给纯净无干扰的背景空间，让小小主体自带强大气场与高级呼吸感。",
  desc: "新手拍图或用 AI 生成网站头图时，最常犯的错是把主体塞满整个画框，结果既显得局促喘不过气，想在图上叠一句主标题时还根本找不到落脚点。留白构图反其道而行之：大方把 70%–85% 的画面留给干净的素墙、天空、海面或桌布，只让精致的主体占据一小隅——不仅自带美术馆画报级高级感，还天然预留出了完美的排版文字区。",
  distinctions: [
    {
      targetId: "negative-space-logo",
      label: "负空间标志",
      text: "{c:negative-space-logo} 是在 Logo 图形里用镂空巧妙“藏出第二层含义”；{c:negative-space} 则是画面与构图层面大方留出大面积纯净背景空间。",
    },
    {
      targetId: "space",
      label: "留白",
      text: "{c:space} 偏网页 UI 里卡片和文字之间的间距松紧；{c:negative-space} 偏摄影、海报与主视觉里把主体缩小、用大片空旷背景托出意境的构图手法。",
    },
  ],
  learning: {
    assumes: "AI 生成的官网头图或封面总是塞得太满，既缺乏呼吸感又没地方放标题文字。",
    outcome:
      "学会明确指定“大面积干净留白占比 + 主体偏置位置”，一次生成能直接上线的头图和海报底图。",
  },
  en: {
    quote:
      "Leave 80% of the frame as a serene sunlit plaster wall so one tiny terracotta vase rests with effortless breathing room.",
    tagline:
      "Intentionally leaving most of the frame quiet and unobstructed so a small subject gains poise, elegance, and room for typography.",
    desc: "Generous negative space is the quickest way to turn a crowded picture into an editorial hero visual. Give the quiet area subtle light or texture so it feels calm and alive rather than empty.",
    learning: {
      assumes:
        "Leave 80% of the frame as a serene sunlit plaster wall so one tiny terracotta vase rests with effortless breathing room.",
      outcome:
        "Over 80% calm sunlit plaster frames one small terracotta bud vase with effortless poise.",
    },
    distinctions: [
      {
        label: "Negative Space Logo",
        targetId: "negative-space-logo",
        text: "A logo can hide a second shape in a gap.",
      },
      { label: "Space", targetId: "space", text: "Spacing separates elements in a layout." },
    ],
    demo: '<img src="/images/terms/negative-space.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
    modules: [
      { type: "concept-visual", visualKind: "negative-space", title: "Negative Space" },
      {
        type: "plain-explanation",
        title: "What to look for",
        items: [
          {
            title: "Reserve a headline area",
            text: "A quiet sky gives cover text room beside the subject.",
          },
          {
            title: "Check the balance",
            text: "The shape and position of the open area direct attention.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "When to use another approach",
        text: "Keep products large enough to compare on a shopping page.",
      },
      { type: "learning-path", title: "Learn next", ids: ["negative-space-logo", "space"] },
    ],
    lessonPractice: {
      title:
        "You need a hero banner image with clean room on the left for your headline and button, but AI centered a giant product filling the whole frame. How do you fix it?",
      options: [
        {
          id: "wide-negative-space",
          label:
            "Place the product cleanly on the right while leaving over 65% calm empty backdrop on the left for text",
          feedback:
            "Correct. Intentional negative space creates editorial elegance and natural headline room right out of the generator.",
          correct: true,
        },
        {
          id: "zoom-even-closer",
          label:
            "Zoom in even tighter so the product touches all four edges with zero background visible",
          feedback: "A tight crop removes breathing room and leaves nowhere legible for copy.",
          correct: false,
        },
        {
          id: "fill-left-with-props",
          label:
            "Move the product right, then clutter the entire left side with plants, books, and noisy patterns",
          feedback:
            "Filling the empty area with clutter ruins both negative space and text legibility.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Minimalist photograph with generous intentional negative space: a tiny terracotta bud vase with a single dried stem rests quietly in the lower-right while over 80% of the frame remains a calm sunlit warm-beige plaster wall.",
    },
  },
  references: [
    {
      title: "Negative Space in Art & Photography",
      title_en: "Negative Space in Art & Photography",
      source: "Wikipedia",
      url: "https://en.wikipedia.org/wiki/Negative_space",
    },
  ],
  detailKind: "foundation-concept",
  demo: '<img src="/images/terms/negative-space.webp" alt="" loading="lazy" decoding="async" class="gallery-thumb">',
  modules: [
    { type: "concept-visual", visualKind: "negative-space", title: "留白构图" },
    {
      type: "plain-explanation",
      title: "怎么看出区别",
      items: [
        {
          title: "做官网 Banner 和封面图的黄金绝招",
          text: "直接告诉 AI“左侧留出 70% 纯净留白放文案，主体放在右侧偏下”，生成图拿来就能排版，省掉无数抠图和加黑遮罩。",
        },
        {
          title: "「留白」不等于无聊空白",
          text: "留白区域带着细腻墙面肌理、柔和光线渐变或淡淡云层，就会空而不虚、极其耐看。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "什么时候要换个做法",
      text: "主打“丰盛热闹、满满当当”的美食团购图或展示多件商品细节的电商合集页，不适合把主体缩得太小。",
    },
    { type: "learning-path", title: "接下来学什么", ids: ["negative-space-logo", "space"] },
  ],
  lessonPractice: {
    title:
      "你要用 AI 生成一张官网首屏头图，需要把大号主标题和按钮直接排在画面左侧，结果 AI 把产品拍得极大并正死死塞在画面正中间。怎么改提示词？",
    options: [
      {
        id: "wide-negative-space",
        label:
          "运用留白构图，明确让产品小巧克制地偏置在画面右侧，左侧留出 65% 以上干净柔和的纯色背景大留白给标题文字",
        feedback:
          "对。提前用留白构图给文字预留干净落脚点，既显高级呼吸感又不用后期硬加难看的暗色遮罩。",
        correct: true,
      },
      {
        id: "zoom-even-closer",
        label: "把镜头再推近一倍让产品直接顶满上下左右四条画框边缘，不留任何一丝背景空隙",
        feedback: "主体塞满四边会让画面更憋闷，标题文字完全无处落脚。",
        correct: false,
      },
      {
        id: "fill-left-with-props",
        label: "把产品移到右边后，在左侧空地上摆满盆栽、书本、杂物和花哨纹理把空白全部填满",
        feedback: "往文字区堆满杂物会彻底毁掉留白，文字压上去根本看不清。",
        correct: false,
      },
    ],
    en: {
      title:
        "You need a hero banner image with clean room on the left for your headline and button, but AI centered a giant product filling the whole frame. How do you fix it?",
      options: [
        {
          id: "wide-negative-space",
          label:
            "Place the product cleanly on the right while leaving over 65% calm empty backdrop on the left for text",
          feedback:
            "Correct. Intentional negative space creates editorial elegance and natural headline room right out of the generator.",
          correct: true,
        },
        {
          id: "zoom-even-closer",
          label:
            "Zoom in even tighter so the product touches all four edges with zero background visible",
          feedback: "A tight crop removes breathing room and leaves nowhere legible for copy.",
          correct: false,
        },
        {
          id: "fill-left-with-props",
          label:
            "Move the product right, then clutter the entire left side with plants, books, and noisy patterns",
          feedback:
            "Filling the empty area with clutter ruins both negative space and text legibility.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "可以这样告诉 AI Agent",
    text: "极简留白构图静物摄影：画面超过 80% 面积是沐浴在柔和日光下的纯净暖米色灰泥墙面大留白，仅在右下角安静摆放一只小巧的暖陶土小花瓶与一枝枯枝，呼吸感十足，极度克制高级。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Minimalist photograph with generous intentional negative space: a tiny terracotta bud vase with a single dried stem rests quietly in the lower-right while over 80% of the frame remains a calm sunlit warm-beige plaster wall.",
    },
  },
});
