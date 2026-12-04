import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "xml-sitemap",
  name: "XML Sitemap",
  cn: "XML 站点地图",
  cat: "上线与排错",
  aliases: ["sitemap.xml", "XML 网站地图"],
  tagline: "用机器可读的 XML 文件列出希望爬虫发现的重要 URL",
  desc: "例如新文章还没有内部链接时，可以在 sitemap.xml 中列出它的完整地址，让爬虫更容易发现并请求页面。它是给机器读取的 URL 清单，不是给访客浏览的网站导航，也不保证页面一定被收录或排名。",
  quote: "新文章已经上线但还没有多少内部链接，帮我生成只包含有效主地址的 sitemap.xml。",
  references: [
    {
      title: "Sitemaps 概览",
      title_en: "Build and Submit a Sitemap",
      source: "Google Search Central",
      url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview",
    },
    {
      title: "Sitemaps XML 格式协议",
      title_en: "Sitemaps XML format",
      source: "sitemaps.org",
      url: "https://www.sitemaps.org/protocol.html",
    },
    {
      title: "创建并提交 Sitemap",
      title_en: "Build and Submit a Sitemap",
      source: "Google Search Central",
      url: "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap",
    },
  ],
  learning: {
    assumes: "知道网页可以通过 URL 打开，也听过搜索引擎会抓取和收录页面。",
    outcome: "能判断 sitemap.xml 应列哪些可访问的规范 URL，并区分发现、抓取、收录和网站信息架构。",
  },
  lessonPractice: {
    title: "sitemap.xml 里列出了一条已经返回 404 的文章地址。应该怎样处理？",
    options: [
      {
        id: "fix-or-remove",
        label: "修复文章地址或从 sitemap 中移除它，再验证清单里的 URL 都能访问",
        correct: true,
        feedback:
          "对。Sitemap 应帮助爬虫找到重要且可访问的 URL，不能靠列出错误地址把不存在的页面变出来。",
      },
      {
        id: "keep-for-discovery",
        label: "保留这条地址，因为爬虫看到它后就会自动创建或收录文章",
        correct: false,
        feedback:
          "Sitemap 只提供发现线索，不创建资源，也不保证收录；404 地址反而给抓取带来错误信号。",
      },
      {
        id: "replace-with-navigation",
        label: "把它换成一个给访客看的文章目录页面，并把目录层级写完整",
        correct: false,
        feedback:
          "可见目录是信息架构或网站导航，不是 XML Sitemap 的替代物；这里仍要处理机器清单中的错误 URL。",
      },
    ],
    en: {
      title:
        "An entry in sitemap.xml points to an article URL that returns 404. What should you do?",
      options: [
        {
          id: "fix-or-remove",
          label:
            "Fix the article URL or remove it from the sitemap, then verify every listed URL is reachable",
          correct: true,
          feedback:
            "Correct. A sitemap should help crawlers find important reachable URLs; listing a broken address cannot create the missing page.",
        },
        {
          id: "keep-for-discovery",
          label: "Keep it because a crawler will create or index the article after seeing the URL",
          correct: false,
          feedback:
            "A sitemap is a discovery hint, not a resource creator or an indexing guarantee. A 404 entry instead gives crawling an error signal.",
        },
        {
          id: "replace-with-navigation",
          label:
            "Replace it with a visitor-facing article directory and write out the full navigation hierarchy",
          correct: false,
          feedback:
            "A visible directory is information architecture or site navigation, not a replacement for an XML sitemap. The broken machine URL still needs handling.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请生成 sitemap.xml，只放入希望爬虫发现、使用完整规范 URL 且能正常访问的重要页面。生成后校验 XML 格式，并逐个请求清单里的地址；报告哪些 URL 返回成功，哪些需要修复。不要把 Sitemap 说成收录或排名保证。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Generate sitemap.xml with only important pages that you want crawlers to discover, using full canonical URLs that are reachable. Validate the XML and request every listed address; report which URLs succeed and which need fixing. Do not describe a sitemap as an indexing or ranking guarantee.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-xml-sitemap-card"><div class="wf-file"><b>sitemap.xml</b><span>机器可读的 URL 清单</span></div><div class="wf-url-list"><code>https://example.com/</code><code>https://example.com/articles/new</code><code>https://example.com/about</code></div><div class="wf-crawler"><span>爬虫</span><i>→ 请求清单中的 URL</i><b>200 / 可访问</b></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "文件里的一行 URL 怎样进入爬虫请求",
      visualKind: "xml-sitemap",
    },
    {
      type: "plain-explanation",
      title: "XML Sitemap 负责哪一步",
      items: [
        {
          title: "列出想让系统发现的地址",
          text: "Sitemap 用 XML 组织完整 URL，适合列出网站希望爬虫发现的重要页面。清单里的地址应真实存在、能访问，并与页面选择的规范地址一致。",
        },
        {
          title: "发现之后仍要请求和判断",
          text: "爬虫读取清单后还会请求页面，检查能否访问并决定是否继续处理。Sitemap 增加发现机会，不替页面提供内容，也不替搜索系统做收录和排名决定。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "XML Sitemap 是给爬虫读取的机器文件；信息架构里的 sitemap 或网站导航是给人理解页面层级的可见结构。它也不是权限控制：公开列出一个 URL 不会授予访问权，未列出也不等于禁止访问。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["seo", "robots-txt"],
    },
  ],
  en: {
    quote:
      "The new article is live but has few internal links. Generate a sitemap.xml containing only valid canonical URLs.",
    tagline: "List important canonical URLs in a machine-readable XML file for crawler discovery",
    desc: "When a new article has few internal links, listing its full address in sitemap.xml can help crawlers discover and request it. It is a machine-readable URL list, not visitor-facing site navigation, and it does not guarantee indexing or ranking.",
    demo: '<div class="wf-card wf-xml-sitemap-card"><div class="wf-file"><b>sitemap.xml</b><span>machine-readable URL list</span></div><div class="wf-url-list"><code>https://example.com/</code><code>https://example.com/articles/new</code><code>https://example.com/about</code></div><div class="wf-crawler"><span>crawler</span><i>→ requests listed URLs</i><b>200 / reachable</b></div></div>',
    learning: {
      assumes:
        "You know that a web page opens through a URL and have heard that search systems crawl and index pages.",
      outcome:
        "You can decide which reachable canonical URLs belong in sitemap.xml and distinguish discovery, crawling, indexing, and site information architecture.",
    },
    lessonPractice: {
      title:
        "An entry in sitemap.xml points to an article URL that returns 404. What should you do?",
      options: [
        {
          id: "fix-or-remove",
          label:
            "Fix the article URL or remove it from the sitemap, then verify every listed URL is reachable",
          correct: true,
          feedback:
            "Correct. A sitemap should help crawlers find important reachable URLs; listing a broken address cannot create the missing page.",
        },
        {
          id: "keep-for-discovery",
          label: "Keep it because a crawler will create or index the article after seeing the URL",
          correct: false,
          feedback:
            "A sitemap is a discovery hint, not a resource creator or an indexing guarantee. A 404 entry instead gives crawling an error signal.",
        },
        {
          id: "replace-with-navigation",
          label:
            "Replace it with a visitor-facing article directory and write out the full navigation hierarchy",
          correct: false,
          feedback:
            "A visible directory is information architecture or site navigation, not a replacement for an XML sitemap. The broken machine URL still needs handling.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Generate sitemap.xml with only important pages that you want crawlers to discover, using full canonical URLs that are reachable. Validate the XML and request every listed address; report which URLs succeed and which need fixing. Do not describe a sitemap as an indexing or ranking guarantee.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How one URL in the file becomes a crawler request",
        visualKind: "xml-sitemap",
      },
      {
        type: "plain-explanation",
        title: "Which step an XML sitemap supports",
        items: [
          {
            title: "List the addresses you want systems to discover",
            text: "A sitemap organizes full URLs in XML for important pages you want crawlers to discover. Each address should exist, be reachable, and match the page's chosen canonical address.",
          },
          {
            title: "Discovery is followed by requests and decisions",
            text: "After reading the list, a crawler still requests each page, checks access, and decides what to process. A sitemap improves discovery; it does not provide content or decide indexing and ranking.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "An XML sitemap is a machine file for crawlers. An information-architecture sitemap or site navigation is a visible structure for people. It is not access control: listing a URL grants no permission, and omitting one does not block access.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["seo", "robots-txt"],
      },
    ],
  },
  prerequisites: ["seo", "url", "web-hosting"],
});
