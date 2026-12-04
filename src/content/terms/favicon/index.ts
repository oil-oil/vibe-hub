import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "favicon",
  name: "Favicon",
  cn: "网站图标",
  cat: "网页基础",
  aliases: ["浏览器网站图标", "标签页图标", "site icon"],
  tagline: "浏览器用来识别网站的小图标",
  desc: "打开网站后，浏览器会把它显示在标签页、书签和历史记录等位置，帮助用户在一串页面中认出站点。页头里的 Logo 正常，不代表浏览器已经读到了 Favicon；应直接检查这些浏览器界面位置。",
  quote: "把网站在标签页和书签里的小图标换成我们的品牌图形，但不要改页头 Logo。",
  references: [
    {
      title: "HTML link type: icon",
      title_en: "HTML link type: icon",
      source: "WHATWG HTML Standard",
      url: "https://html.spec.whatwg.org/multipage/links.html#link-type-icon",
    },
    {
      title: "rel 属性：icon",
      title_en: "rel attribute: icon",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel",
    },
    {
      title: "定义网站图标",
      title_en: "Define a favicon",
      source: "Google Search Central",
      url: "https://developers.google.com/search/docs/appearance/favicon-in-search",
    },
  ],
  learning: {
    assumes: "见过浏览器标签页、书签或历史记录里的站点小图标。",
    outcome:
      "能区分 Favicon、页头 Logo 和界面功能图标，并在浏览器界面中验证 Favicon 是否真的生效。",
  },
  lessonPractice: {
    title: "换了页头 Logo 后，浏览器标签页仍显示旧图标，应该先检查什么？",
    options: [
      {
        id: "check-favicon-resource",
        label: "检查 Favicon 资源和 rel=icon 配置，再清楚说明可能存在的缓存",
        correct: true,
        feedback:
          "对。页头 Logo 和浏览器 Favicon 是两条使用路径，应检查图标资源、关联配置和浏览器缓存。",
      },
      {
        id: "replace-header-logo-again",
        label: "继续调整 Header 里的 Logo，直到标签页自动变化",
        correct: false,
        feedback: "Header 只负责页面中的品牌入口，不会自动替换浏览器标签页图标。",
      },
      {
        id: "change-ui-icon",
        label: "把工具栏里的功能图标改成新品牌图形",
        correct: false,
        feedback: "界面功能图标服务于操作含义，与浏览器识别站点的 Favicon 不是同一个对象。",
      },
    ],
    en: {
      title:
        "After the header Logo changes, the browser tab still shows the old icon. What should you check first?",
      options: [
        {
          id: "check-favicon-resource",
          label:
            "Check the Favicon asset and rel=icon configuration, then account for possible caching",
          correct: true,
          feedback:
            "Correct. The header Logo and browser Favicon are separate paths, so inspect the asset, relation, and browser cache.",
        },
        {
          id: "replace-header-logo-again",
          label: "Keep adjusting the Header Logo until the tab changes by itself",
          correct: false,
          feedback:
            "The Header owns the brand entry in the page; it does not automatically replace the browser tab icon.",
        },
        {
          id: "change-ui-icon",
          label: "Replace a toolbar action icon with the new brand shape",
          correct: false,
          feedback:
            "A UI action icon communicates an operation and is separate from the Favicon that identifies the site in the browser.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请替换网站 Favicon，保留页头 Logo 和工具栏功能图标不变。检查 rel=icon 指向的资源，部署后分别验证浏览器标签页、书签和历史记录；如果仍显示旧图标，请说明缓存证据和下一步验证方式。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Replace the site's Favicon while leaving the header Logo and toolbar action icons unchanged. Check the asset referenced by rel=icon, then verify the browser tab, bookmark, and history after deployment. If the old icon remains, report the caching evidence and the next verification step.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-favicon-card"><div class="wf-browser-tab"><i>◇</i><span>VibeHub</span></div><div class="wf-bookmark"><i>◇</i><span>VibeHub</span></div><small>同一枚网站图标</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "Favicon 出现在哪里",
      visualKind: "favicon",
    },
    {
      type: "plain-explanation",
      title: "浏览器怎样使用这枚小图标",
      items: [
        {
          title: "它标识浏览器里的站点",
          text: "标签页、书签和历史记录可以显示同一枚 Favicon，让用户在浏览器界面中快速认出网站。它不负责解释页面里的操作。",
        },
        {
          title: "必须看真实浏览器结果",
          text: "发布后先确认 HTML 关联的资源能访问，再在标签页、书签和历史记录中检查图标；旧缓存可能让刚换的资源暂时不变。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "它不等于 Logo 或界面图标",
      text: "{c:favicon} 是浏览器特定位置使用的小图标；{c:logo} 是页面中的品牌标志；{c:icon} 表达搜索、关闭等功能。三者可以共享视觉母体，但替换其中一个不会自动改变另外两个。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["logo", "page-metadata"],
    },
  ],
  distinctions: [
    {
      targetId: "logo",
      label: "Logo",
      text: "{c:favicon} 出现在浏览器标签页、书签和历史记录；{c:logo} 通常出现在页面内容中，用来识别品牌。",
    },
    {
      targetId: "icon",
      label: "界面图标",
      text: "{c:favicon} 标识网站；{c:icon} 表达页面里的功能、对象或状态。",
    },
  ],
  prerequisites: ["html", "image"],
  en: {
    quote:
      "Replace the small site icon in tabs and bookmarks with our brand shape, but do not change the header Logo.",
    tagline: "A small icon browsers use to identify a website",
    desc: "After a site opens, the browser can show it in tabs, bookmarks, and history so people can recognize the site among many pages. A working header Logo does not prove that the browser received a Favicon; inspect the actual browser surfaces.",
    learning: {
      assumes: "You have seen a small site icon in a browser tab, bookmark, or history list.",
      outcome:
        "You can distinguish a Favicon from a header Logo and a UI action icon, then verify the Favicon in browser surfaces.",
    },
    lessonPractice: {
      title:
        "After the header Logo changes, the browser tab still shows the old icon. What should you check first?",
      options: [
        {
          id: "check-favicon-resource",
          label:
            "Check the Favicon asset and rel=icon configuration, then account for possible caching",
          correct: true,
          feedback:
            "Correct. The header Logo and browser Favicon are separate paths, so inspect the asset, relation, and browser cache.",
        },
        {
          id: "replace-header-logo-again",
          label: "Keep adjusting the Header Logo until the tab changes by itself",
          correct: false,
          feedback:
            "The Header owns the brand entry in the page; it does not automatically replace the browser tab icon.",
        },
        {
          id: "change-ui-icon",
          label: "Replace a toolbar action icon with the new brand shape",
          correct: false,
          feedback:
            "A UI action icon communicates an operation and is separate from the Favicon that identifies the site in the browser.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Replace the site's Favicon while leaving the header Logo and toolbar action icons unchanged. Check the asset referenced by rel=icon, then verify the browser tab, bookmark, and history after deployment. If the old icon remains, report the caching evidence and the next verification step.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Where a Favicon appears",
        visualKind: "favicon",
      },
      {
        type: "plain-explanation",
        title: "How the browser uses this small icon",
        items: [
          {
            title: "It identifies a site in the browser",
            text: "Tabs, bookmarks, and history can show the same Favicon so people can recognize a website quickly. It does not explain an action inside the page.",
          },
          {
            title: "Verify the real browser result",
            text: "After publishing, confirm that the linked asset is reachable and inspect it in tabs, bookmarks, and history; an old cache may keep the previous asset visible for a while.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "It is not a Logo or UI icon",
        text: "{c:favicon} is used in browser surfaces; a {c:logo} is a brand mark in page content; an {c:icon} communicates a search, close, or other function. They may share a visual source, but changing one does not automatically change the others.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["logo", "page-metadata"],
      },
    ],
    distinctions: [
      {
        targetId: "logo",
        label: "Logo",
        text: "{c:favicon} appears in browser tabs, bookmarks, and history; a {c:logo} usually appears in page content to identify a brand.",
      },
      {
        targetId: "icon",
        label: "UI icon",
        text: "{c:favicon} identifies the site; an {c:icon} communicates a function, object, or status inside the page.",
      },
    ],
    demo: '<div class="wf-card wf-favicon-card"><div class="wf-browser-tab"><i>◇</i><span>VibeHub</span></div><div class="wf-bookmark"><i>◇</i><span>VibeHub</span></div><small>same site icon</small></div>',
  },
});
