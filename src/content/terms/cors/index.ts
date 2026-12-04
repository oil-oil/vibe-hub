import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "cors",
  name: "CORS",
  cn: "CORS",
  cat: "接口与数据",
  quote: "网页请求接口被浏览器拦住了，帮我检查是不是 CORS 配置没有允许这个站点。",
  tagline: "CORS 是浏览器要求服务器明确同意后，网页才能跨源读取响应的安全机制。",
  desc: "例如网页从 `app.example.com` 请求 `api.example.com`，服务器要在响应中允许这个网页来源，浏览器才把数据交给脚本。它保护的是浏览器里的跨源读取；接口能否被调用、用户是否有权限，仍要由服务器验证。",
  references: [
    {
      title: "跨源资源共享（CORS）",
      title_en: "Cross-Origin Resource Sharing (CORS)",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS",
    },
  ],
  learning: {
    assumes: "见过网页从一个域名调用另一个域名的 API，或看见浏览器控制台的跨域报错。",
    outcome: "能把 CORS 与登录、令牌或后端权限区分开，并检查哪个前端来源和请求方式需要被允许。",
  },
  lessonPractice: {
    title:
      "本地网页 `localhost:3000` 调用 API `localhost:4000` 时，控制台报 CORS。哪项排查最准确？",
    options: [
      {
        id: "allow-origin",
        label: "让 API 允许 `http://localhost:3000`，并核对当前请求的方法和凭据规则",
        correct: true,
        feedback: "对。两个端口构成不同源，浏览器需要从 API 响应里看到对应的允许规则。",
      },
      {
        id: "disable-login",
        label: "把网页请求改成 `no-cors`，继续按原方式读取 API 返回的数据",
        correct: false,
        feedback:
          "`no-cors` 通常只会得到网页脚本无法读取的不透明响应，不能让原来的数据读取继续工作。",
      },
      {
        id: "store-token",
        label: "让 API 允许 `http://localhost:4000`，因为请求最终发到了这个地址",
        correct: false,
        feedback: "CORS 要允许发起请求的网页来源，这里是 3000；4000 是被请求的 API 地址。",
      },
    ],
    en: {
      title:
        "A local page at `localhost:3000` calls an API at `localhost:4000` and the console reports CORS. Which investigation is most accurate?",
      options: [
        {
          id: "allow-origin",
          label:
            "Allow `http://localhost:3000` at the API and verify the request method and credential rules",
          correct: true,
          feedback:
            "Correct. The two ports are different origins, and the browser needs matching permission in the API response.",
        },
        {
          id: "disable-login",
          label:
            "Change the page request to `no-cors` and keep reading the API data in the same way",
          correct: false,
          feedback:
            "`no-cors` normally produces an opaque response that page script cannot read, so the original data flow still does not work.",
        },
        {
          id: "store-token",
          label: "Allow `http://localhost:4000` because that is the address receiving the request",
          correct: false,
          feedback:
            "CORS must allow the page origin that initiates the request, which is 3000 here; 4000 is the API destination.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请排查本地页面 `http://localhost:3000` 请求接口 `http://localhost:4000` 的 CORS 报错。只允许当前开发页面需要的来源、方法和凭据，不要把所有来源都开放；改完后在浏览器实际发起一次请求验证。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Investigate the CORS error when `http://localhost:3000` calls `http://localhost:4000`. Allow only the origin, methods, and credentials needed by this development page; do not open every origin. Then make a real browser request to verify it.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="foundation-card-visual fc-cors">\n    <div class="fc-cors-request"><span><small>网页来源</small><b>localhost:3000</b></span><i>GET →</i><span><small>API</small><b>localhost:8080</b></span></div>\n    <div class="fc-cors-response"><code>Access-Control-Allow-Origin: http://localhost:3000</code><span class="ok">✓ 浏览器脚本可读取</span></div>\n    <div class="fc-foot">服务器声明允许范围 · 浏览器执行检查</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "网页跨域请求为什么要先获得服务器允许",
      visualKind: "cors",
    },
    {
      type: "plain-explanation",
      title: "CORS 在请求链路中的位置",
      items: [
        {
          title: "“源”由地址组成",
          text: "协议、域名或端口有一个不同，就可能是不同源。本地网页从 `localhost:3000` 调接口 `localhost:4000` 也是常见跨源场景。",
        },
        {
          title: "服务器声明允许范围",
          text: "浏览器读取响应前检查服务器的 CORS 响应头；服务端应只允许实际需要的站点、方法和凭据，而不是为了消除报错对所有来源开放。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "CORS 不是认证、登录或数据库权限。即使浏览器被允许读取，服务端仍必须验证用户身份和操作权限；反过来，已登录用户也可能因为服务器没有允许当前网页来源而看到 CORS 报错。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["browser-storage"],
    },
  ],
  en: {
    quote:
      "The browser blocked this page's API request. Check whether CORS is not allowing this site.",
    tagline:
      "CORS is the browser security mechanism that lets a page read a cross-origin response only after the server explicitly permits it.",
    desc: "When a page on `app.example.com` requests `api.example.com`, the server must allow that page origin in its response before the browser gives the data to script. It protects cross-origin reads in browsers; the server still decides whether an API can be called and whether a user has permission.",
    learning: {
      assumes:
        "You have seen a page call an API on another domain or a cross-origin error in the browser console.",
      outcome:
        "You can distinguish CORS from login, tokens, and backend authorization, then check which frontend origin and request type need permission.",
    },
    lessonPractice: {
      title:
        "A local page at `localhost:3000` calls an API at `localhost:4000` and the console reports CORS. Which investigation is most accurate?",
      options: [
        {
          id: "allow-origin",
          label:
            "Allow `http://localhost:3000` at the API and verify the request method and credential rules",
          correct: true,
          feedback:
            "Correct. The two ports are different origins, and the browser needs matching permission in the API response.",
        },
        {
          id: "disable-login",
          label:
            "Change the page request to `no-cors` and keep reading the API data in the same way",
          correct: false,
          feedback:
            "`no-cors` normally produces an opaque response that page script cannot read, so the original data flow still does not work.",
        },
        {
          id: "store-token",
          label: "Allow `http://localhost:4000` because that is the address receiving the request",
          correct: false,
          feedback:
            "CORS must allow the page origin that initiates the request, which is 3000 here; 4000 is the API destination.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Investigate the CORS error when `http://localhost:3000` calls `http://localhost:4000`. Allow only the origin, methods, and credentials needed by this development page; do not open every origin. Then make a real browser request to verify it.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why a cross-origin request needs server permission",
        visualKind: "cors",
      },
      {
        type: "plain-explanation",
        title: "Where CORS sits in the request path",
        items: [
          {
            title: "An origin comes from the address",
            text: "A different protocol, domain, or port can mean a different origin. A local page at `localhost:3000` calling `localhost:4000` is a common cross-origin case too.",
          },
          {
            title: "The server declares the allowed scope",
            text: "Before the browser exposes a response, it checks CORS response headers. A server should allow the real sites, methods, and credentials needed—not every origin just to remove an error.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "CORS is not authentication, login, or database authorization. Even when a browser may read a response, the server must verify identity and permission. Conversely, a signed-in user can still see a CORS error when the server did not allow the current page origin.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["browser-storage"],
      },
    ],
    demo: '\n  <div class="foundation-card-visual fc-cors">\n    <div class="fc-cors-request"><span><small>Page origin</small><b>localhost:3000</b></span><i>GET →</i><span><small>API</small><b>localhost:8080</b></span></div>\n    <div class="fc-cors-response"><code>Access-Control-Allow-Origin: http://localhost:3000</code><span class="ok">✓ Browser script can read</span></div>\n    <div class="fc-foot">The server declares scope · the browser checks it</div>\n  </div>',
    distinctions: [
      {
        targetId: "authentication",
        label: "Authentication",
        text: "{c:cors} decides whether browser code may read a cross-origin response. {c:authentication} identifies the requester, and passing both checks still does not grant business authorization.",
      },
    ],
  },
  aliases: ["跨源资源共享", "跨域资源共享", "Cross-Origin Resource Sharing"],
  distinctions: [
    {
      targetId: "authentication",
      label: "身份认证",
      text: "{c:cors} 决定浏览器脚本能否读取跨源响应；{c:authentication} 判断当前请求者是谁，两者都通过也不代表已经获得业务权限。",
    },
  ],
  prerequisites: ["http", "api"],
});
