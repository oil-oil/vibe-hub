import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "redirect",
  name: "Redirect",
  cn: "重定向",
  cat: "网络与地址",
  quote: "旧的活动链接要带到新版页面，别让用户打开后直接看到 404。",
  tagline: "重定向是服务器或浏览器把一个 URL 的访问带到另一个 URL 的机制。",
  desc: "例如产品改名后，旧链接可自动带到对应的新地址；登录成功后也常从登录页进入原本想看的页面。它改变访问的目标地址，不等于页面内部切换视图，也不该把无关旧内容一律送去首页。",
  references: [
    {
      title: "HTTP 重定向",
      title_en: "HTTP Redirections",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections",
    },
  ],
  learning: {
    assumes: "点过旧链接后自动到了新页面，或见过 404 页面。",
    outcome: "能判断旧 URL 应去哪里，并区分真正的重定向、前端内部路由与内容重写。",
  },
  lessonPractice: {
    title: "旧地址 `/account` 要永久带到 `/settings/profile`，而且地址栏要显示新地址。怎样处理？",
    options: [
      {
        id: "matching-target",
        label: "配置到新地址的重定向，再访问旧地址检查最终 URL 和页面内容",
        correct: true,
        feedback: "对。重定向会让浏览器继续访问新 URL，地址栏和内容都应反映新的目标。",
      },
      {
        id: "homepage-all",
        label: "让旧地址直接返回个人资料页内容，但继续保留 `/account`",
        correct: false,
        feedback: "这更接近服务器重写：内容可以变化，但地址栏没有被带到新的 URL。",
      },
      {
        id: "leave-404",
        label: "打开旧页面后用前端状态切换到个人资料区域，不改变地址",
        correct: false,
        feedback: "页面内部切换不会把旧 URL 迁移到新 URL，也不能满足地址栏显示新地址的要求。",
      },
    ],
    en: {
      title:
        "The old `/account` URL must permanently lead to `/settings/profile`, and the address bar must show the new URL. What should be done?",
      options: [
        {
          id: "matching-target",
          label:
            "Configure a redirect to the new URL, then visit the old URL and check the final address and content",
          correct: true,
          feedback:
            "Correct. A redirect makes the browser continue to the new URL, so both the address bar and content should show the new target.",
        },
        {
          id: "homepage-all",
          label:
            "Return the profile page content at the old URL while keeping `/account` in the address bar",
          correct: false,
          feedback:
            "That is closer to a server rewrite: the content changes, but the browser is not taken to the new URL.",
        },
        {
          id: "leave-404",
          label:
            "Open the old page and switch its internal state to the profile section without changing the URL",
          correct: false,
          feedback:
            "An in-page state change does not migrate the old URL or make the address bar show the new target.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把旧地址 `/pricing-2025` 重定向到 `/pricing`，只处理这一组已确认对应的页面。改完后直接访问旧地址，确认地址栏到了新 URL、页面不是 404，且没有重定向循环。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Redirect the old `/pricing-2025` address to `/pricing`, handling only this confirmed matching pair. Then visit the old address directly and confirm the address bar reaches the new URL, the page is not a 404, and there is no redirect loop.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="foundation-card-visual fc-redirect">\n    <div class="fc-redirect-bar"><small>地址栏</small><code>example.com/old-pricing</code></div>\n    <div class="fc-redirect-network"><span><b>GET</b><code>/old-pricing</code></span><i>301</i><span class="location"><b>Location</b><code>/pricing</code></span><i>→</i><span class="ok"><b>200</b><code>套餐与价格</code></span></div>\n    <div class="fc-foot">旧地址明确带到对应的新 URL</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "旧地址怎样把访问者带到对应的新地址",
      visualKind: "redirect",
    },
    {
      type: "plain-explanation",
      title: "重定向改变了什么",
      items: [
        {
          title: "请求先到旧地址",
          text: "浏览器访问旧 URL 后，服务器或托管平台返回新的目标地址；浏览器再请求该地址，地址栏通常也会反映新的 URL。",
        },
        {
          title: "目标应有真实对应关系",
          text: "页面迁移、域名调整和登录后的返回都需要明确目标。目标内容相近时，用户不会失去原本想找的上下文。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "重定向不等于单页应用中的内部路由，也不等于服务器重写。内部路由可在同一应用内更新界面；重写可能仍保留原地址。重定向的关键是访问者被明确带到另一个 URL。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["http", "route"],
    },
  ],
  en: {
    quote: "The old event link should take people to the new page instead of showing a 404.",
    tagline: "A redirect is a mechanism that sends a visit from one URL to another URL.",
    desc: "When a product is renamed, an old link can automatically lead to its matching new address; after sign-in, a page may also return someone to what they meant to view. A redirect changes the destination URL. It is not merely an in-page view change, and unrelated old content should not all be sent to the home page.",
    learning: {
      assumes:
        "You have followed an old link that automatically opened a new page or seen a 404 page.",
      outcome:
        "You can decide where an old URL should go and distinguish a real redirect from client-side routing or a rewrite.",
    },
    lessonPractice: {
      title:
        "The old `/account` URL must permanently lead to `/settings/profile`, and the address bar must show the new URL. What should be done?",
      options: [
        {
          id: "matching-target",
          label:
            "Configure a redirect to the new URL, then visit the old URL and check the final address and content",
          correct: true,
          feedback:
            "Correct. A redirect makes the browser continue to the new URL, so both the address bar and content should show the new target.",
        },
        {
          id: "homepage-all",
          label:
            "Return the profile page content at the old URL while keeping `/account` in the address bar",
          correct: false,
          feedback:
            "That is closer to a server rewrite: the content changes, but the browser is not taken to the new URL.",
        },
        {
          id: "leave-404",
          label:
            "Open the old page and switch its internal state to the profile section without changing the URL",
          correct: false,
          feedback:
            "An in-page state change does not migrate the old URL or make the address bar show the new target.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Redirect the old `/pricing-2025` address to `/pricing`, handling only this confirmed matching pair. Then visit the old address directly and confirm the address bar reaches the new URL, the page is not a 404, and there is no redirect loop.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How an old address leads to a matching new address",
        visualKind: "redirect",
      },
      {
        type: "plain-explanation",
        title: "What a redirect changes",
        items: [
          {
            title: "The request reaches the old address first",
            text: "After a browser visits an old URL, a server or hosting platform returns a new destination address; the browser requests it and the address bar usually reflects the new URL.",
          },
          {
            title: "A destination should truly correspond",
            text: "Page migrations, domain changes, and post-login return paths need a clear destination. When the content matches, people keep the context they came for.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "A redirect is not the same as internal routing in a single-page app or a server rewrite. Internal routing can update an interface in one app; a rewrite can retain the original address. A redirect explicitly takes a visitor to another URL.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["http", "route"],
      },
    ],
    demo: '\n  <div class="foundation-card-visual fc-redirect">\n    <div class="fc-redirect-bar"><small>Address</small><code>example.com/old-pricing</code></div>\n    <div class="fc-redirect-network"><span><b>GET</b><code>/old-pricing</code></span><i>301</i><span class="location"><b>Location</b><code>/pricing</code></span><i>→</i><span class="ok"><b>200</b><code>Plans & pricing</code></span></div>\n    <div class="fc-foot">The old address leads to its matching new URL</div>\n  </div>',
  },
  aliases: ["URL 重定向", "跳转"],
  prerequisites: ["http", "url"],
});
