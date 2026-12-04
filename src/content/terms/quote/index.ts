import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "quote",
  name: "Quote",
  cn: "引用",
  cat: "内容展示",
  aliases: ["引文", "引用块"],
  distinctions: [
    {
      targetId: "typography",
      label: "排版",
      text: "{c:quote} 是有来源或需要特别强调的一段原话；{c:typography} 是整套文字层级和样式规则。",
    },
  ],
  tagline: "引用是从正文中区分出来、并标明来源的原话或文字摘录",
  desc: "文章引用专家的话或客户评价时，可用缩进、引号或边线把原文与作者观点分开。要保留说话者、出处或必要上下文；普通正文不该只为装饰做成引用。",
  quote: "把这句别人的原话单独突出一下，标明是谁说的。",
  lessonPractice: {
    title: "文章要突出一句客户原话，用来说明实际使用经历。怎样处理才不会把它变成装饰或虚构背书？",
    options: [
      {
        id: "sourced-contextual-quote",
        label: "保留原话，并标明经授权的说话者、来源和必要背景",
        correct: true,
        feedback: "引用块负责区分原话与作者观点，来源和上下文让读者能够判断这句话代表什么。",
      },
      {
        id: "anonymous-decoration",
        label: "挑一句听起来有力量的话加引号，不说明是谁或来自哪里",
        correct: false,
        feedback: "排版上像引用不代表内容可核实，缺少来源时读者无法判断是否为真实原话。",
      },
      {
        id: "rewritten-endorsement",
        label: "把客户意思改写得更有说服力，再配一个通用头像和职位",
        correct: false,
        feedback: "改写和虚构身份改变了证据本身，不能继续当作客户原话呈现。",
      },
    ],
    en: {
      title:
        "An article highlights a customer's exact words about their experience. How can it avoid becoming decoration or fabricated endorsement?",
      options: [
        {
          id: "sourced-contextual-quote",
          label:
            "Keep the original words and identify the authorized speaker, source, and necessary context",
          correct: true,
          feedback:
            "A quote separates original speech from the author's view, while source and context let readers judge what it represents.",
        },
        {
          id: "anonymous-decoration",
          label: "Choose a powerful sentence, add quotation marks, and omit who said it or where",
          correct: false,
          feedback:
            "Quotation styling does not make content verifiable. Without a source, readers cannot know whether the words are real.",
        },
        {
          id: "rewritten-endorsement",
          label: "Rewrite the idea to sound stronger and add a generic avatar and job title",
          correct: false,
          feedback:
            "Rewriting and inventing identity changes the evidence, so it can no longer be presented as the customer's exact words.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把这段客户原话做成引用块，保留原文，不擅自润色；显示已授权的姓名、身份、出处和必要上下文。若来源或授权缺失，先标记待确认，不要生成头像、职位或数据补齐。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Present this customer's exact words as a quote without rewriting. Show the authorized name, role, source, and necessary context. If source or permission is missing, mark it for confirmation rather than generating an avatar, title, or metric.",
    },
  },
  references: [
    {
      title: "<blockquote> 块级引用元素",
      title_en: "<blockquote>: The Block Quotation element",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/blockquote",
    },
  ],
  demo: '<blockquote class="catalog-quote">“虚构示例：此处放经核对的原话。”<cite>— 来源名称 · 原文链接 / 日期</cite></blockquote>',
  demoDetail:
    '<blockquote class="catalog-quote">“虚构示例：摘要需保留原意和上下文。”<cite>— 说话者或来源类型 · 取得方式</cite></blockquote>',
  use: [
    {
      t: "<b>文章中的原话</b>：区分作者观点和被引用内容",
      m: "media-quote",
    },
    {
      t: "<b>客户或用户评价</b>：保留授权、说话者和必要背景",
      m: "media-quote",
    },
    {
      t: "<b>原则摘录</b>：链接原文或明确说明内部文档来源",
      m: "media-quote",
    },
  ],
  dont: [
    {
      t: "普通正文全部做成引用，阅读层级会失真",
      m: "media-quote",
      bad: true,
    },
    {
      t: "引用别人观点却不给来源或上下文",
      m: "media-quote",
      bad: true,
    },
    {
      t: "用虚构人物、媒体或评价填充引用块",
      m: "media-quote",
      bad: true,
    },
  ],
  scenes: ["文章内引用", "客户评价", "设计原则摘录"],
  sceneUI: [
    '<article class="catalog-article"><b>如何设计首屏</b><blockquote class="catalog-quote">“虚构示例：这里放经核对的原话。”<cite>— 原文链接 · 发表日期</cite></blockquote></article>',
    '<blockquote class="catalog-quote">“虚构示例：这里放已授权的客户评价。”<cite>— 来源类型 · 授权状态</cite></blockquote>',
    '<blockquote class="catalog-quote">“虚构示例：这里放内部原则摘录。”<cite>— 文档名称 · 版本 / 日期</cite></blockquote>',
  ],
  anatomy: {
    demo: '<blockquote class="catalog-quote"><span class="ap" data-ap="text">“虚构示例：经核对的原话。”</span><span class="ap" data-ap="source"><cite>— 来源链接 · 日期</cite></span></blockquote>',
    parts: [
      {
        key: "text",
        cn: "引用正文",
        en: "Quote text",
        desc: "保持原意，必要时省略但不要曲解",
        desc_en: "Preserve the original meaning; shorten only without distorting it",
      },
      {
        key: "source",
        cn: "来源",
        en: "Source",
        desc: "说明说话者、原始出处、日期或取得方式",
        desc_en: "Name the speaker, original source, date, or retrieval method",
      },
    ],
    demo_en:
      '<blockquote class="catalog-quote"><span class="ap" data-ap="text">“Example only: verified source text.”</span><span class="ap" data-ap="source"><cite>— Source link · date</cite></span></blockquote>',
  },
  variants: [
    {
      cn: "行内引用",
      en: "Inline",
      demo: "<span>原文指出“虚构示例：先说明来源”。</span>",
      when: "只有很短的一小句且出处已在附近说明时",
      when_en: "For a very short quote with a nearby source",
      demo_en: "<span>The source says “Example only: state the source first.”</span>",
    },
    {
      cn: "块级引用",
      en: "Block",
      demo: '<blockquote class="catalog-quote">“虚构示例：可追溯的独立段落。”<cite>— 来源链接</cite></blockquote>',
      when: "独立段落需要被突出时",
      when_en: "When an independent paragraph needs emphasis",
      demo_en:
        '<blockquote class="catalog-quote">“Example only: a traceable paragraph.”<cite>— Source link</cite></blockquote>',
    },
    {
      cn: "带来源",
      en: "With source",
      demo: '<blockquote class="catalog-quote">“虚构示例：先清楚。”<cite>— 文档名称 · 日期</cite></blockquote>',
      when: "文章和案例中的正式引用",
      when_en: "For an article or case-study quote",
      demo_en:
        '<blockquote class="catalog-quote">“Example only: be clear first.”<cite>— Document name · date</cite></blockquote>',
    },
  ],
  en: {
    quote: "Pull out this person's exact words and make it stand out, with their name attached.",
    tagline: "A sourced quotation or excerpt set apart from the surrounding text",
    desc: "Use indentation, quotation marks, or a rule to separate an expert’s words or customer feedback from an author’s view. Keep the speaker, source, or needed context; do not style ordinary text as a quote just for decoration.",
    demo: '<blockquote class="catalog-quote">“Example only: place a verified quotation here.”<cite>— Source name · original link / date</cite></blockquote>',
    demoDetail:
      '<blockquote class="catalog-quote">“Example only: an excerpt must preserve meaning and context.”<cite>— Speaker or source type · retrieval method</cite></blockquote>',
    scenes: ["Article quotation", "Customer feedback", "Design-principle excerpt"],
    sceneUI: [
      '<article class="catalog-article"><b>How to design a Hero</b><blockquote class="catalog-quote">“Example only: put a verified quotation here.”<cite>— Original link · publication date</cite></blockquote></article>',
      '<blockquote class="catalog-quote">“Example only: place authorized customer feedback here.”<cite>— Source type · authorization status</cite></blockquote>',
      '<blockquote class="catalog-quote">“Example only: place an internal-principle excerpt here.”<cite>— Document name · version / date</cite></blockquote>',
    ],
    distinctions: [
      {
        targetId: "typography",
        label: "Typography",
        text: "{c:quote} is sourced or deliberately highlighted original wording. {c:typography} is the overall system of text hierarchy and style.",
      },
    ],
    variants: [
      {
        when: "For a very short quote with a nearby source",
        demo: "<span>The source says “Example only: state the source first.”</span>",
      },
      {
        when: "When an independent paragraph needs emphasis",
        demo: '<blockquote class="catalog-quote">“Example only: a traceable paragraph.”<cite>— Source link</cite></blockquote>',
      },
      {
        when: "For an article or case-study quote",
        demo: '<blockquote class="catalog-quote">“Example only: be clear first.”<cite>— Document name · date</cite></blockquote>',
      },
    ],
    use: [
      {
        t: "A direct quote in an article",
        m: "media-quote",
      },
      {
        t: "Authorized customer feedback",
        m: "media-quote",
      },
      {
        t: "A sourced principle excerpt",
        m: "media-quote",
      },
    ],
    dont: [
      {
        t: "Every paragraph styled as a quote",
        m: "media-quote",
        bad: true,
      },
      {
        t: "Someone else’s view with no source or context",
        m: "media-quote",
        bad: true,
      },
      {
        t: "A fictional person, publication, or review",
        m: "media-quote",
        bad: true,
      },
    ],
  },
  sceneUI_en: [
    '<article class="catalog-article"><b>How to design a Hero</b><blockquote class="catalog-quote">“Example only: put a verified quotation here.”<cite>— Original link · publication date</cite></blockquote></article>',
    '<blockquote class="catalog-quote">“Example only: place authorized customer feedback here.”<cite>— Source type · authorization status</cite></blockquote>',
    '<blockquote class="catalog-quote">“Example only: place an internal-principle excerpt here.”<cite>— Document name · version / date</cite></blockquote>',
  ],
});
