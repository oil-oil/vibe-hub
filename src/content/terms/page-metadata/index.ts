import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "page-metadata",
  name: "Page Metadata",
  cn: "页面元数据",
  cat: "网页基础",
  aliases: ["网页元数据", "head 信息", "meta 信息"],
  tagline: "描述网页但不直接显示在正文中的页面信息",
  desc: "页面元数据放在文档 head 中，供浏览器、搜索系统、分享平台或安装入口分别读取。它不是一个“完成”开关，必须按消费方检查对应字段和实际呈现。",
  quote: "请分别检查这个页面在标签页、搜索摘要、链接分享和安装入口里显示了什么。",
  references: [
    {
      title: "meta 元素",
      title_en: "The meta element",
      source: "WHATWG HTML Standard",
      url: "https://html.spec.whatwg.org/multipage/semantics.html#the-meta-element",
    },
    {
      title: "<meta>：元数据元素",
      title_en: "<meta>: The metadata element",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta",
    },
    {
      title: "控制搜索结果中的摘要",
      title_en: "Control your snippets in search results",
      source: "Google Search Central",
      url: "https://developers.google.com/search/docs/appearance/snippet",
    },
  ],
  learning: {
    assumes: "看过网页标签、搜索结果或聊天里的链接预览。",
    outcome:
      "能把页面元数据按浏览器、搜索、分享和安装四类消费方拆开检查，不把一个字段的正常当成全部完成。",
  },
  lessonPractice: {
    title: "页面在浏览器标签里标题正常，但分享卡没有图片，应该先修哪里？",
    options: [
      {
        id: "inspect-sharing-metadata",
        label: "检查分享平台读取的元数据，补齐对应的分享图片并用真实预览复测",
        correct: true,
        feedback: "对。不同消费方读取不同字段，标签页正常不能证明分享卡的图片字段存在或可访问。",
      },
      {
        id: "rewrite-page-body",
        label: "重写正文第一段，让分享平台从页面正文里自动找一张图片",
        correct: false,
        feedback: "正文内容不等于分享元数据，不能替代对分享卡输入字段的检查。",
      },
      {
        id: "change-favicon",
        label: "更换 Favicon，因为所有页面图像都由它决定",
        correct: false,
        feedback: "Favicon 主要服务浏览器识别站点，不是分享卡的主图字段。",
      },
    ],
    en: {
      title:
        "The browser tab title is correct, but a shared link has no image. Where should you look first?",
      options: [
        {
          id: "inspect-sharing-metadata",
          label:
            "Inspect metadata read by sharing platforms, add the matching image, and retest with a real preview",
          correct: true,
          feedback:
            "Correct. Consumers read different fields, so a correct tab title does not prove that the share image exists or is reachable.",
        },
        {
          id: "rewrite-page-body",
          label:
            "Rewrite the first paragraph so the platform can automatically find an image in the body",
          correct: false,
          feedback:
            "Page content is not the same as sharing metadata and cannot replace checking the fields that feed the preview card.",
        },
        {
          id: "change-favicon",
          label: "Change the Favicon because every page image comes from it",
          correct: false,
          feedback:
            "A Favicon mainly identifies the site in browser surfaces; it is not the main image field for a share card.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请按浏览器标签、搜索摘要、链接分享和安装入口分别列出当前页面的元数据，缺什么只补对应字段。用浏览器源码、搜索结果和真实分享预览分别验收，不要把“metadata 已完成”当作一个无需拆分的结果。",
    en: {
      title: "You can say this to an AI Agent",
      text: "List this page's metadata separately for the browser tab, search snippet, shared link, and install entry, and add only the missing field for each consumer. Verify with page source, search output, and a real share preview; do not treat metadata as one indivisible completion flag.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-page-metadata-card"><div class="wf-head-row"><code>&lt;head&gt;</code><span>title</span><span>description</span><span>og:image</span></div><div class="wf-consumers"><i>标签页</i><i>搜索</i><i>分享</i></div><small>同一个 head，不同读取方</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一个 head 信息被谁读取",
      visualKind: "page-metadata",
    },
    {
      type: "plain-explanation",
      title: "页面元数据怎样分工",
      items: [
        {
          title: "字段放在 head，结果出现在不同地方",
          text: "title 影响浏览器标签，description 可能帮助形成搜索摘要，Open Graph 字段服务链接预览，Manifest 描述安装入口。它们都与正文有关，但不是正文内容本身。",
        },
        {
          title: "按消费方验收实际结果",
          text: "先问“谁会读这项信息”，再检查字段、资源地址和最终显示。某一处正常，只能证明对应消费者读到了可用信息。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "它不是一张万能配置表",
      text: "{c:page-metadata} 是总类，不会自动替代 {c:title-tag}、{c:open-graph} 或 {c:web-app-manifest}。分享卡缺图时检查分享字段，安装后启动路径错误时检查 Manifest，不要笼统重写正文。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["open-graph", "web-app-manifest"],
    },
  ],
  distinctions: [
    {
      targetId: "open-graph",
      label: "Open Graph",
      text: "{c:page-metadata} 是多个 head 信息的总称；{c:open-graph} 专门描述外部链接分享卡的标题、摘要、图片和 URL。",
    },
    {
      targetId: "title-tag",
      label: "页面标题",
      text: "{c:title-tag} 是页面元数据中的一个具体标题字段；{c:page-metadata} 还包含面向搜索、分享和安装等消费者的其他信息。",
    },
  ],
  prerequisites: ["html", "title-tag"],
  en: {
    quote:
      "Check what this page shows in the tab, search snippet, shared link, and install entry separately.",
    tagline: "Information about a page that is read outside its visible body",
    desc: "Page metadata lives in the document head and is read separately by browsers, search systems, sharing platforms, or install surfaces. It is not one completion switch; inspect the relevant field and rendered result for each consumer.",
    learning: {
      assumes: "You have seen a browser tab, a search result, or a link preview in a chat.",
      outcome:
        "You can split page metadata checks by browser, search, sharing, and installation instead of treating one successful field as proof that everything is complete.",
    },
    lessonPractice: {
      title:
        "The browser tab title is correct, but a shared link has no image. Where should you look first?",
      options: [
        {
          id: "inspect-sharing-metadata",
          label:
            "Inspect metadata read by sharing platforms, add the matching image, and retest with a real preview",
          correct: true,
          feedback:
            "Correct. Consumers read different fields, so a correct tab title does not prove that the share image exists or is reachable.",
        },
        {
          id: "rewrite-page-body",
          label:
            "Rewrite the first paragraph so the platform can automatically find an image in the body",
          correct: false,
          feedback:
            "Page content is not the same as sharing metadata and cannot replace checking the fields that feed the preview card.",
        },
        {
          id: "change-favicon",
          label: "Change the Favicon because every page image comes from it",
          correct: false,
          feedback:
            "A Favicon mainly identifies the site in browser surfaces; it is not the main image field for a share card.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "List this page's metadata separately for the browser tab, search snippet, shared link, and install entry, and add only the missing field for each consumer. Verify with page source, search output, and a real share preview; do not treat metadata as one indivisible completion flag.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Who reads information from one head",
        visualKind: "page-metadata",
      },
      {
        type: "plain-explanation",
        title: "How page metadata divides the job",
        items: [
          {
            title: "Head fields produce different results",
            text: "The title affects the browser tab, a description may help form a search snippet, Open Graph fields feed a link preview, and a Manifest describes an install entry. They relate to the body but are not body content.",
          },
          {
            title: "Verify each consumer's actual result",
            text: "Ask who reads a field, then check the field, resource URL, and final presentation. A correct one only proves that its corresponding consumer received usable information.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "It is not one universal configuration table",
        text: "{c:page-metadata} is the broad category; it does not replace {c:title-tag}, {c:open-graph}, or {c:web-app-manifest}. A missing share image needs share fields, while a wrong installed launch path needs the Manifest.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["open-graph", "web-app-manifest"],
      },
    ],
    distinctions: [
      {
        targetId: "open-graph",
        label: "Open Graph",
        text: "{c:page-metadata} is the broad group of head information; {c:open-graph} specifically describes a shared-link card's title, description, image, and URL.",
      },
      {
        targetId: "title-tag",
        label: "Title Tag",
        text: "{c:title-tag} is one concrete title field in page metadata; {c:page-metadata} also covers information for search, sharing, and installation.",
      },
    ],
    demo: '<div class="wf-card wf-page-metadata-card"><div class="wf-head-row"><code>&lt;head&gt;</code><span>title</span><span>description</span><span>og:image</span></div><div class="wf-consumers"><i>tab</i><i>search</i><i>share</i></div><small>one head, different readers</small></div>',
  },
});
