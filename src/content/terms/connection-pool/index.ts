import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "connection-pool",
  name: "Connection Pool",
  cn: "连接池",
  cat: "数据库",
  detailKind: "foundation-concept",
  tagline: "预先维护并复用一组数据库连接的中转池，避免每次请求都重新建立和销毁连接",
  desc: "例如几十个用户同时访问接口时，如果没有连接池，每次请求都单独向数据库建连，不仅握手耗时高，还会很快把数据库最大连接数打满报 `too many clients`。用连接池把上限控在合理数值并排队复用连接，才能稳住高峰流量；但如果代码借出连接后忘记归还，连接池一样会被耗尽卡死。",
  quote: "网站人一多就报错 `too many clients already`，AI 让我换成连接池地址，这是啥？",
  aliases: ["数据库连接池", "Pooler", "DB Pool", "Connection Pooling"],
  prerequisites: ["database", "backend"],
  distinctions: [
    {
      targetId: "cache",
      label: "缓存",
      text: "{c:cache} 复用的是已经查出来的数据结果；{c:connection-pool} 复用的是后端通往数据库的通信通道，每次查询仍会去数据库读最新数据。",
    },
    {
      targetId: "message-queue",
      label: "消息队列",
      text: "{c:message-queue} 用来把耗时任务暂存起来异步消费；{c:connection-pool} 只负责调度有限的数据库连接名额，本身不把接口变成异步任务。",
    },
  ],
  references: [
    {
      title: "PostgreSQL 连接数配置（max_connections）",
      title_en: "PostgreSQL Connection Settings",
      source: "PostgreSQL Documentation",
      url: "https://www.postgresql.org/docs/current/runtime-config-connection.html",
    },
    {
      title: "PgBouncer 连接池特性说明",
      title_en: "PgBouncer Features",
      source: "PgBouncer",
      url: "https://www.pgbouncer.org/features.html",
    },
  ],
  learning: {
    assumes: "知道后端每次读写数据库都需要先和数据库建立一条连接。",
    outcome:
      "遇到 `too many clients` 或连接等待超时时，能区分是没复用连接池、连接借出未归还，还是池上限配得超过数据库承受力。",
  },
  lessonPractice: {
    title:
      "数据库最大只允许 60 条连接，现在 4 个后端实例各把连接池上限设成 30，高峰期仍然频繁报 `too many clients`。原因是什么？",
    options: [
      {
        id: "sum-exceeds-db-limit",
        label: "四个实例的连接池总上限达到 120，超过了数据库 60 条的上限",
        correct: true,
        feedback:
          "对。连接池上限是按实例生效的，必须把所有实例的总数加起来核对，或统一经过外部托管连接池收敛。",
      },
      {
        id: "pool-too-small",
        label: "单个实例 30 条连接池太小，需要继续调大到 100 才够用",
        correct: false,
        feedback:
          "继续调大单实例池上限只会让总连接需求进一步超过数据库 60 条的承载能力，报错会更早出现。",
      },
      {
        id: "missing-cache-layer",
        label: "连接池本来不能减少连接数，必须改成每次查询完立即断开",
        correct: false,
        feedback:
          "并发高峰时每请求新建再断开一样可能同时冲破 60 条上限，还会白白增加反复握手的开销。",
      },
    ],
    en: {
      title:
        "A database allows at most 60 connections. Four backend instances each set their pool max to 30, yet peak traffic still throws `too many clients`. Why?",
      options: [
        {
          id: "sum-exceeds-db-limit",
          label:
            "The combined pool cap across four instances is 120, exceeding the database's 60-connection limit",
          correct: true,
          feedback:
            "Correct. Each instance keeps its own pool, so the sum across all instances must stay within the database's limit—or be funneled through a shared external pooler.",
        },
        {
          id: "pool-too-small",
          label: "30 connections per instance is too small and should be raised to 100",
          correct: false,
          feedback:
            "Raising per-instance pool limits pushes total demand even further above the database's 60-connection ceiling.",
        },
        {
          id: "missing-cache-layer",
          label:
            "Pools cannot limit connections, so every query should open and close a fresh connection",
          correct: false,
          feedback:
            "Opening a fresh connection per request still breaks the 60-connection limit under concurrency while adding handshake overhead.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查数据库客户端是不是在每次请求或开发热重载时重复新建了连接池。把它收敛成全局复用的单例连接池，设置合理的最大连接数和等待超时，并确认异常分支也会归还连接。如果部署在 Serverless 环境，改用托管连接池地址，并用并发请求测试确认不再出现 `too many clients`。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Check whether the database client creates a new connection pool on every request or dev hot-reload. Consolidate it into a shared singleton pool with sensible max connections and acquire timeouts, and make sure error paths release connections. For serverless deployments, switch to the pooled connection string and run a concurrency test to confirm `too many clients` is gone.",
    },
  },
  demo: '<div class="ai-card-visual bk-card bk-card-pool"><div class="bk-card-shell bk-pool-topo"><div class="bk-pool-reqs"><b>6 并发</b><div class="bk-pool-dots" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i class="wait"></i><i class="wait"></i><i class="wait"></i></div><span>3 排队</span></div><i class="bk-arrow">→</i><div class="bk-pool-box"><b>连接池 · 3 槽</b><div class="bk-pool-slots"><span>#1 复用中</span><span>#2 复用中</span><span>#3 复用中</span></div></div><i class="bk-arrow">→</i><div class="bk-pool-db"><svg viewBox="0 0 36 42" class="bk-db-ico" aria-hidden="true"><ellipse cx="18" cy="8" rx="14" ry="5"/><path d="M4 8 V32 C4 35 10 37 18 37 C26 37 32 35 32 32 V8"/><path d="M4 17 C4 20 10 22 18 22 C26 22 32 20 32 17"/><path d="M4 25 C4 28 10 30 18 30 C26 30 32 28 32 25"/></svg><b>DB</b><span class="ok">平稳</span></div></div><small class="bk-card-foot">排队复用 3 条连接，防打爆最大连接数</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "高峰请求涌进来时，连接池怎样复用和排队？",
      visualKind: "connection-pool",
    },
    {
      type: "plain-explanation",
      title: "连接池怎样挡住 `too many clients` 崩溃",
      items: [
        {
          title: "复用通道而不是反复建连",
          text: "每次请求都单独建连、查完就关，不仅要反复做网络和鉴权握手，并发一上来还会瞬间打穿数据库最大连接数。连接池预先留好固定数量的通道，用完归还给下一个请求复用。",
        },
        {
          title: "看懂排队与连接泄漏",
          text: "当池里的 3 条连接都在忙，第 4 个请求会短暂排队等空位，而不是把数据库拖垮。压测时检查数据库活跃连接数是否稳定在池上限内、报错是否清零，就能确认配置生效。",
        },
        {
          title: "第二个场景：Serverless 函数扩缩容",
          text: "Serverless 会在流量突增时同时拉起几十个短命实例，如果每个实例直连数据库，很快耗尽连接槽位；中间放一层外部托管连接池（如 PgBouncer），就能把上百个函数请求收敛到十几条真实数据库连接里。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "仍不保证什么",
      text: "连接池不能让慢查询变快，也不能在代码借出连接后忘记释放时自动兜底——连接泄漏会把池迅速占满，导致所有后续请求卡到等待超时；多实例部署时还要把所有实例的连接池上限加总核对。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["serverless", "timeout", "database-index"],
    },
  ],
  en: {
    quote:
      "Whenever traffic picks up, my app crashes with `too many clients already`, and AI told me to use a pooled connection URL—what is that?",
    tagline:
      "A managed pool that reuses a bounded set of database connections instead of opening a new one per request",
    desc: "When dozens of requests hit an API at once, opening a separate database connection per request adds handshake latency and quickly exhausts the database's connection cap with `too many clients`. A connection pool reuses a capped set of channels and queues extra callers, though forgetting to release borrowed connections can still exhaust the pool.",
    learning: {
      assumes:
        "You know a backend opens a connection to the database before reading or writing data.",
      outcome:
        "When you see `too many clients` or connection acquire timeouts, you can tell whether pooling is missing, connections are leaking, or pool caps exceed database capacity.",
    },
    distinctions: [
      {
        targetId: "cache",
        label: "Cache",
        text: "A {c:cache} reuses previously fetched query results; a {c:connection-pool} reuses the network channel to the database while queries still read fresh data.",
      },
      {
        targetId: "message-queue",
        label: "Message Queue",
        text: "A {c:message-queue} buffers work for asynchronous background execution; a {c:connection-pool} only schedules limited database channels without turning requests asynchronous.",
      },
    ],
    demo: '<div class="ai-card-visual bk-card bk-card-pool"><div class="bk-card-shell bk-pool-topo"><div class="bk-pool-reqs"><b>6 Reqs</b><div class="bk-pool-dots" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i class="wait"></i><i class="wait"></i><i class="wait"></i></div><span>3 queued</span></div><i class="bk-arrow">→</i><div class="bk-pool-box"><b>Pool · 3 Slots</b><div class="bk-pool-slots"><span>#1 Active</span><span>#2 Active</span><span>#3 Active</span></div></div><i class="bk-arrow">→</i><div class="bk-pool-db"><svg viewBox="0 0 36 42" class="bk-db-ico" aria-hidden="true"><ellipse cx="18" cy="8" rx="14" ry="5"/><path d="M4 8 V32 C4 35 10 37 18 37 C26 37 32 35 32 32 V8"/><path d="M4 17 C4 20 10 22 18 22 C26 22 32 20 32 17"/><path d="M4 25 C4 28 10 30 18 30 C26 30 32 28 32 25"/></svg><b>DB</b><span class="ok">Safe</span></div></div><small class="bk-card-foot">Queues and reuses 3 slots instead of crashing the DB</small></div>',
    modules: [
      {
        type: "concept-visual",
        title: "When traffic spikes, how does a connection pool reuse and queue slots?",
        visualKind: "connection-pool",
      },
      {
        type: "plain-explanation",
        title: "How a connection pool prevents `too many clients` crashes",
        items: [
          {
            title: "Reuse channels instead of reconnecting",
            text: "Opening and tearing down a fresh database connection on every request wastes handshake time and hits the database's max-connection wall under concurrency. A pool keeps a bounded set of connections ready to borrow and return.",
          },
          {
            title: "Distinguish queueing from leaks",
            text: "When all 3 pooled slots are busy, the 4th request waits briefly instead of overwhelming the database. Under load tests, active database connections should stay flat at or below your cap with zero connection-limit errors.",
          },
          {
            title: "Second scenario: Serverless scaling",
            text: "Serverless platforms can spin up dozens of short-lived instances at once. Routing them through an external pooler such as PgBouncer funnels hundreds of function calls onto a small, safe number of database connections.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What this still does not guarantee",
        text: "A pool cannot make slow queries fast, and it cannot save you if code borrows a connection and fails to release it on an error path—leaked connections fill the pool until every caller times out. With multiple instances, always sum pool limits across all instances.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["serverless", "timeout", "database-index"],
      },
    ],
  },
});
