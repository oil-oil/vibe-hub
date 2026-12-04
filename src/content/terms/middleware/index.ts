import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "middleware",
  name: "Middleware",
  cn: "中间件",
  cat: "后端开发",
  detailKind: "foundation-concept",
  tagline: "排在请求进入具体业务接口前后按顺序执行的公共处理层，用来统一做鉴权、日志或拦截",
  desc: "例如后端有二十个需要登录的接口，把检查 Cookie 与会话的逻辑放进鉴权中间件，未登录请求在到达业务代码前就会被直接拦下并返回 401。但中间件的执行顺序和路径匹配范围非常关键：一旦把 `/login` 页面也错写进拦截范围，页面就会陷入无限重定向循环。",
  quote: "我有十几个接口都要检查登录状态、记请求日志，不想每个文件都复制一遍，该放哪？",
  aliases: ["请求中间件", "路由中间件", "HTTP Middleware"],
  prerequisites: ["http", "route"],
  distinctions: [
    {
      targetId: "route",
      label: "路由与端点",
      text: "{c:route} 负责把请求对应到某个具体业务接口并生成核心业务响应；{c:middleware} 串在路由之前或之后，对一批符合路径规则的请求执行公共逻辑，决定放行还是提前拦截。",
    },
    {
      targetId: "message-queue",
      label: "消息队列",
      text: "{c:message-queue} 常被称作“消息中间件”，是独立部署的异步任务缓冲服务；Web 框架里的 {c:middleware} 是运行在应用请求链条内部的函数层。",
    },
  ],
  references: [
    {
      title: "Express 中间件使用指南",
      title_en: "Using Middleware in Express",
      source: "Express Documentation",
      url: "https://expressjs.com/en/guide/using-middleware.html",
    },
    {
      title: "Next.js 路由中间件文档",
      title_en: "Next.js Middleware",
      source: "Next.js Documentation",
      url: "https://nextjs.org/docs/app/building-your-application/routing/middleware",
    },
  ],
  learning: {
    assumes: "知道浏览器请求会先到达后端再交给某个路由函数处理。",
    outcome:
      "能分辨哪些横切逻辑适合放进中间件，并在遇到公开页被误拦或日志漏记时，按匹配规则和执行顺序排查。",
  },
  lessonPractice: {
    title:
      "给后台加上登录鉴权中间件后，打开 `/login` 登录页也不断跳回 `/login`，浏览器报重定向次数过多。最可能的问题是什么？",
    options: [
      {
        id: "matcher-includes-login",
        label: "鉴权中间件的路径匹配范围包含了 `/login`，没有把公开登录页排除",
        correct: true,
        feedback:
          "对。未登录用户访问 `/login` 时又被同一个鉴权中间件拦住并重定向回 `/login`，形成循环；需要把公开路径从匹配规则中排除。",
      },
      {
        id: "missing-database-index",
        label: "用户表缺少索引导致登录校验超时，触发了浏览器自动重试跳转",
        correct: false,
        feedback: "慢查询会导致等待超时而不是把 `/login` 自己不断 302 重定向到 `/login`。",
      },
      {
        id: "forgot-return-json",
        label: "登录页没有改成返回 JSON 格式，中间件只允许放行接口路径",
        correct: false,
        feedback: "中间件按路径规则和逻辑决定是否放行，与页面返回 HTML 还是 JSON 没有直接关系。",
      },
    ],
    en: {
      title:
        "After adding an auth middleware, opening `/login` redirects to `/login` over and over until the browser aborts. What is the most likely cause?",
      options: [
        {
          id: "matcher-includes-login",
          label: "The middleware matcher includes `/login` instead of excluding public auth routes",
          correct: true,
          feedback:
            "Correct. An unauthenticated request to `/login` triggers the same middleware and redirects back to `/login` in a loop until public paths are excluded.",
        },
        {
          id: "missing-database-index",
          label:
            "A missing index slows down login checks and causes the browser to retry redirects",
          correct: false,
          feedback:
            "A slow database query causes timeouts, not an immediate self-redirect loop on `/login`.",
        },
        {
          id: "forgot-return-json",
          label:
            "The login page returns HTML instead of JSON, which middleware refuses to pass through",
          correct: false,
          feedback:
            "Middleware decides whether to allow or redirect based on its route matcher and rules, not whether the response is HTML or JSON.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请抽出一层请求日志中间件和一层登录鉴权中间件：先记日志再做鉴权，鉴权只匹配 `/api/orders` 和 `/dashboard` 等受保护路径，明确放行 `/login`、`/health` 和静态资源。改完后分别测试未登录访问 `/api/orders` 返回 401、访问 `/login` 正常返回 200 且没有重定向循环，同时确认日志里能看到被拦下的请求。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Extract a request-logging middleware and an auth middleware: run logging before auth, scope auth only to protected paths like `/api/orders` and `/dashboard`, and exclude `/login`, `/health`, and static assets. Verify that unauthenticated `/api/orders` returns 401, `/login` returns 200 without a redirect loop, and blocked requests still appear in logs.",
    },
  },
  demo: '<div class="ai-card-visual bk-card bk-card-mw"><div class="bk-card-shell"><div class="bk-mw-flow"><span class="bk-mw-req">请求</span><i class="bk-arrow">→</i><div class="bk-mw-step is-log"><em>1</em><b>日志</b></div><i class="bk-arrow">→</i><div class="bk-mw-step is-gate"><em>2</em><b>鉴权</b></div><i class="bk-arrow">→</i><div class="bk-mw-step is-route"><em>3</em><b>业务路由</b></div></div><div class="bk-mw-branch"><span class="bk-mw-elbow">↳ 拦截短路</span><b class="bk-mw-401">401 直接返回</b><span class="bk-mw-skip">路由跳过</span></div></div><small class="bk-card-foot">入口串起日志与鉴权，未登录提前短路拦截</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "请求穿过中间件管道时，何时放行、何时提前拦截？",
      visualKind: "middleware",
    },
    {
      type: "plain-explanation",
      title: "中间件怎样把重复检查收拢成一条管道",
      items: [
        {
          title: "按顺序流转与短路返回",
          text: "在每个接口里复制登录检查容易漏改一两处造成越权漏洞。放进中间件管道后，请求先经过日志，再经过鉴权：通过就调用 `next()` 交给业务路由，不通过就直接返回 `401` 或跳去登录，后面的业务代码根本不会执行。",
        },
        {
          title: "顺序和排除清单决定结果",
          text: "把日志中间件放在鉴权前面，被拦下的 401 请求也能留痕；反过来放就会漏掉拦截日志。改完后要测三条用例：公开页正常打开、未登录受保护接口被拦、已登录请求顺利到达业务接口。",
        },
        {
          title: "第二个场景：统一处理跨域与请求耗时",
          text: "跨域响应头（CORS）和慢请求耗时报警往往覆盖整个 API 站点；放进顶层中间件后，新增任何业务端点都会自动获得一致的响应头和耗时记录。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "仍不保证什么",
      text: "中间件不适合塞进沉重的数据库查询或复杂业务判断：它会在每个匹配请求上运行，写得太重会拖慢全站响应；另外某些框架（如边缘运行时中间件）无法使用全部 Node.js 原生能力，细粒度资源归属检查仍需留在具体业务接口里。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["authentication", "authorization", "server-log"],
    },
  ],
  en: {
    quote:
      "I have a dozen endpoints that all need login checks and request logging—where do I put that without copying it into every file?",
    tagline:
      "A shared processing layer that runs in order before or after route handlers for tasks like auth, logging, or blocking",
    desc: "When twenty endpoints require a signed-in user, putting session checks in an auth middleware stops unauthenticated requests with 401 before business code runs. Order and route matching matter: if `/login` is accidentally included in the auth matcher, the browser gets trapped in an infinite redirect loop.",
    learning: {
      assumes: "You know a backend receives an HTTP request and hands it to a route handler.",
      outcome:
        "You can decide which cross-cutting checks belong in middleware and debug blocked public pages or missing logs by inspecting matchers and execution order.",
    },
    distinctions: [
      {
        targetId: "route",
        label: "Route & Endpoint",
        text: "A {c:route} maps a path to one specific business handler; {c:middleware} runs before or after matching routes to apply shared checks and decide whether to continue or short-circuit.",
      },
      {
        targetId: "message-queue",
        label: "Message Queue",
        text: "A {c:message-queue} is a separate broker service for async jobs; web framework {c:middleware} is a chain of in-app functions wrapping incoming HTTP requests.",
      },
    ],
    demo: '<div class="ai-card-visual bk-card bk-card-mw"><div class="bk-card-shell"><div class="bk-mw-flow"><span class="bk-mw-req">Req</span><i class="bk-arrow">→</i><div class="bk-mw-step is-log"><em>1</em><b>Log</b></div><i class="bk-arrow">→</i><div class="bk-mw-step is-gate"><em>2</em><b>Auth</b></div><i class="bk-arrow">→</i><div class="bk-mw-step is-route"><em>3</em><b>Route</b></div></div><div class="bk-mw-branch"><span class="bk-mw-elbow">↳ Short-circuit</span><b class="bk-mw-401">401 Return</b><span class="bk-mw-skip">Skipped</span></div></div><small class="bk-card-foot">Chains shared checks; short-circuits 401 before handler</small></div>',
    modules: [
      {
        type: "concept-visual",
        title: "When does a request pass through middleware or stop early?",
        visualKind: "middleware",
      },
      {
        type: "plain-explanation",
        title: "How middleware turns repeated checks into one pipeline",
        items: [
          {
            title: "Ordered flow and short-circuiting",
            text: "Copying login checks across endpoints makes it easy to miss one route. With a middleware chain, each request passes through logging and auth in order: valid callers proceed via `next()`, while unauthorized requests stop immediately with 401.",
          },
          {
            title: "Order and exclusions change outcomes",
            text: "Running logging before auth records blocked 401s as well; reversing them hides rejected requests. Always verify three cases: public routes load cleanly, unauthenticated protected calls return 401, and signed-in calls reach the handler.",
          },
          {
            title: "Second scenario: shared CORS and timing",
            text: "CORS headers and slow-request timing apply across an entire API. Placing them in top-level middleware ensures every new endpoint inherits the same headers and latency logs automatically.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What this still does not guarantee",
        text: "Avoid putting heavy database queries or complex domain rules into global middleware—it runs on every matched request and slows the whole app. Edge middleware runtimes also have API limits, and per-record ownership checks still belong in the route or service layer.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["authentication", "authorization", "server-log"],
      },
    ],
  },
});
