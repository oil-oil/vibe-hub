import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "open-graph",
  name: "Open Graph",
  cn: "Open Graph",
  cat: "网页基础",
  aliases: ["OG", "og 标签", "分享元数据"],
  tagline: "用 og:* 元数据描述链接分享预览的内容",
  desc: "当文章链接被发到聊天或社交平台时，平台可以读取 og:title、og:description、og:image、og:url 等字段生成预览卡。网页正文图片正确，不代表外部平台也拿到了分享图；平台还可能缓存旧结果。",
  quote: "文章页的分享卡要有正确标题、摘要、绝对图片地址和规范 URL，改完请用真实分享预览检查。",
  references: [
    {
      title: "The Open Graph protocol",
      title_en: "The Open Graph protocol",
      source: "Open Graph protocol",
      url: "https://ogp.me/",
    },
    {
      title: "Sharing for Webmasters",
      title_en: "Sharing for Webmasters",
      source: "Meta for Developers",
      url: "https://developers.facebook.com/docs/sharing/webmasters/",
    },
    {
      title: "meta 元素",
      title_en: "The meta element",
      source: "WHATWG HTML Standard",
      url: "https://html.spec.whatwg.org/multipage/semantics.html#the-meta-element",
    },
  ],
  learning: {
    assumes: "见过聊天里的链接预览卡，或发现分享链接只显示裸 URL。",
    outcome:
      "能把分享卡的标题、摘要、图片和 URL 对应到 Open Graph 字段，并用外部预览验证而不是只看网页截图。",
  },
  lessonPractice: {
    title: "文章页的 Hero 图在网页中正常，但分享卡没有图片，应该修什么？",
    options: [
      {
        id: "fix-og-image",
        label: "补或修正 og:image，使用外部可访问的绝对地址，再重新抓取预览",
        correct: true,
        feedback:
          "对。网页中的 Hero 图和分享卡输入是不同路径，必须检查 og:image 的值与外部可访问性。",
      },
      {
        id: "crop-hero-image",
        label: "继续裁切网页 Hero 图，直到分享平台自动发现它",
        correct: false,
        feedback: "裁切页面图片不会自动写入 Open Graph 元数据，也不能保证外部平台读取到它。",
      },
      {
        id: "change-seo-keywords",
        label: "只增加正文关键词，因为 Open Graph 只负责搜索排名",
        correct: false,
        feedback:
          "Open Graph 主要描述链接分享预览，不是搜索排名配置；正文关键词不能替代 og:image。",
      },
    ],
    en: {
      title:
        "The article Hero image works on the page, but the shared card has no image. What should be fixed?",
      options: [
        {
          id: "fix-og-image",
          label:
            "Add or fix og:image with an externally reachable absolute URL, then refresh the preview fetch",
          correct: true,
          feedback:
            "Correct. The page Hero image and share-card input are separate paths, so inspect the og:image value and reachability.",
        },
        {
          id: "crop-hero-image",
          label:
            "Keep cropping the page Hero image until the sharing platform discovers it automatically",
          correct: false,
          feedback:
            "Cropping the page image does not write Open Graph metadata or guarantee that the external platform reads it.",
        },
        {
          id: "change-seo-keywords",
          label: "Only add body keywords because Open Graph is for search ranking",
          correct: false,
          feedback:
            "Open Graph primarily describes shared-link previews, not search ranking; body keywords cannot replace og:image.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请为文章页补齐 Open Graph 的标题、摘要、绝对图片地址和规范 URL。不要把网页 Hero 图当作已完成证明；用外部分享预览验证标题、摘要和图片，并记录平台缓存导致旧结果时的证据。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add the article's Open Graph title, description, absolute image URL, and canonical URL. Do not treat the page Hero image as proof; verify the title, description, and image in an external share preview, and record evidence if platform caching keeps an old result.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-open-graph-card"><div class="wf-og-source"><code>og:title</code><code>og:image</code><code>og:url</code></div><div class="wf-share-preview"><b>周末指南</b><span>短途旅行计划</span><i>图片</i></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "一个 URL 怎样变成分享卡",
      visualKind: "open-graph",
    },
    {
      type: "plain-explanation",
      title: "Open Graph 字段怎样影响预览",
      items: [
        {
          title: "四个基础结果要能对应",
          text: "og:title、og:description、og:image 和 og:url 分别提供标题、摘要、图片和地址。图片要能被分享平台从公开地址读取，不能只在本机或登录后可见。",
        },
        {
          title: "分享平台可能保留旧抓取结果",
          text: "修改后要重新请求或刷新平台的预览，再检查真实卡片。网页源码正确只能证明页面输出了字段，不代表平台已经更新缓存。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "它不等于 SEO 或网页图片",
      text: "{c:open-graph} 专注于外部链接预览；{c:seo} 是更大的搜索呈现主题；{c:image} 是页面或资源中的图片。网页 Hero 图加载正常，不会自动证明分享卡的 og:image 正确。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["page-metadata", "image"],
    },
  ],
  distinctions: [
    {
      targetId: "page-metadata",
      label: "页面元数据",
      text: "{c:open-graph} 是 {c:page-metadata} 中专门服务链接分享的一组字段；页面元数据还覆盖标签页、搜索和安装等其他消费者。",
    },
    {
      targetId: "image",
      label: "图片",
      text: "{c:open-graph} 描述分享卡应该使用哪张图片；{c:image} 负责网页中图片本身的展示、比例和加载结果。",
    },
  ],
  prerequisites: ["page-metadata", "url", "image"],
  en: {
    quote:
      "Give the article share card the right title, description, absolute image URL, and canonical URL, then check it with a real share preview.",
    tagline: "og:* metadata that describes a shared-link preview",
    desc: "When an article link is sent through a chat or social platform, the platform can read og:title, og:description, og:image, and og:url to build a preview card. A page image working in the browser does not prove that the external platform received the share image, and platforms may cache an old result.",
    learning: {
      assumes:
        "You have seen a link preview in a chat or found that a shared link showed only a bare URL.",
      outcome:
        "You can map a share card's title, description, image, and URL to Open Graph fields and verify them in an external preview rather than only a page screenshot.",
    },
    lessonPractice: {
      title:
        "The article Hero image works on the page, but the shared card has no image. What should be fixed?",
      options: [
        {
          id: "fix-og-image",
          label:
            "Add or fix og:image with an externally reachable absolute URL, then refresh the preview fetch",
          correct: true,
          feedback:
            "Correct. The page Hero image and share-card input are separate paths, so inspect the og:image value and reachability.",
        },
        {
          id: "crop-hero-image",
          label:
            "Keep cropping the page Hero image until the sharing platform discovers it automatically",
          correct: false,
          feedback:
            "Cropping the page image does not write Open Graph metadata or guarantee that the external platform reads it.",
        },
        {
          id: "change-seo-keywords",
          label: "Only add body keywords because Open Graph is for search ranking",
          correct: false,
          feedback:
            "Open Graph primarily describes shared-link previews, not search ranking; body keywords cannot replace og:image.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add the article's Open Graph title, description, absolute image URL, and canonical URL. Do not treat the page Hero image as proof; verify the title, description, and image in an external share preview, and record evidence if platform caching keeps an old result.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How one URL becomes a share card",
        visualKind: "open-graph",
      },
      {
        type: "plain-explanation",
        title: "How Open Graph fields affect a preview",
        items: [
          {
            title: "Four basic outputs should map cleanly",
            text: "og:title, og:description, og:image, and og:url provide the title, description, image, and address. The image must be readable from a public URL by the sharing platform, not only on a local machine or behind a login.",
          },
          {
            title: "The platform may keep an old fetch",
            text: "After changing fields, request or refresh the platform preview and inspect the real card. Correct page source proves the fields were emitted, not that a cached preview has updated.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "It is not SEO or a page image",
        text: "{c:open-graph} focuses on external link previews; {c:seo} is the broader search-presentation topic; an {c:image} is the image shown in a page or asset. A working Hero image does not prove that og:image is correct.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["page-metadata", "image"],
      },
    ],
    distinctions: [
      {
        targetId: "page-metadata",
        label: "Page metadata",
        text: "{c:open-graph} is the share-focused group within {c:page-metadata}; page metadata also covers tabs, search, and installation consumers.",
      },
      {
        targetId: "image",
        label: "Image",
        text: "{c:open-graph} says which image a share card should use; {c:image} owns the image's page display, ratio, and loading result.",
      },
    ],
    demo: '<div class="wf-card wf-open-graph-card"><div class="wf-og-source"><code>og:title</code><code>og:image</code><code>og:url</code></div><div class="wf-share-preview"><b>Weekend guide</b><span>Plan a short trip</span><i>image</i></div></div>',
  },
});
