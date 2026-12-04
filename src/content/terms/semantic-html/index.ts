import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "semantic-html",
  name: "Semantic HTML",
  cn: "语义化标签与标题层级",
  cat: "网页基础",
  aliases: ["语义化标签", "Semantic HTML", "标题层级"],
  tagline: "用有含义的 HTML 标签和标题级别，标明内容在文档里的角色与从属关系",
  desc: "AI 把页面标题都写成 div，只把字号调大；看起来有层级，但屏幕阅读器读不出结构。用标题标签组织章节、nav 表示导航、ul 表示列表，结构和样式才分开。字号只是外观，不会代替结构；HTML 允许一个页面有多个 H1，标题级别应反映内容从属关系。",
  quote: "SEO 检查说我页面缺少 H1，什么意思？",
  references: [
    {
      title: "HTML 标准：章节与标题",
      title_en: "HTML Standard: Sections",
      source: "WHATWG",
      url: "https://html.spec.whatwg.org/dev/sections.html",
    },
  ],
  learning: {
    assumes: "见过页面大纲或 SEO 检查提示，或听说过标题层级。",
    outcome: "能检查标题标签是否表达页面内容的层级，并判断多个 H1 是否真能说明结构。",
  },
  distinctions: [
    {
      label: "视觉层级",
      text: "视觉层级靠字号大小表达重要程度，只是看起来大；标题层级用标签标明结构，机器可读。",
    },
    {
      label: "页面标题标签",
      text: "页面标题只指定浏览器标签上显示的文字；H1 是页面正文里的大标题，两者位置不同。",
    },
  ],
  lessonPractice: {
    title: "一个页面出现两个 H1，应该马上删掉一个吗？",
    options: [
      {
        id: "one-h1-order",
        label: "不能只凭数量判错；检查它们代表的内容和标题层级是否清楚",
        correct: true,
        feedback:
          "对。HTML 允许多个 H1；应检查它们是否对应页面中各自的主要内容，并让后续标题体现清楚的从属关系。",
      },
      {
        id: "style-only",
        label: "只要字号大小看起来对，用哪个标签都行",
        correct: false,
        feedback: "标签决定结构语义；字号只是外观，机器按标签读大纲。",
      },
      {
        id: "h1-biggest",
        label: "把 H1 用在字号最大的任何文字上",
        correct: false,
        feedback: "H1 是页面主标题的角色标记，不是“最大字号”的样式开关。",
      },
    ],
    en: {
      title: "A page has two H1s. Should one be removed right away?",
      options: [
        {
          id: "one-h1-order",
          label:
            "Do not judge by the count alone; check that the headings and their levels express a clear outline",
          correct: true,
          feedback:
            "Correct. HTML allows multiple H1s; check whether each marks its own main content and whether later headings show their nesting clearly.",
        },
        {
          id: "style-only",
          label: "As long as font sizes look right, any tag works",
          correct: false,
          feedback:
            "Tags carry structural meaning; font size only changes appearance. Assistive technology can navigate through heading tags.",
        },
        {
          id: "h1-biggest",
          label: "Use H1 on whatever text has the largest font size",
          correct: false,
          feedback:
            "H1 marks the role of the page's main heading; it is not a style switch for the biggest font.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请按页面内容检查标题结构。不要仅凭多个 H1 就判错；确认各级标题能表达清楚的从属关系，再用大纲视图核对结构，并告诉我每个标题对应哪一节。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Review this page's heading structure against its content. Do not treat multiple H1s as an error by themselves; make sure each heading level shows a clear parent-child relationship. Then use an outline view to confirm the structure and tell me which sections each heading introduces.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="ai-card-visual ai-card-semantic">\n    <div class="aic-sem-outline">\n      <span class="h1">H1 · 页面主标题</span>\n      <span class="h2">H2 · 小节</span>\n      <span class="h3">H3 · 子节</span>\n    </div>\n    <div class="aic-foot">层级递进表达从属关系</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "页面的标题层级：点一段看它是什么标签",
      visualKind: "semantic-html",
    },
    {
      type: "plain-explanation",
      title: "标题层级为什么有顺序",
      items: [
        {
          title: "H1 的数量要看页面内容",
          text: "HTML 允许多个 H1；检查每个 H1 是否标记一组独立的主要内容，不要只按数量决定删改。",
        },
        {
          title: "层级按顺序递进",
          text: "H1→H2→H3 可表达逐层从属；不必要地跳过层级会让大纲更难理解，但它本身不是 HTML 语法错误。",
        },
        {
          title: "机器和人都读它",
          text: "屏幕阅读器可按标题浏览内容；字号大小只影响外观，不能代替标题结构。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "“字号最大”不等于“层级最高”：标题标签表达结构，视觉大小是样式。H1 可以有多个；重点是标题能否准确组织页面内容。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["seo", "accessibility", "html"],
    },
  ],
  en: {
    quote: "The SEO check says my page is missing an H1. What does that mean?",
    tagline:
      "HTML tags and heading levels that mark each part's role and structure in the document",
    desc: "AI builds a page from divs and only makes the headings bigger; it looks hierarchical, but screen readers cannot read the structure. Heading tags organize sections, nav marks navigation, and ul marks lists, so structure and styling stay separate. Font size is visual styling, not structure. HTML allows multiple H1 elements; heading levels should reflect the content hierarchy.",
    learning: {
      assumes: "You have seen page outlines or SEO check messages, or heard of heading levels.",
      outcome:
        "You can check whether heading tags reflect the page content hierarchy, including whether multiple H1s make sense.",
    },
    distinctions: [
      {
        label: "Visual hierarchy",
        text: "Visual hierarchy expresses importance through font size and only looks big; heading levels mark structure with tags and are machine-readable.",
      },
      {
        label: "Page title tag",
        text: "The page title only sets the text shown on the browser tab; the H1 is the main heading in the page body—different positions.",
      },
    ],
    lessonPractice: {
      title: "A page has two H1s. Should one be removed right away?",
      options: [
        {
          id: "one-h1-order",
          label:
            "Do not judge by the count alone; check that the headings and their levels express a clear outline",
          correct: true,
          feedback:
            "Correct. HTML allows multiple H1s; check whether each marks its own main content and whether later headings show their nesting clearly.",
        },
        {
          id: "style-only",
          label: "As long as font sizes look right, any tag works",
          correct: false,
          feedback:
            "Tags carry structural meaning; font size only changes appearance. Assistive technology can navigate through heading tags.",
        },
        {
          id: "h1-biggest",
          label: "Use H1 on whatever text has the largest font size",
          correct: false,
          feedback:
            "H1 marks the role of the page's main heading; it is not a style switch for the biggest font.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Review this page's heading structure against its content. Do not treat multiple H1s as an error by themselves; make sure each heading level shows a clear parent-child relationship. Then use an outline view to confirm the structure and tell me which sections each heading introduces.",
    },
    demo: '\n  <div class="ai-card-visual ai-card-semantic">\n    <div class="aic-sem-outline">\n      <span class="h1">H1 · Page main heading</span>\n      <span class="h2">H2 · Section</span>\n      <span class="h3">H3 · Subsection</span>\n    </div>\n    <div class="aic-foot">Descending levels express hierarchy</div>\n  </div>',
    modules: [
      {
        type: "concept-visual",
        title: "A page's heading levels: click a section to see its tag",
        visualKind: "semantic-html",
      },
      {
        type: "plain-explanation",
        title: "Why heading levels have an order",
        items: [
          {
            title: "Use H1 according to the content",
            text: "HTML allows multiple H1s; check whether each marks a distinct main section instead of deleting one just because of the count.",
          },
          {
            title: "Levels descend in order",
            text: "H1→H2→H3 can express nested sections; skipping a level unnecessarily can make the outline harder to follow, but is not an HTML syntax error by itself.",
          },
          {
            title: "Machines and people read it",
            text: "Screen readers can navigate by headings; font size only affects appearance and cannot replace heading structure.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Biggest font size does not mean highest level: heading tags express structure, visual size is styling. Multiple H1s are allowed; the headings should still organize the page clearly.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["seo", "accessibility", "html"],
      },
    ],
  },
  prerequisites: ["html"],
});
