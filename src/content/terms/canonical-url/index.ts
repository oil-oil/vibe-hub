import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "canonical-url",
  name: "Canonical URL",
  cn: "规范网址",
  cat: "上线与排错",
  aliases: ["规范 URL", "rel=canonical"],
  tagline: "在多个相同或相近页面中声明更希望被当作代表版本的 URL",
  desc: "同一商品带广告参数的多个地址可以都能打开，但页面 head 中可声明一个无参数的代表 URL，并让 Sitemap 也列它。Canonical 通常只是给搜索系统的提示，不会把用户地址栏自动跳走；需要迁移访问时应使用重定向。",
  quote:
    "商品的广告参数地址仍要能打开，但请把无参数地址声明成规范 URL，并让 Sitemap 使用同一个地址。",
  references: [
    {
      title: "如何指定规范网址",
      title_en: "How to specify a canonical URL",
      source: "Google Search Central",
      url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
    },
    {
      title: "Canonical Link Relation",
      title_en: "Canonical Link Relation",
      source: "RFC Editor",
      url: "https://www.rfc-editor.org/rfc/rfc6596.html",
    },
    {
      title: "HTML link rel 属性",
      title_en: "HTML link rel attribute",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel",
    },
  ],
  learning: {
    assumes: "见过带查询参数的商品或文章 URL，也知道页面可以在 head 中放链接信息。",
    outcome: "能判断哪个 URL 应作为代表版本，并区分 canonical 提示和会改变地址栏的重定向。",
  },
  lessonPractice: {
    title: "旧商品地址还需要让用户自动到新地址，不能继续停留在旧地址。应该使用什么？",
    options: [
      {
        id: "use-redirect",
        label: "配置从旧地址到新地址的重定向，并检查地址栏已经改变",
        correct: true,
        feedback:
          "对。用户必须被带到新地址时，需要重定向并验证最终 URL；canonical 本身通常不会改变地址栏。",
      },
      {
        id: "add-canonical-only",
        label: "只在旧页面 head 里加入指向新地址的 canonical",
        correct: false,
        feedback:
          "Canonical 是代表版本提示，旧地址通常仍可访问；它不能单独满足自动迁移访问的要求。",
      },
      {
        id: "remove-old-url",
        label: "删除旧页面并让它显示一个找不到页面",
        correct: false,
        feedback: "删除旧地址会造成 404，既没有把用户送到新内容，也没有保留旧链接的迁移关系。",
      },
    ],
    en: {
      title:
        "Visitors must automatically reach the new product URL instead of staying on the old one. What should be used?",
      options: [
        {
          id: "use-redirect",
          label:
            "Configure a redirect from the old URL to the new one and check that the address bar changes",
          correct: true,
          feedback:
            "Correct. When visitors must reach a new address, use and verify a redirect; a canonical hint normally does not change the address bar.",
        },
        {
          id: "add-canonical-only",
          label: "Add only a canonical link to the new URL in the old page head",
          correct: false,
          feedback:
            "A canonical is a preferred-version hint, and the old URL usually remains accessible. It does not by itself migrate visitors.",
        },
        {
          id: "remove-old-url",
          label: "Delete the old page and let it show a not-found page",
          correct: false,
          feedback:
            "Deleting the old URL creates a 404 without sending visitors to the new content or preserving a migration relationship.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请让商品参数页的 head 声明无参数主地址为 canonical，并让 sitemap.xml 只列这个主地址。逐个检查参数页的 canonical、Sitemap 清单和浏览器地址栏，确认参数页不会因为 canonical 自动跳转。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Set the no-parameter product URL as the canonical in the head of parameterized pages, and list only that main URL in sitemap.xml. Check each page's canonical, the sitemap list, and the browser address bar to confirm that canonical does not automatically redirect the parameterized page.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-canonical-url-card"><div class="wf-url-group"><span><code>/products/tea?campaign=spring</code><small>仍可访问</small></span><span><code>/products/tea?ref=mail</code><small>仍可访问</small></span></div><div class="wf-canonical-link"><i>rel="canonical"</i><b>→ /products/tea</b></div><div class="wf-address-result"><span>地址栏不变</span><strong>代表版本：/products/tea</strong></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "多个近似地址怎样汇聚到一个代表版本",
      visualKind: "canonical-url",
    },
    {
      type: "plain-explanation",
      title: "Canonical URL 怎样发挥作用",
      items: [
        {
          title: "页面声明自己偏好的代表地址",
          text: "带参数或其他重复入口的页面可以在 head 中通过 rel=canonical 指向更希望被识别的 URL；这是给搜索系统的规范化提示。",
        },
        {
          title: "访问地址和代表地址可以暂时不同",
          text: "用户仍可能打开带参数的当前 URL，地址栏通常不会因为 canonical 自动改变；Sitemap 也应与选定的代表版本保持一致。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Canonical 是告诉搜索系统哪个 URL 更像代表版本的提示；Redirect 是把访问从旧 URL 带到新 URL 的机制。前者通常不改地址栏，也不是强制命令；需要用户离开旧地址时，应配置重定向。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["url", "redirect", "xml-sitemap"],
    },
  ],
  en: {
    quote:
      "Keep the product's campaign URLs accessible, but declare the parameter-free URL as canonical and use it in the sitemap.",
    tagline: "A preferred representative URL for pages with the same or very similar content",
    desc: "Several product URLs with campaign parameters can remain accessible while each page declares a parameter-free representative URL in its head and the sitemap lists that same address. A canonical is usually a hint to search systems, not a browser redirect; use a redirect when visitors must move.",
    learning: {
      assumes:
        "You have seen product or article URLs with query parameters and know that a page can contain link metadata in its head.",
      outcome:
        "You can choose a representative URL and distinguish a canonical hint from a redirect that changes the address bar.",
    },
    lessonPractice: {
      title:
        "Visitors must automatically reach the new product URL instead of staying on the old one. What should be used?",
      options: [
        {
          id: "use-redirect",
          label:
            "Configure a redirect from the old URL to the new one and check that the address bar changes",
          correct: true,
          feedback:
            "Correct. When visitors must reach a new address, use and verify a redirect; a canonical hint normally does not change the address bar.",
        },
        {
          id: "add-canonical-only",
          label: "Add only a canonical link to the new URL in the old page head",
          correct: false,
          feedback:
            "A canonical is a preferred-version hint, and the old URL usually remains accessible. It does not by itself migrate visitors.",
        },
        {
          id: "remove-old-url",
          label: "Delete the old page and let it show a not-found page",
          correct: false,
          feedback:
            "Deleting the old URL creates a 404 without sending visitors to the new content or preserving a migration relationship.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Set the no-parameter product URL as the canonical in the head of parameterized pages, and list only that main URL in sitemap.xml. Check each page's canonical, the sitemap list, and the browser address bar to confirm that canonical does not automatically redirect the parameterized page.",
    },
    demo: '<div class="wf-card wf-canonical-url-card"><div class="wf-url-group"><span><code>/products/tea?campaign=spring</code><small>Still accessible</small></span><span><code>/products/tea?ref=mail</code><small>Still accessible</small></span></div><div class="wf-canonical-link"><i>rel="canonical"</i><b>→ /products/tea</b></div><div class="wf-address-result"><span>Address bar unchanged</span><strong>Representative: /products/tea</strong></div></div>',
    modules: [
      {
        type: "concept-visual",
        title: "How similar URLs converge on one representative version",
        visualKind: "canonical-url",
      },
      {
        type: "plain-explanation",
        title: "How a canonical URL works",
        items: [
          {
            title: "A page declares its preferred representative",
            text: "A page with parameters or another duplicate entry can use rel=canonical in its head to point to the URL it prefers search systems to recognize as representative.",
          },
          {
            title: "The visited URL and representative can differ",
            text: "People may still open the parameterized current URL, and the address bar normally does not change because of canonical. The sitemap should use the chosen representative too.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "A canonical is a hint about which URL should represent a group to search systems. A redirect sends a visit from an old URL to a new one. Canonical usually does not change the address bar and is not a forced command; use a redirect when people must leave the old URL.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["url", "redirect", "xml-sitemap"],
      },
    ],
  },
  prerequisites: ["url", "redirect", "seo"],
});
