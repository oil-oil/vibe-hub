import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "cache",
  name: "Cache",
  cn: "缓存",
  cat: "上线与排错",
  aliases: ["HTTP 缓存", "缓存副本"],
  tagline: "暂存可以复用的结果，让后续请求不必每次都回到源站",
  desc: "例如新 CSS 已经部署，但你看到的仍是旧样式：浏览器、共享缓存或 CDN 可能还在复用旧副本。缓存能减少等待和重复传输；排错时要先判断是哪一层命中了，清浏览器不能证明共享缓存或源站已经更新。",
  quote: "新样式已经发布，但有些人还看到旧版，帮我查清到底是哪一层缓存没有更新。",
  references: [
    {
      title: "HTTP caching",
      title_en: "HTTP caching",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching",
    },
    {
      title: "HTTP Caching",
      title_en: "HTTP Caching",
      source: "IETF RFC 9111",
      url: "https://www.rfc-editor.org/rfc/rfc9111.html",
    },
    {
      title: "浏览器缓存指南",
      title_en: "HTTP Cache",
      source: "web.dev",
      url: "https://web.dev/articles/http-cache",
    },
  ],
  learning: {
    assumes: "遇到过强刷后页面变新，或不同设备看到同一网址的不同版本。",
    outcome: "能根据旧内容出现的范围判断浏览器、共享缓存/CDN 还是源站，并选择对应的验证方式。",
  },
  lessonPractice: {
    title: "你清空本机缓存后已经看到新 CSS，但外地用户仍看到旧版。下一步先查哪里？",
    options: [
      {
        id: "shared-cache",
        label: "检查共享缓存或 CDN 的命中记录、响应头和旧副本是否已失效",
        correct: true,
        feedback:
          "对。本机已更新而其他地区仍旧，范围指向本地之外的共享缓存层；要用外部请求和响应证据确认。",
      },
      {
        id: "browser-storage",
        label: "继续清理 localStorage，因为所有旧页面都来自浏览器保存的数据",
        correct: false,
        feedback:
          "localStorage 保存的是网页数据，不是通用的 HTTP 响应副本；而且本机已经更新，现象也超出了单个浏览器。",
      },
      {
        id: "source-edit",
        label: "重新修改 CSS 源文件，不检查请求实际拿到的资源版本",
        correct: false,
        feedback:
          "源文件可能已经正确，重复修改会掩盖资源到底从哪里返回；应先检查共享缓存和响应头。",
      },
    ],
    en: {
      title:
        "Your cleared browser now shows the new CSS, but people elsewhere still see the old version. What should you check first?",
      options: [
        {
          id: "shared-cache",
          label:
            "Check shared-cache or CDN hits, response headers, and whether the old copy was invalidated",
          correct: true,
          feedback:
            "Correct. A fresh local result but stale results elsewhere points beyond one browser, so verify the shared cache with external requests and response evidence.",
        },
        {
          id: "browser-storage",
          label: "Keep clearing localStorage because every old page comes from browser-saved data",
          correct: false,
          feedback:
            "localStorage stores web data, not general HTTP response copies. The local browser is already fresh, and the symptom is wider than one browser.",
        },
        {
          id: "source-edit",
          label:
            "Edit the CSS source again without checking which resource version the request received",
          correct: false,
          feedback:
            "The source may already be correct. Re-editing hides where the resource came from; check shared caching and response headers first.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请排查这份旧 CSS 是从浏览器缓存、CDN/共享缓存还是源站返回的。检查资源 URL、响应头和不同地点的请求结果；找到原因后再选择失效旧副本或更新资源地址，并分别验证本机和外部请求。不要把 Browser Storage 当成缓存结论。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Find out whether this old CSS comes from the browser cache, a CDN/shared cache, or the origin. Check the resource URL, response headers, and requests from different locations. Then invalidate the old copy or update the resource address as appropriate, and verify both local and external requests. Do not treat Browser Storage as the cache diagnosis.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-cache-card"><div class="wf-cache-route"><span class="wf-cache-client">浏览器</span><i>→</i><span class="wf-cache-shared">共享缓存 / CDN<br><b>命中旧版</b></span><i>→</i><span class="wf-cache-origin">源站<br><b>新 CSS</b></span></div><div class="wf-cache-status"><span>首次：200</span><span>命中</span><span>复验：304</span></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "同一个 URL 为什么有时不会去源站",
      visualKind: "cache",
    },
    {
      type: "plain-explanation",
      title: "缓存怎样改变你看到的版本",
      items: [
        {
          title: "命中时直接复用副本",
          text: "浏览器或共享缓存找到仍可复用的响应，就能直接返回资源，减少等待和重复传输；请求记录中的结果不一定来自源站。",
        },
        {
          title: "过期后可以重新验证",
          text: "副本过期时，缓存可能向源站确认资源有没有变化；资源没变可以得到 304，变了才取回新内容。更新排错要看命中、重新验证和失效证据。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "缓存保存的是可复用的响应结果；Browser Storage 保存网页在当前浏览器里的用户数据；CDN 是常见的共享缓存与分发层。清理浏览器只能验证本地缓存，不能据此断定 CDN 或源站已经更新；DNS 缓存也不等于网页内容缓存。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["browser-storage", "cdn"],
    },
  ],
  en: {
    quote:
      "The new styles are deployed, but some people still see the old version. Find out which cache layer has not updated.",
    tagline: "Keep reusable results so later requests do not always return to the origin",
    desc: "When new CSS is deployed but an old style remains visible, the browser, a shared cache, or a CDN may still be reusing an older copy. Caching reduces waiting and repeated transfer; diagnose the layer that served the old result, because clearing one browser does not prove a shared cache or origin has changed.",
    demo: '<div class="wf-card wf-cache-card"><div class="wf-cache-route"><span class="wf-cache-client">Browser</span><i>→</i><span class="wf-cache-shared">Shared cache / CDN<br><b>Old version hit</b></span><i>→</i><span class="wf-cache-origin">Origin<br><b>New CSS</b></span></div><div class="wf-cache-status"><span>First: 200</span><span>Hit</span><span>Revalidate: 304</span></div></div>',
    learning: {
      assumes:
        "You have seen a hard refresh change a page or different devices show different versions of one URL.",
      outcome:
        "You can use the scope of stale content to distinguish a browser, shared/CDN, or origin problem and choose a matching check.",
    },
    lessonPractice: {
      title:
        "Your cleared browser now shows the new CSS, but people elsewhere still see the old version. What should you check first?",
      options: [
        {
          id: "shared-cache",
          label:
            "Check shared-cache or CDN hits, response headers, and whether the old copy was invalidated",
          correct: true,
          feedback:
            "Correct. A fresh local result but stale results elsewhere points beyond one browser, so verify the shared cache with external requests and response evidence.",
        },
        {
          id: "browser-storage",
          label: "Keep clearing localStorage because every old page comes from browser-saved data",
          correct: false,
          feedback:
            "localStorage stores web data, not general HTTP response copies. The local browser is already fresh, and the symptom is wider than one browser.",
        },
        {
          id: "source-edit",
          label:
            "Edit the CSS source again without checking which resource version the request received",
          correct: false,
          feedback:
            "The source may already be correct. Re-editing hides where the resource came from; check shared caching and response headers first.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Find out whether this old CSS comes from the browser cache, a CDN/shared cache, or the origin. Check the resource URL, response headers, and requests from different locations. Then invalidate the old copy or update the resource address as appropriate, and verify both local and external requests. Do not treat Browser Storage as the cache diagnosis.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why one URL sometimes does not reach the origin",
        visualKind: "cache",
      },
      {
        type: "plain-explanation",
        title: "How caching changes the version you see",
        items: [
          {
            title: "A hit reuses a stored copy",
            text: "When a browser or shared cache finds a reusable response, it can return the resource without contacting the origin, reducing wait and transfer. A request result does not always come from the origin.",
          },
          {
            title: "An old copy can be revalidated",
            text: "When a copy is stale, a cache may ask the origin whether it changed. An unchanged resource can produce 304; a changed one returns new content. Diagnose updates with hit, revalidation, and invalidation evidence.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "A cache stores reusable response results. Browser Storage keeps a site's user data in the current browser. A CDN is a common shared-cache and delivery layer. Clearing one browser tests only its local cache; it cannot prove that a CDN or origin has updated. DNS caching is also not page-content caching.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["browser-storage", "cdn"],
      },
    ],
  },
  prerequisites: ["http", "browser-storage", "cdn"],
});
