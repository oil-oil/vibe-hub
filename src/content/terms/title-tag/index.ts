import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "title-tag",
  name: "Title Tag",
  cn: "页面标题",
  cat: "网页基础",
  aliases: ["title 元素", "HTML title", "浏览器标题"],
  tagline: "HTML 文档用来标识当前页面的标题",
  desc: "浏览器会把它显示在标签页和窗口标题中，搜索系统也可能参考它生成结果标题。它应准确区分当前页面，但不能把页面里的 H1 或搜索结果文案当成同一个字段。",
  quote: "每个商品详情页的浏览器标签都显示对应商品名，同时保留页面里的 H1。",
  references: [
    {
      title: "title 元素",
      title_en: "The title element",
      source: "WHATWG HTML Standard",
      url: "https://html.spec.whatwg.org/multipage/semantics.html#the-title-element",
    },
    {
      title: "<title>：文档标题元素",
      title_en: "<title>: The Document Title element",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/title",
    },
    {
      title: "Google 搜索结果标题链接",
      title_en: "Google title links",
      source: "Google Search Central",
      url: "https://developers.google.com/search/docs/appearance/title-link",
    },
  ],
  learning: {
    assumes: "见过浏览器标签页标题，也见过页面正文里的大标题。",
    outcome: "能判断页面标题是否来自当前页面内容，并区分 title、H1 与搜索结果可能显示的标题。",
  },
  lessonPractice: {
    title:
      "两个商品详情页共用“商品详情”这个标签标题，用户切换页面时分不清。浏览器标签页标题应该怎么写？",
    options: [
      {
        id: "unique-page-title",
        label: "让每个页面的 title 包含对应商品名，并保留页面里的 H1",
        correct: true,
        feedback: "对。title 负责浏览器文档标识，商品名能帮助区分页面；H1 仍负责页面正文层级。",
      },
      {
        id: "change-only-h1",
        label: "只把页面 H1 改成商品名，不修改 head 里的 title",
        correct: false,
        feedback: "H1 的变化不会自动证明浏览器标签页的 title 已经按页面更新。",
      },
      {
        id: "promise-search-copy",
        label: "只调整 title 的关键词，保证搜索结果一定原样显示",
        correct: false,
        feedback: "搜索系统可能参考 title，但不保证原样采用；当前页面首先要解决标签页识别问题。",
      },
    ],
    en: {
      title:
        "Two product pages share the tab title Product details, so people cannot tell them apart. How should it change?",
      options: [
        {
          id: "unique-page-title",
          label: "Include the matching product name in each page's title and keep the page H1",
          correct: true,
          feedback:
            "Correct. The title identifies the document in the browser, while the product name distinguishes pages and the H1 keeps its content hierarchy.",
        },
        {
          id: "change-only-h1",
          label: "Change only the page H1 and leave the title in the head unchanged",
          correct: false,
          feedback: "Changing the H1 does not prove that the browser tab title updates per page.",
        },
        {
          id: "promise-search-copy",
          label: "Only tune title keywords and promise that search will always copy them exactly",
          correct: false,
          feedback:
            "Search systems may use the title but are not required to copy it exactly; first solve page identification in the tab.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请让每个商品详情页生成包含商品名的独立 title，保留页面 H1 不变。切换两个商品后检查浏览器标签标题确实变化；不要承诺搜索结果会原样显示 title。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Give each product detail page a distinct title that includes the product name, while keeping the page H1. Switch between two products and verify that the browser tab changes; do not promise that search results will copy the title exactly.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-title-tag-card"><div class="wf-browser-tab"><i>◇</i><span>VibeHub · 蓝色马克杯</span></div><div class="wf-page-heading">蓝色马克杯</div><small>title 标识当前文档</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "页面标题被谁看见",
      visualKind: "title-tag",
    },
    {
      type: "plain-explanation",
      title: "title 与页面正文怎样分工",
      items: [
        {
          title: "它首先服务浏览器标签",
          text: "title 写在文档头部，浏览器使用它标识当前文档。详情页应包含能区分对象的名称，而不是所有页面都写同一个通用标题。",
        },
        {
          title: "搜索结果不是固定回显",
          text: "搜索系统可能参考 title、正文或其他信号生成结果标题，因此应验收浏览器标签与页面源码；不要把搜索结果原样显示当作必然结果。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "它不等于 H1 或搜索标题",
      text: "{c:title-tag} 是文档头部的页面标题；{c:html} 里的 H1 是正文层级标题；搜索系统展示的标题可能参考二者但可以重写。修改 H1 不会自动修改 title。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["page-metadata", "seo"],
    },
  ],
  distinctions: [
    {
      targetId: "page-metadata",
      label: "页面元数据",
      text: "{c:title-tag} 是页面元数据中的一个具体字段，主要标识当前文档；{c:page-metadata} 还包括会被不同平台读取的其他 head 信息。",
    },
    {
      targetId: "html",
      label: "HTML",
      text: "{c:title-tag} 是 HTML 文档中的标题字段；{c:html} 是描述网页结构的整体标记语言。",
    },
  ],
  prerequisites: ["html"],
  en: {
    quote:
      "Give every product detail page a tab title containing its product name, while keeping the H1 in the page.",
    tagline: "The HTML title that identifies the current document",
    desc: "The browser uses it in a tab or window title, and a search system may use it when generating a result title. It should distinguish the current page, but the page H1 and a search result title are not the same field.",
    learning: {
      assumes: "You have seen a browser tab title and a large heading inside a page.",
      outcome:
        "You can tell whether a title identifies the current page and distinguish the title element, H1, and a search result title that may be rewritten.",
    },
    lessonPractice: {
      title:
        "Two product pages share the tab title Product details, so people cannot tell them apart. How should it change?",
      options: [
        {
          id: "unique-page-title",
          label: "Include the matching product name in each page's title and keep the page H1",
          correct: true,
          feedback:
            "Correct. The title identifies the document in the browser, while the product name distinguishes pages and the H1 keeps its content hierarchy.",
        },
        {
          id: "change-only-h1",
          label: "Change only the page H1 and leave the title in the head unchanged",
          correct: false,
          feedback: "Changing the H1 does not prove that the browser tab title updates per page.",
        },
        {
          id: "promise-search-copy",
          label: "Only tune title keywords and promise that search will always copy them exactly",
          correct: false,
          feedback:
            "Search systems may use the title but are not required to copy it exactly; first solve page identification in the tab.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Give each product detail page a distinct title that includes the product name, while keeping the page H1. Switch between two products and verify that the browser tab changes; do not promise that search results will copy the title exactly.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Who sees the page title",
        visualKind: "title-tag",
      },
      {
        type: "plain-explanation",
        title: "How the title and page content divide the job",
        items: [
          {
            title: "It first serves the browser tab",
            text: "The title lives in the document head and identifies the current document in the browser. A detail page should include a name that distinguishes the object rather than reuse one generic title everywhere.",
          },
          {
            title: "Search results are not a fixed echo",
            text: "A search system may use the title, page text, or other signals to generate a result title. Verify the browser tab and source metadata; do not treat exact search echoing as guaranteed.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "It is not the H1 or search title",
        text: "{c:title-tag} is the document title in the head; an H1 in {c:html} is a content heading; a search system may use either but can rewrite its result title. Changing the H1 does not automatically change the title element.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["page-metadata", "seo"],
      },
    ],
    distinctions: [
      {
        targetId: "page-metadata",
        label: "Page metadata",
        text: "{c:title-tag} is one concrete page-metadata field that mainly identifies the document; {c:page-metadata} also covers other head information read by different platforms.",
      },
      {
        targetId: "html",
        label: "HTML",
        text: "{c:title-tag} is a title field inside an HTML document; {c:html} is the whole markup language used to describe web structure.",
      },
    ],
    demo: '<div class="wf-card wf-title-tag-card"><div class="wf-browser-tab"><i>◇</i><span>VibeHub · Blue mug</span></div><div class="wf-page-heading">Blue mug</div><small>title identifies this document</small></div>',
  },
});
