import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "cookie",
  name: "Cookie",
  cn: "Cookie",
  cat: "网络与地址",
  aliases: ["HTTP Cookie", "浏览器 Cookie", "网页 Cookie"],
  tagline: "由浏览器按服务器要求保存并在符合规则的后续请求中自动携带的文本数据",
  desc: "例如登录响应通过 `Set-Cookie` 保存会话标识，之后访问同一站点时浏览器会在匹配条件下带上 `Cookie` 请求头，服务器就能找到对应会话。Cookie 只是请求往返机制，不等于完整的身份认证、权限判断或数据库；敏感会话还要考虑 Secure、HttpOnly 和 SameSite 等安全属性。",
  quote: "登录成功但一刷新就退出，帮我检查会话 Cookie 有没有被设置和随请求带回去。",
  references: [
    {
      title: "Set-Cookie 响应头",
      title_en: "Set-Cookie header",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie",
    },
    {
      title: "HTTP 状态管理机制",
      title_en: "HTTP State Management Mechanism",
      source: "IETF HTTP Working Group",
      url: "https://httpwg.org/specs/rfc6265.html",
    },
  ],
  learning: {
    assumes: "见过网站登录后刷新仍保持登录，也知道浏览器可以保存一些网站数据。",
    outcome:
      "能沿着 Set-Cookie、浏览器保存和后续 Cookie 请求头检查会话是否正常，并区分 Cookie、Web Storage 与后端认证。",
  },
  lessonPractice: {
    title: "登录接口返回成功，但刷新后用户又变成未登录。下一步最应该检查什么？",
    options: [
      {
        id: "cookie-round-trip",
        label: "检查响应是否设置会话 Cookie，以及刷新后的请求是否带回它",
        correct: true,
        feedback:
          "对。要沿着设置、保存、携带这三步检查，才能判断服务器为何无法在下一次请求识别会话。",
      },
      {
        id: "local-storage-flag",
        label: "在 localStorage 里写入 isLoggedIn=true，让页面继续显示登录态",
        correct: false,
        feedback: "前端标记只能改变页面显示，不能证明服务器认可会话，也不能代替请求中携带的凭证。",
      },
      {
        id: "database-user",
        label: "只检查数据库里的用户记录，不查看浏览器和请求头",
        correct: false,
        feedback:
          "用户记录存在不代表这次浏览器请求带有可识别的会话；还要查看 Set-Cookie 和后续 Cookie 头。",
      },
    ],
    en: {
      title:
        "The login API returns success, but a refresh makes the user signed out again. What should you inspect first?",
      options: [
        {
          id: "cookie-round-trip",
          label:
            "Check whether the response sets a session cookie and the refresh request sends it back",
          correct: true,
          feedback:
            "Correct. Follow the set, store, and send steps to learn why the server cannot recognize the session on the next request.",
        },
        {
          id: "local-storage-flag",
          label:
            "Write isLoggedIn=true to localStorage so the page keeps showing a signed-in state",
          correct: false,
          feedback:
            "A frontend flag changes display only. It does not prove that the server accepts a session or replace a request credential.",
        },
        {
          id: "database-user",
          label: "Inspect only the user record in the database, not the browser or request headers",
          correct: false,
          feedback:
            "An existing user record does not mean this browser request carries a recognizable session. Check Set-Cookie and the later Cookie header too.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查登录响应是否设置了安全的会话 Cookie，以及刷新后的受保护请求是否自动携带它。不要打印完整 Cookie 值；用 Network 和 Storage 验证刷新后仍登录，并确认真正的身份与权限判断仍在后端完成。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Check whether the login response sets a secure session cookie and whether the protected request after refresh sends it automatically. Do not print the full cookie value; use Network and Storage to verify the session survives refresh, while identity and authorization remain server-side.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-cookie-card"><span>登录响应</span><i>Set-Cookie → 浏览器 → Cookie</i><strong>后续请求：找到会话</strong></div>',
  modules: [
    {
      type: "concept-visual",
      title: "登录状态怎样随请求往返",
      visualKind: "cookie",
    },
    {
      type: "plain-explanation",
      title: "Cookie 的三步往返",
      items: [
        {
          title: "响应先提出保存要求",
          text: "服务器在响应中发送 `Set-Cookie`，浏览器根据 Cookie 的名称、作用域和安全属性决定是否保存。",
        },
        {
          title: "后续请求按条件自动携带",
          text: "访问匹配的地址时，浏览器会把可发送的 Cookie 放进 `Cookie` 请求头。HttpOnly Cookie 不能被页面脚本读取，但仍可随请求发送。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Cookie 与 localStorage 都能把数据留在浏览器，但 Cookie 会按规则进入 HTTP 请求。Cookie 本身不是完整认证系统，也不是数据库；服务器仍需验证会话、身份和每项操作的权限。敏感会话应在 HTTPS 下结合 Secure、HttpOnly，并按跨站需求选择 SameSite。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["authentication", "browser-storage"],
    },
  ],
  en: {
    quote:
      "Login succeeds, but a refresh signs the user out. Help me check whether the session cookie is set and sent back with requests.",
    tagline:
      "A cookie is a small piece of data the browser stores by server rules and sends automatically on matching later requests.",
    desc: "For example, a login response uses `Set-Cookie` to store a session identifier. When the browser later visits a matching address, it sends a `Cookie` request header so the server can find the session. A cookie is only part of the request round trip, not a complete authentication system, authorization decision, or database; sensitive sessions also need properties such as Secure, HttpOnly, and SameSite.",
    learning: {
      assumes:
        "You have seen a site stay signed in after a refresh and know that browsers can keep some site data.",
      outcome:
        "You can trace Set-Cookie, browser storage, and the later Cookie request header to inspect a session, and distinguish cookies from Web Storage and backend authentication.",
    },
    lessonPractice: {
      title:
        "The login API returns success, but a refresh makes the user signed out again. What should you inspect first?",
      options: [
        {
          id: "cookie-round-trip",
          label:
            "Check whether the response sets a session cookie and the refresh request sends it back",
          correct: true,
          feedback:
            "Correct. Follow the set, store, and send steps to learn why the server cannot recognize the session on the next request.",
        },
        {
          id: "local-storage-flag",
          label:
            "Write isLoggedIn=true to localStorage so the page keeps showing a signed-in state",
          correct: false,
          feedback:
            "A frontend flag changes display only. It does not prove that the server accepts a session or replace a request credential.",
        },
        {
          id: "database-user",
          label: "Inspect only the user record in the database, not the browser or request headers",
          correct: false,
          feedback:
            "An existing user record does not mean this browser request carries a recognizable session. Check Set-Cookie and the later Cookie header too.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Check whether the login response sets a secure session cookie and whether the protected request after refresh sends it automatically. Do not print the full cookie value; use Network and Storage to verify the session survives refresh, while identity and authorization remain server-side.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How a login state travels with requests",
        visualKind: "cookie",
      },
      {
        type: "plain-explanation",
        title: "The three steps in a cookie round trip",
        items: [
          {
            title: "The response asks the browser to store it",
            text: "The server sends `Set-Cookie` in a response, and the browser decides whether to store it from its name, scope, and security attributes.",
          },
          {
            title: "Later requests send it when conditions match",
            text: "For a matching address, the browser puts sendable cookies in the `Cookie` request header. An HttpOnly cookie cannot be read by page script but can still be sent with a request.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Cookies and localStorage can both keep data in a browser, but cookies enter HTTP requests by rule. A cookie is not a complete authentication system or a database; the server must still verify the session, identity, and permission for each action. Sensitive sessions should use Secure and HttpOnly over HTTPS and choose SameSite for the cross-site need.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["authentication", "browser-storage"],
      },
    ],
    demo: '<div class="wf-card wf-cookie-card"><span>Login response</span><i>Set-Cookie → browser → Cookie</i><strong>Next request: session found</strong></div>',
    distinctions: [
      {
        targetId: "browser-storage",
        label: "Browser storage",
        text: "{c:cookie} is automatically considered for matching HTTP requests; {c:browser-storage} is read by page code and is not automatically sent as a request header.",
      },
      {
        targetId: "authentication",
        label: "Authentication",
        text: "{c:cookie} can carry a session identifier between browser and server; {c:authentication} is the server-side process of verifying who the requester is.",
      },
    ],
  },
  distinctions: [
    {
      targetId: "browser-storage",
      label: "浏览器存储",
      text: "{c:cookie} 会按规则自动参与匹配的 HTTP 请求；{c:browser-storage} 由页面代码读取，不会自动作为请求头发送。",
    },
    {
      targetId: "authentication",
      label: "身份认证",
      text: "{c:cookie} 可以在浏览器和服务器之间携带会话标识；{c:authentication} 是服务器确认请求者身份的过程。",
    },
  ],
  prerequisites: ["http", "browser-storage"],
});
