import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "seo",
  name: "SEO",
  cn: "SEO",
  cat: "上线与排错",
  quote: "帮我把这篇产品说明的标题、正文层级和链接改清楚，让搜索引擎和读者都看得懂。",
  tagline: "SEO 是帮助搜索引擎理解、发现和呈现网页内容的一组持续优化工作。",
  desc: "例如一篇真实回答用户问题的帮助文章，用清楚的标题、正文结构和可访问链接，更容易被搜索系统正确理解；商品页也要让内容和链接可被访问。SEO 提高被理解和展示的基础条件，不承诺某个关键词一定排第几名。",
  references: [
    {
      title: "SEO 入门指南",
      title_en: "SEO Starter Guide",
      source: "Google Search Central",
      url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    },
  ],
  learning: {
    assumes: "用搜索引擎找过问题答案，或发布过别人需要通过链接找到的页面。",
    outcome: "能要求页面提供真实、结构清楚且可访问的内容，并区分 SEO 基础工作与排名承诺。",
  },
  lessonPractice: {
    title: "旧帮助页改版后要保留原链接带来的访问者。哪个做法更合适？",
    options: [
      {
        id: "redirect-old",
        label: "把旧 URL 重定向到内容真正对应的新页面，并检查新旧链接访问结果",
        correct: true,
        feedback: "对。访问者和搜索系统都会被带到相关的新内容，旧地址不会直接变成死路。",
      },
      {
        id: "delete-old",
        label: "直接删除旧页，不做任何处理，让搜索引擎下次自己更新",
        correct: false,
        feedback: "旧链接的读者会得到错误页，相关信号和可用性都会受影响。",
      },
      {
        id: "unrelated-home",
        label: "把所有旧页都跳到首页，不管原来讲什么",
        correct: false,
        feedback: "首页未必回答原链接的需求。重定向应尽量对应真实替代内容。",
      },
    ],
    en: {
      title:
        "After an old help page is redesigned, visitors from its existing link still need a destination. What approach fits best?",
      options: [
        {
          id: "redirect-old",
          label:
            "Redirect the old URL to the new page that truly corresponds to its content, then check both old and new link behavior",
          correct: true,
          feedback:
            "Correct. Visitors and search systems reach relevant replacement content instead of a dead end.",
        },
        {
          id: "delete-old",
          label: "Delete the old page with no handling and let search engines update later",
          correct: false,
          feedback:
            "People following old links get an error page, harming usability and related signals.",
        },
        {
          id: "unrelated-home",
          label: "Send every old page to the homepage regardless of what it covered",
          correct: false,
          feedback:
            "The home page may not answer the need expressed by the old link. Redirects should match real replacement content when possible.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查这篇帮助文章的 SEO 基础：标题是否准确回答问题、正文层级是否清楚、关键内容和链接能否正常访问。不要承诺排名；改完后用普通浏览器打开页面，并检查旧链接是否到达对应内容。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Check the SEO fundamentals of this help article: whether its title accurately answers the problem, headings are clear, and key content and links are accessible. Do not promise rankings. Afterward, open it in a normal browser and check that old links reach corresponding content.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="foundation-card-visual fc-seo">\n    <article><small>/help/refunds</small><b>退款流程怎么走</b><span>确认条件、提交申请、查看进度</span></article>\n    <div class="fc-seo-result"><small>搜索：退款进度</small><a>退款流程怎么走 · VibeHub</a><code>200 · 可访问页面</code></div>\n    <div class="fc-foot">内容可发现 ≠ 保证排名</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "一篇帮助文章怎样被读者和搜索系统理解",
      visualKind: "seo",
    },
    {
      type: "plain-explanation",
      title: "SEO 改善哪些基础条件",
      items: [
        {
          title: "内容先回答真实问题",
          text: "页面应提供有用、准确的内容，标题和正文告诉读者与搜索系统这页在解决什么；复制关键词或空泛宣传不能代替答案。",
        },
        {
          title: "爬虫通过链接和 HTML 阅读页面",
          text: "搜索引擎通过爬虫沿着链接发现页面，读取页面的 title、meta description、标题层级和图片 alt。若纯靠 JS 渲染且初始 HTML 为空，爬虫可能抓不到内容。",
        },
        {
          title: "AI 生成的页面通常需要补齐 SEO 细节",
          text: "AI 常遗漏独有标题与描述、合理的 h1-h3 层级、图片 alt 文本以及 article/nav/main 等语义标签。上线前需要检查并补全这些基础。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "SEO 不是购买排名，也不是只改几个关键词。搜索结果会受查询意图、竞争、质量和系统判断等多种因素影响；清楚内容和技术可访问性是必要工作，却不能保证流量或名次。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["redirect", "responsive-design"],
    },
  ],
  en: {
    quote:
      "Help me clarify this product article's title, body hierarchy, and links so both readers and search engines can understand it.",
    tagline:
      "SEO is ongoing work that helps search engines understand, discover, and present web content.",
    desc: "A help article that truly answers a question with clear headings, body structure, and reachable links is easier for search systems to understand; product pages also need accessible content and links. SEO improves the conditions for understanding and presentation, not a guarantee of a particular keyword rank.",
    learning: {
      assumes:
        "You have used a search engine to find an answer or published a page others need to find through a link.",
      outcome:
        "You can ask for real, clearly structured, accessible content and distinguish SEO fundamentals from a ranking promise.",
    },
    lessonPractice: {
      title:
        "After an old help page is redesigned, visitors from its existing link still need a destination. What approach fits best?",
      options: [
        {
          id: "redirect-old",
          label:
            "Redirect the old URL to the new page that truly corresponds to its content, then check both old and new link behavior",
          correct: true,
          feedback:
            "Correct. Visitors and search systems reach relevant replacement content instead of a dead end.",
        },
        {
          id: "delete-old",
          label: "Delete the old page with no handling and let search engines update later",
          correct: false,
          feedback:
            "People following old links get an error page, harming usability and related signals.",
        },
        {
          id: "unrelated-home",
          label: "Send every old page to the homepage regardless of what it covered",
          correct: false,
          feedback:
            "The home page may not answer the need expressed by the old link. Redirects should match real replacement content when possible.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Check the SEO fundamentals of this help article: whether its title accurately answers the problem, headings are clear, and key content and links are accessible. Do not promise rankings. Afterward, open it in a normal browser and check that old links reach corresponding content.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How a help article becomes understandable to people and search systems",
        visualKind: "seo",
      },
      {
        type: "plain-explanation",
        title: "Which foundations SEO improves",
        items: [
          {
            title: "Content answers a real question first",
            text: "A page needs useful, accurate content. Its title and sections tell people and search systems what it solves; keyword stuffing or vague promotion cannot replace an answer.",
          },
          {
            title: "Crawlers read pages through links and HTML",
            text: "Search engines follow links to discover pages and read title, meta description, heading structure, and image alt attributes. Pure client-rendered apps with empty initial HTML may hide content from crawlers.",
          },
          {
            title: "AI-generated pages often need SEO polish",
            text: "AI often misses unique titles and meta descriptions, single-h1 hierarchy, image alt text, and semantic HTML (article, nav, main). Check and fix these basics before launching.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "SEO is neither buying rank nor changing a few keywords. Results depend on query intent, competition, quality, and system judgment among other factors. Clear content and technical accessibility are necessary work but cannot promise traffic or position.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["redirect", "responsive-design"],
      },
    ],
    demo: '\n  <div class="foundation-card-visual fc-seo">\n    <article><small>/help/refunds</small><b>How refunds work</b><span>Check eligibility, submit, track status</span></article>\n    <div class="fc-seo-result"><small>Search: refund status</small><a>How refunds work · VibeHub</a><code>200 · reachable page</code></div>\n    <div class="fc-foot">Discoverable content ≠ guaranteed ranking</div>\n  </div>',
  },
  aliases: ["搜索引擎优化", "Search Engine Optimization"],
  prerequisites: ["html", "url", "deployment"],
});
