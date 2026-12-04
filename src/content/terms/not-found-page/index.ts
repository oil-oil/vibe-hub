import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "not-found-page",
  name: "Not Found Page",
  cn: "找不到页面",
  cat: "上线与排错",
  aliases: ["404 页面", "404 Not Found"],
  tagline: "资源不存在时返回 404，并给用户一条可以继续走的路径",
  desc: "例如文章链接已经失效，服务器应返回 404，页面说明找不到内容并提供返回列表或搜索入口。页面上写着“找不到”还不够，Network 中的 HTTP 状态也必须是 404；如果内容已经搬到新地址，应使用重定向。",
  quote: "这个文章地址已经不存在了，帮我做一个真正返回 404、还能回到文章列表的页面。",
  references: [
    {
      title: "404 Not Found",
      title_en: "404 Not Found",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/404",
    },
    {
      title: "HTTP Semantics：404 Not Found",
      title_en: "HTTP Semantics: 404 Not Found",
      source: "IETF RFC 9110",
      url: "https://www.rfc-editor.org/rfc/rfc9110#name-404-not-found",
    },
    {
      title: "Soft 404 错误",
      title_en: "Soft 404 errors",
      source: "Google Search Central",
      url: "https://developers.google.com/search/docs/crawling-indexing/soft-404-errors",
    },
  ],
  learning: {
    assumes: "打开过失效链接，或在浏览器开发者工具的 Network 面板里看过请求状态。",
    outcome: "能判断一个不存在的地址是否真的返回 404，并把错误页面、流程结果和重定向区分开。",
  },
  lessonPractice: {
    title: "访问不存在的文章地址时，页面显示“找不到”，但 Network 显示 200。下一步应该做什么？",
    options: [
      {
        id: "return-404",
        label: "让这个地址返回 404，同时保留说明和返回文章列表的入口",
        correct: true,
        feedback:
          "对。资源不存在时，页面提示和 HTTP 状态都要表达同一个事实，返回入口再帮助用户恢复。",
      },
      {
        id: "show-result",
        label: "把页面改成结果页，显示“操作失败”并提供重新提交按钮",
        correct: false,
        feedback:
          "这里没有一个已经结束的提交流程，重试操作也不能让不存在的文章出现；问题首先是资源和状态不匹配。",
      },
      {
        id: "redirect-home",
        label: "把所有不存在的地址重定向到首页，并继续返回成功状态",
        correct: false,
        feedback:
          "无关地址被送到首页会丢失用户上下文，也掩盖了资源确实不存在的事实；只有有明确替代内容时才应重定向。",
      },
    ],
    en: {
      title:
        "An unknown article URL shows a Not Found message, but Network reports 200. What should happen next?",
      options: [
        {
          id: "return-404",
          label:
            "Return 404 for the URL while keeping the explanation and a link back to the article list",
          correct: true,
          feedback:
            "Correct. The page message and HTTP status should describe the same missing resource, with a recovery path for the user.",
        },
        {
          id: "show-result",
          label:
            "Turn it into a result page that says Operation failed and offers a resubmit button",
          correct: false,
          feedback:
            "No completed submission flow exists here, and retrying cannot create a missing article. The first problem is the resource and status mismatch.",
        },
        {
          id: "redirect-home",
          label: "Redirect every unknown URL to the home page and keep returning a success status",
          correct: false,
          feedback:
            "Sending unrelated URLs to the home page loses context and hides that the resource is missing. Redirect only when a matching replacement exists.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请让不存在的文章 URL 返回 HTTP 404，并显示清楚的找不到页面、返回文章列表和搜索入口。用浏览器 Network 检查状态，再检查页面上的恢复链接；如果某篇文章只是换了地址，单独把旧地址重定向到对应的新页面。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Make unknown article URLs return HTTP 404 with a clear not-found page, a link back to the article list, and a search entry. Check the status in Network and then test the recovery links. If an article only moved, redirect its old URL to the matching new page instead.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-not-found-page-card"><div class="wf-address">example.com/articles/missing</div><div class="wf-response"><b>404</b><span>Not Found</span></div><div class="wf-page-copy"><strong>找不到这篇文章</strong><span>链接可能失效</span><a>返回文章列表</a></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "一个失效地址怎样成为真正的 404 页面",
      visualKind: "not-found-page",
    },
    {
      type: "plain-explanation",
      title: "找不到页面需要同时表达什么",
      items: [
        {
          title: "状态告诉系统资源不存在",
          text: "服务器对不存在的 URL 返回 404，浏览器和搜索系统才能知道这次请求没有找到资源。页面正文可以更友好，但不能用 200 假装请求成功。",
        },
        {
          title: "入口帮助用户恢复",
          text: "返回列表、站内搜索或上一级页面能让用户继续完成任务。入口应和当前内容有关，不能把所有错误都没有说明地送回首页。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "找不到页面处理的是资源不存在；Result 是一个已经结束的流程对用户说明成功、失败或处理中；Redirect 是旧地址确实有对应新地址时改变访问目标。空列表也不是 404，因为列表本身存在，只是当前没有内容。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["http", "redirect"],
    },
  ],
  en: {
    quote:
      "This article URL no longer exists. Make a real 404 page that still lets people return to the article list.",
    tagline: "Return 404 for a missing resource and give people a way to recover",
    desc: "When an article link no longer works, the server should return 404, explain that the content was not found, and offer a list or search path. A Not Found message alone is not enough: Network must also show HTTP 404. If the content moved to a new address, use a redirect instead.",
    demo: '<div class="wf-card wf-not-found-page-card"><div class="wf-address">example.com/articles/missing</div><div class="wf-response"><b>404</b><span>Not Found</span></div><div class="wf-page-copy"><strong>We could not find this article</strong><span>Link may be outdated</span><a>Back to articles</a></div></div>',
    learning: {
      assumes:
        "You have opened a broken link or seen a request status in a browser's Network panel.",
      outcome:
        "You can check whether an unknown URL really returns 404 and distinguish an error page from a flow result or redirect.",
    },
    lessonPractice: {
      title:
        "An unknown article URL shows a Not Found message, but Network reports 200. What should happen next?",
      options: [
        {
          id: "return-404",
          label:
            "Return 404 for the URL while keeping the explanation and a link back to the article list",
          correct: true,
          feedback:
            "Correct. The page message and HTTP status should describe the same missing resource, with a recovery path for the user.",
        },
        {
          id: "show-result",
          label:
            "Turn it into a result page that says Operation failed and offers a resubmit button",
          correct: false,
          feedback:
            "No completed submission flow exists here, and retrying cannot create a missing article. The first problem is the resource and status mismatch.",
        },
        {
          id: "redirect-home",
          label: "Redirect every unknown URL to the home page and keep returning a success status",
          correct: false,
          feedback:
            "Sending unrelated URLs to the home page loses context and hides that the resource is missing. Redirect only when a matching replacement exists.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Make unknown article URLs return HTTP 404 with a clear not-found page, a link back to the article list, and a search entry. Check the status in Network and then test the recovery links. If an article only moved, redirect its old URL to the matching new page instead.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How a broken address becomes a real 404 page",
        visualKind: "not-found-page",
      },
      {
        type: "plain-explanation",
        title: "What a not-found page must communicate",
        items: [
          {
            title: "The status tells systems the resource is missing",
            text: "The server returns 404 for an unknown URL so browsers and search systems know the request found no resource. The page can be friendly, but it should not pretend success with 200.",
          },
          {
            title: "Recovery links help people continue",
            text: "A list, site search, or parent-page link can help people continue. The path should relate to the missing content instead of silently sending every error to the home page.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "A not-found page handles a missing resource. A Result page reports success, failure, or processing after a flow ends. A Redirect changes the destination when an old URL has a matching new one. An empty list is not 404 because the list exists; it simply has no current items.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["http", "redirect"],
      },
    ],
  },
  prerequisites: ["http", "url"],
});
