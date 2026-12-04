import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "logo",
  name: "Logo",
  cn: "标志",
  cat: "官网区块",
  aliases: ["品牌标志", "品牌 Logo", "wordmark"],
  tagline: "用来识别组织、产品或服务的品牌标志",
  desc: "Logo 可以在官网页头、移动导航、深色背景或宣传材料中以不同变体出现，但核心形状和身份应保持一致。它负责让人认出品牌，不负责承担页面导航结构或浏览器系统图标的工作。",
  quote: "保持品牌核心形状，为桌面、移动和深色背景选择合适的 Logo 变体，分别截图验收。",
  references: [
    {
      title: "Logo structured data",
      title_en: "Logo structured data",
      source: "Google Search Central",
      url: "https://developers.google.com/search/docs/appearance/structured-data/logo",
    },
    {
      title: "header 元素",
      title_en: "The header element",
      source: "WHATWG HTML Standard",
      url: "https://html.spec.whatwg.org/multipage/sections.html#the-header-element",
    },
    {
      title: "<img>：图像嵌入元素",
      title_en: "<img>: The Image Embed element",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img",
    },
  ],
  learning: {
    assumes: "见过官网页头里的品牌图形或文字标志，也见过移动端导航变窄后的布局。",
    outcome:
      "能为不同背景和宽度选择合适 Logo 变体，并区分 Logo、Header、Favicon 和 App Icon 的责任。",
  },
  lessonPractice: {
    title: "窄屏上横向 Logo 挤占了导航按钮，应该怎样处理？",
    options: [
      {
        id: "use-compact-logo",
        label: "使用已定义的紧凑或图形版 Logo，并在窄屏和深色背景分别验收",
        correct: true,
        feedback:
          "对。Logo 可以有适配变体，保持品牌识别的同时给导航留下空间；不应直接删除品牌或改成工具栏图标。",
      },
      {
        id: "shrink-unreadable-wordmark",
        label: "继续缩小横向文字版 Logo，直到它和导航挤在同一行",
        correct: false,
        feedback: "尺寸变小但文字不可读时，品牌识别已经失败；应切换到合适的紧凑变体。",
      },
      {
        id: "replace-with-menu-icon",
        label: "用菜单图标完全替代 Logo，让用户从导航里猜品牌",
        correct: false,
        feedback: "菜单图标表达展开导航的动作，不能替代品牌身份入口。",
      },
    ],
    en: {
      title: "A horizontal Logo crowds the navigation on a narrow screen. What should you do?",
      options: [
        {
          id: "use-compact-logo",
          label:
            "Use the defined compact or symbol Logo and verify it separately on narrow and dark surfaces",
          correct: true,
          feedback:
            "Correct. Logo variants can adapt to space while preserving recognition; do not delete the brand or turn it into a toolbar icon.",
        },
        {
          id: "shrink-unreadable-wordmark",
          label: "Keep shrinking the horizontal wordmark until it fits beside the navigation",
          correct: false,
          feedback:
            "If the text becomes unreadable, brand recognition has already failed; switch to an appropriate compact variant.",
        },
        {
          id: "replace-with-menu-icon",
          label:
            "Replace the Logo entirely with a menu icon and make people infer the brand from navigation",
          correct: false,
          feedback:
            "A menu icon communicates the action of opening navigation and cannot replace the brand identity entry.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请保持品牌核心形状，为桌面页头、移动导航和深色背景选择合适的 Logo 变体。检查 Logo 不挤占导航、文字或图形仍可识别，并分别截图验收；不要顺带修改 Favicon 或工具栏功能图标。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Preserve the brand's core shape and choose suitable Logo variants for the desktop header, mobile navigation, and dark backgrounds. Verify that the Logo does not crowd navigation and remains recognizable, using separate screenshots. Do not change the Favicon or toolbar action icons as a side effect.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-logo-card"><div class="wf-logo-variants"><b class="wide">VibeHub</b><b class="compact">V</b><b class="inverse">VibeHub</b></div><small>同一品牌，不同页面场景</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一品牌标志怎样适应不同页面位置",
      visualKind: "logo",
    },
    {
      type: "plain-explanation",
      title: "Logo 变体怎样保持品牌识别",
      items: [
        {
          title: "横版和图形版服务不同空间",
          text: "桌面页头可以放横向 Logo，窄屏导航可能需要图形版或紧凑版；变体可以改变排列和颜色，但核心形状、比例和身份应保持可识别。",
        },
        {
          title: "背景和承载区域也要纳入验收",
          text: "浅色、深色和拥挤的导航宽度会影响对比度、裁切和可读性。验收应看 Logo 在真实页头中的结果，而不是只看单独图片。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "它不等于 Header、Favicon 或 App Icon",
      text: "{c:logo} 是品牌身份本身；{c:header} 是承载页头内容的页面结构；{c:favicon} 和 {c:app-icon} 分别服务浏览器和操作系统的特定位置。Logo 变小不代表已经适配了这些系统图标。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["header", "favicon"],
    },
  ],
  distinctions: [
    {
      targetId: "header",
      label: "页头",
      text: "{c:logo} 是品牌标志；{c:header} 是页面顶部组织 Logo、导航和操作入口的结构区域。",
    },
    {
      targetId: "favicon",
      label: "Favicon",
      text: "{c:logo} 负责页面中的品牌识别；{c:favicon} 负责浏览器标签页、书签和历史记录中的站点识别。",
    },
  ],
  prerequisites: ["header", "image"],
  en: {
    quote:
      "Preserve the brand's core shape, choose Logo variants for desktop, mobile, and dark backgrounds, and verify each context with screenshots.",
    tagline: "A brand mark used to identify an organization, product, or service",
    desc: "A Logo can appear in a website header, mobile navigation, on a dark surface, or in promotional material through different variants, while its core identity stays consistent. It helps people recognize the brand; it does not own page navigation or browser-system icons.",
    learning: {
      assumes:
        "You have seen a brand mark in a website header and a narrow mobile navigation layout.",
      outcome:
        "You can choose a Logo variant for a background or width and distinguish the Logo's responsibility from the Header, Favicon, and App Icon.",
    },
    lessonPractice: {
      title: "A horizontal Logo crowds the navigation on a narrow screen. What should you do?",
      options: [
        {
          id: "use-compact-logo",
          label:
            "Use the defined compact or symbol Logo and verify it separately on narrow and dark surfaces",
          correct: true,
          feedback:
            "Correct. Logo variants can adapt to space while preserving recognition; do not delete the brand or turn it into a toolbar icon.",
        },
        {
          id: "shrink-unreadable-wordmark",
          label: "Keep shrinking the horizontal wordmark until it fits beside the navigation",
          correct: false,
          feedback:
            "If the text becomes unreadable, brand recognition has already failed; switch to an appropriate compact variant.",
        },
        {
          id: "replace-with-menu-icon",
          label:
            "Replace the Logo entirely with a menu icon and make people infer the brand from navigation",
          correct: false,
          feedback:
            "A menu icon communicates the action of opening navigation and cannot replace the brand identity entry.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Preserve the brand's core shape and choose suitable Logo variants for the desktop header, mobile navigation, and dark backgrounds. Verify that the Logo does not crowd navigation and remains recognizable, using separate screenshots. Do not change the Favicon or toolbar action icons as a side effect.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How one brand mark adapts to page contexts",
        visualKind: "logo",
      },
      {
        type: "plain-explanation",
        title: "How Logo variants preserve identity",
        items: [
          {
            title: "Wide and symbol forms fit different spaces",
            text: "A desktop header can use a horizontal Logo, while a narrow navigation may need a symbol or compact form. Arrangement and color can change, but the core shape, proportion, and identity should remain recognizable.",
          },
          {
            title: "Include the background and host area in testing",
            text: "Light, dark, and crowded navigation widths affect contrast, cropping, and legibility. Verify the Logo in the real header, not only as an isolated image.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "It is not a Header, Favicon, or App Icon",
        text: "{c:logo} is the brand identity itself; a {c:header} is the page structure that hosts a Logo, navigation, and actions; a {c:favicon} and {c:app-icon} serve specific browser and operating-system surfaces. Making a Logo smaller does not adapt it automatically for those system icons.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["header", "favicon"],
      },
    ],
    distinctions: [
      {
        targetId: "header",
        label: "Header",
        text: "{c:logo} is the brand mark; a {c:header} is the top page region that organizes the Logo, navigation, and action entries.",
      },
      {
        targetId: "favicon",
        label: "Favicon",
        text: "{c:logo} identifies the brand in page content; a {c:favicon} identifies the site in browser tabs, bookmarks, and history.",
      },
    ],
    demo: '<div class="wf-card wf-logo-card"><div class="wf-logo-variants"><b class="wide">VibeHub</b><b class="compact">V</b><b class="inverse">VibeHub</b></div><small>same identity, different page contexts</small></div>',
  },
});
