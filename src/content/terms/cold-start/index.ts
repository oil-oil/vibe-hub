import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "cold-start",
  name: "Cold Start",
  cn: "冷启动",
  cat: "上线与排错",
  detailKind: "foundation-concept",
  tagline: "服务或函数在没有空闲实例时，从零拉起运行环境、加载代码并建连产生的首次额外延迟",
  desc: "例如部署在 Serverless 或按需休眠平台上的接口，闲置半小时后第一位用户点击提交要等 2.5 秒，紧接着再点一次却只要 80 毫秒。冷启动只拖慢新实例拉起后的第一次请求；如果连续点击每次都很慢，问题通常出在慢查询或代码逻辑，而不是冷启动。",
  quote: "网站放了一会儿没点，第一次打开接口卡了三四秒，再点一下却秒开，是代码写坏了吗？",
  aliases: ["函数冷启动", "实例冷启动", "Cold Boot"],
  prerequisites: ["serverless", "timeout"],
  distinctions: [
    {
      targetId: "serverless",
      label: "Serverless",
      text: "{c:serverless} 是云平台按请求自动拉起与回收后端运行环境的托管模式；{c:cold-start} 是这种按需缩容到 0 的机制在首次唤醒新实例时带来的初始化延迟现象。",
    },
    {
      targetId: "timeout",
      label: "超时",
      text: "{c:timeout} 是请求方设定的最大等待上限；{c:cold-start} 只是启动阶段耗时长，严重时可能把单次请求拖过超时上限，但并不是超时本身。",
    },
  ],
  references: [
    {
      title: "AWS Lambda 执行环境生命周期",
      title_en: "AWS Lambda Execution Environment Lifecycle",
      source: "AWS Documentation",
      url: "https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html",
    },
    {
      title: "Vercel Functions 概念：冷启动",
      title_en: "Vercel Functions Concepts: Cold Starts",
      source: "Vercel Documentation",
      url: "https://vercel.com/docs/functions/concepts#cold-starts",
    },
  ],
  learning: {
    assumes: "知道按需托管的服务在没人访问时会被平台暂停或回收。",
    outcome:
      "看到“首访慢、复访快”时，能用服务端耗时日志区分冷启动与普通慢查询，并判断该精简依赖还是保留最小常驻实例。",
  },
  lessonPractice: {
    title:
      "一个支付回调 Webhook 接口平时 90 毫秒返回，但凌晨闲置后第一笔回调耗时 3.4 秒，刚好超过支付平台 3 秒超时导致回调失败。最对症的排查和改进方向是？",
    options: [
      {
        id: "trim-init-or-warm",
        label: "核对初始化日志，精简该路由启动加载的重依赖，必要时配置最小常驻实例",
        correct: true,
        feedback:
          "对。平时 90 毫秒说明业务逻辑本身不慢，超时来自闲置后首次拉起环境的冷启动开销；减少启动包体积或保底一个热实例能直接压低首访延迟。",
      },
      {
        id: "add-db-index-only",
        label: "给所有数据库表加满索引，因为 3.4 秒一定是 SQL 查询变慢导致的",
        correct: false,
        feedback:
          "热请求只需 90 毫秒已经说明 SQL 查询并不慢，盲目加索引解决不了实例启动阶段的初始化耗时。",
      },
      {
        id: "add-frontend-spinner",
        label: "给前端页面加一个更长的加载动画，让用户耐心等待 5 秒",
        correct: false,
        feedback:
          "这是支付平台直接请求后端 Webhook，没有前端页面参与，界面动画无法避免支付平台 3 秒超时。",
      },
    ],
    en: {
      title:
        "A payment webhook endpoint normally responds in 90 ms, but the first call after an idle night takes 3.4 s and trips the provider's 3 s timeout. What is the right fix direction?",
      options: [
        {
          id: "trim-init-or-warm",
          label:
            "Check init logs, trim heavy startup imports on that route, or keep a minimum warm instance",
          correct: true,
          feedback:
            "Correct. The 90 ms warm time shows business logic is fast; the failure comes from cold-start initialization, which shrinks when you cut bundle startup work or keep one warm instance.",
        },
        {
          id: "add-db-index-only",
          label: "Index every database table because 3.4 s must come from a slow SQL query",
          correct: false,
          feedback:
            "Warm calls finish in 90 ms, proving the SQL query is already fast; extra indexes do not reduce runtime startup time.",
        },
        {
          id: "add-frontend-spinner",
          label: "Add a longer loading spinner on the frontend so users wait five seconds",
          correct: false,
          feedback:
            "The payment provider calls your backend webhook directly with a 3-second timeout, so frontend UI changes have no effect.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "这个线上接口闲置后的第一次请求要 2 秒多，第二次只要不到 100 毫秒，怀疑是冷启动偏慢。请检查该路由在启动阶段是否引入了不必要的重依赖、是否在每次初始化重复建连，帮我把非必需模块改成按需加载并复用连接池；改完后对比部署日志里的初始化耗时和热请求耗时。",
    en: {
      title: "You can say this to an AI Agent",
      text: "The first request to this deployed endpoint after sitting idle takes over 2 seconds, while the second takes under 100 ms—likely a slow cold start. Check whether the route imports unnecessary heavy packages at startup or opens extra connections during init, lazy-load optional modules and reuse the connection pool, then compare init duration vs warm duration in deployment logs.",
    },
  },
  demo: '<div class="ai-card-visual bk-card bk-card-cold"><div class="bk-card-shell"><div class="bk-cold-head"><code>POST /api/order</code><span class="fail">3s 超时红线</span></div><div class="bk-cold-wf"><div class="bk-cold-row"><div class="bk-cold-label"><b>冷启动</b><em class="fail">2,650ms</em></div><div class="bk-cold-track"><i class="bk-cold-line"></i><i class="bk-cold-init" style="width:82%">Init 2.5s</i><i class="bk-cold-run" style="width:5%"></i></div></div><div class="bk-cold-row"><div class="bk-cold-label"><b>热实例</b><em class="ok">85ms</em></div><div class="bk-cold-track"><i class="bk-cold-line"></i><i class="bk-cold-run is-warm" style="width:6%"></i><span class="bk-cold-warm-tag">85ms</span></div></div></div></div><small class="bk-card-foot">首次拉起环境慢在初始化，热请求秒开</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "冷启动和热请求，时间到底花在哪几步？",
      visualKind: "cold-start",
    },
    {
      type: "plain-explanation",
      title: "冷启动延迟从哪来，怎样判断和缓解",
      items: [
        {
          title: "多出来的 2 秒花在初始化",
          text: "按需托管平台在没人访问时会回收空闲实例以节省成本。新请求到来时必须先拉起运行环境、加载依赖代码并建立数据库连接，最后才执行业务代码；紧接着的第二次请求直接复用热实例，省掉前面三步。",
        },
        {
          title: "拿首访和复访耗时对照判断",
          text: "在平台日志里分别看 `Init Duration`（初始化耗时）和业务执行耗时：只有首访慢、复访快才是冷启动；如果连续五次都慢，应优先排查慢 SQL、外部接口或大体积返回。",
        },
        {
          title: "第二个场景：Webhook 首笔回调超时",
          text: "支付或机器人平台常给 Webhook 设 3 秒硬超时。对这类核心回调路由，应把沉重 PDF/图片库拆出该接口、复用托管连接池，必要时开启最小常驻热实例避免撞线。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "仍不保证什么",
      text: "即使优化了代码体积或做了定时预热，流量突发扩容新实例时依然可能触发冷启动；而长期保留最小常驻实例会产生持续计费，需要根据业务是否对首访延迟敏感来做成本权衡。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["connection-pool", "server-log", "monitoring"],
    },
  ],
  en: {
    quote:
      "After sitting idle, the first click on my site takes three seconds, then the second click is instant—is my code broken?",
    tagline:
      "Extra startup delay on the first request when no warm instance is running and the platform must initialize environment, code, and connections",
    desc: "On serverless or sleep-on-idle hosting, the first request after an idle period can take 2.5 seconds while the very next request takes 80 ms. Cold starts only slow down the first request hitting a fresh instance; if every back-to-back request is slow, look for slow queries or application code instead.",
    learning: {
      assumes: "You know on-demand hosting pauses or reclaims idle server instances.",
      outcome:
        "When you see a slow first call followed by fast calls, you can use server timing logs to separate cold starts from slow queries and pick the right mitigation.",
    },
    distinctions: [
      {
        targetId: "serverless",
        label: "Serverless",
        text: "{c:serverless} is the managed hosting model that scales instances up and down on demand; a {c:cold-start} is the startup latency that occurs when scaling up from zero.",
      },
      {
        targetId: "timeout",
        label: "Timeout",
        text: "A {c:timeout} is the maximum wait limit set by a caller; a {c:cold-start} is startup delay that can push a slow first call past that limit, not the limit itself.",
      },
    ],
    demo: '<div class="ai-card-visual bk-card bk-card-cold"><div class="bk-card-shell"><div class="bk-cold-head"><code>POST /api/order</code><span class="fail">3s limit</span></div><div class="bk-cold-wf"><div class="bk-cold-row"><div class="bk-cold-label"><b>Cold</b><em class="fail">2,650ms</em></div><div class="bk-cold-track"><i class="bk-cold-line"></i><i class="bk-cold-init" style="width:82%">Init 2.5s</i><i class="bk-cold-run" style="width:5%"></i></div></div><div class="bk-cold-row"><div class="bk-cold-label"><b>Warm</b><em class="ok">85ms</em></div><div class="bk-cold-track"><i class="bk-cold-line"></i><i class="bk-cold-run is-warm" style="width:6%"></i><span class="bk-cold-warm-tag">85ms</span></div></div></div></div><small class="bk-card-foot">Cold hit pays init cost; warm hit returns in 85ms</small></div>',
    modules: [
      {
        type: "concept-visual",
        title: "Cold start vs warm request: where does the extra time go?",
        visualKind: "cold-start",
      },
      {
        type: "plain-explanation",
        title: "Where cold-start latency comes from and how to verify fixes",
        items: [
          {
            title: "The extra seconds go to initialization",
            text: "On-demand platforms reclaim idle instances to save cost. A fresh instance must boot the runtime, load dependencies, and open database connections before running your handler; the next hit reuses that warm instance and skips those steps.",
          },
          {
            title: "Compare first-hit and repeat-hit logs",
            text: "Check platform logs for `Init Duration` versus handler duration: slow first hit plus fast follow-up means cold start. If five calls in a row are all slow, investigate SQL queries or upstream APIs first.",
          },
          {
            title: "Second scenario: webhook timeouts",
            text: "Payment and bot providers often enforce strict 3-second webhook timeouts. Keep heavy libraries out of webhook routes, reuse a pooled DB connection, or keep a minimum warm instance for latency-critical endpoints.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What this still does not guarantee",
        text: "Even with lean bundles or periodic pings, sudden traffic spikes still spin up new instances that experience cold starts. Keeping minimum warm instances incurs ongoing cost, so reserve it for latency-sensitive paths.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["connection-pool", "server-log", "monitoring"],
      },
    ],
  },
});
