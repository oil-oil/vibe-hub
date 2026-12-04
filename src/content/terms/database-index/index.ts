import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "database-index",
  name: "Database Index",
  cn: "数据库索引",
  cat: "数据库",
  detailKind: "foundation-concept",
  tagline: "为数据表里高频查询列建立的有序查找目录，让数据库不用逐行翻完整个表",
  desc: "例如订单表涨到 50 万行后，按 `user_id` 查个人订单开始卡顿，给该列建索引就能直接定位目标行。但索引不是免费午餐：每多建一个索引，每次新增或修改记录时数据库都要顺带维护这份目录，乱给所有列加索引反而会拖慢写入并占空间。",
  quote: "数据少的时候查得飞快，现在表里几万条订单一打开就转圈，AI 说要加个索引，是啥意思？",
  aliases: ["索引", "表索引", "B-Tree 索引", "联合索引", "DB Index"],
  prerequisites: ["database", "sql"],
  distinctions: [
    {
      targetId: "primary-key",
      label: "主键",
      text: "{c:primary-key} 用来唯一标识表里的每一行且不能为空，数据库通常会自动为它建索引；{c:database-index} 是独立的查找加速结构，普通索引并不限制值重复。",
    },
    {
      targetId: "cache",
      label: "缓存",
      text: "{c:cache} 把算好的结果副本暂存在表外（如内存或 Redis），需要自己管过期和刷新；{c:database-index} 留在数据库内部，随表写入自动保持同步。",
    },
  ],
  references: [
    {
      title: "PostgreSQL 索引介绍",
      title_en: "PostgreSQL Indexes",
      source: "PostgreSQL Documentation",
      url: "https://www.postgresql.org/docs/current/indexes.html",
    },
    {
      title: "使用 EXPLAIN 查看查询计划",
      title_en: "Using EXPLAIN",
      source: "PostgreSQL Documentation",
      url: "https://www.postgresql.org/docs/current/using-explain.html",
    },
  ],
  learning: {
    assumes: "知道数据表里有多行多列，可以通过条件筛选需要的记录。",
    outcome:
      "遇到慢查询时，能根据查询条件判断是否缺索引、用执行计划核实是否命中索引，并避免盲目给整张表所有列都加索引。",
  },
  lessonPractice: {
    title:
      "订单表有 30 万条记录，页面常按 `user_id` 查询并按 `created_at` 倒序展示，现在加载很慢。怎样加索引更合理？",
    options: [
      {
        id: "targeted-composite-index",
        label: "只针对 `(user_id, created_at)` 建联合索引，并用 EXPLAIN 核对命中情况",
        correct: true,
        feedback:
          "对。索引要匹配真实高频的筛选与排序条件，并用执行计划确认从全表扫描变成索引查找，同时控制写入维护成本。",
      },
      {
        id: "index-every-column",
        label: "给订单表里的 15 个字段各建一个索引，保证任何查询都快",
        correct: false,
        feedback:
          "给每个字段都建索引会显著拖慢下单和更新写入，增加磁盘占用，而且单列索引也未必匹配组合查询。",
      },
      {
        id: "limit-without-index",
        label: "只把前端显示改成每页 10 条，表结构和索引保持不动",
        correct: false,
        feedback:
          "没有匹配索引时，数据库为了找到该用户的最新 10 条记录，依然可能需要扫描并排序大量无关行。",
      },
    ],
    en: {
      title:
        "An orders table has 300,000 rows. The page filters by `user_id` and sorts by `created_at` descending, and it is now slow. Which index choice makes sense?",
      options: [
        {
          id: "targeted-composite-index",
          label: "Add one composite index on `(user_id, created_at)` and check with EXPLAIN",
          correct: true,
          feedback:
            "Correct. Target the real filter and sort columns, then verify with EXPLAIN that the query switched from a full table scan to an index lookup while keeping write overhead low.",
        },
        {
          id: "index-every-column",
          label: "Create a separate index on all 15 columns so every possible query is fast",
          correct: false,
          feedback:
            "Indexing every column slows down inserts and updates, uses extra storage, and single-column indexes often do not help combined filter-and-sort queries.",
        },
        {
          id: "limit-without-index",
          label: "Only cut the page size to 10 rows without changing the table or indexes",
          correct: false,
          feedback:
            "Without a matching index, the database may still scan and sort huge parts of the table just to pick the latest 10 rows for that user.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "按用户查最近订单的接口在数据变多后明显变慢。请先用 `EXPLAIN ANALYZE` 看这条 SQL 现在是不是全表扫描，再为真实的 `WHERE` 和 `ORDER BY` 列写一条迁移脚本加上合适的数据库索引，不要给用不到的列乱加索引。加完后再跑一次 `EXPLAIN ANALYZE` 对比扫描行数和耗时。",
    en: {
      title: "You can say this to an AI Agent",
      text: "The endpoint that fetches a user's recent orders slowed down as data grew. Run `EXPLAIN ANALYZE` first to check if it is doing a full table scan, then add a migration with a database index matching the actual `WHERE` and `ORDER BY` columns without indexing unused fields. Run `EXPLAIN ANALYZE` again to compare scanned rows and latency.",
    },
  },
  demo: '<div class="ai-card-visual bk-card bk-card-index"><div class="bk-card-shell bk-idx-split"><div class="bk-idx-pane is-fail"><div class="bk-idx-title"><b>无索引 · 全表扫描</b></div><div class="bk-idx-rows"><span>#1</span><span>#2</span><span>…</span><span class="hit">#48,210</span><span>#50,000</span></div><div class="bk-idx-stat fail">50,000 行 · 184ms</div></div><div class="bk-idx-pane is-ok"><div class="bk-idx-title"><b>B-Tree 索引目录</b></div><div class="bk-idx-tree"><span>Root [a–z]</span><i>↓</i><span>Branch [l–m]</span><i>↓</i><b class="hit">Leaf #48,210 ✓</b></div><div class="bk-idx-stat ok">3 步 · 1.2ms</div></div></div><small class="bk-card-foot">按高频条件建索引，避免给每列乱加拖慢写入</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "有索引和没索引，数据库找一行差多少？",
      visualKind: "database-index",
    },
    {
      type: "plain-explanation",
      title: "慢查询怎样靠索引提速，又有什么代价",
      items: [
        {
          title: "从逐行翻表到查目录直达",
          text: "没有索引时，数据库只能从第 1 行翻到最后一行（全表扫描）；给 `email` 或 `(user_id, created_at)` 建索引后，数据库先查有序目录再直达目标行，表再大查询也只需几步。",
        },
        {
          title: "用执行计划看真实改善",
          text: "判断索引有没有生效，不能靠感觉，要看 `EXPLAIN` 输出：从 `Seq Scan` 变成 `Index Scan`、扫描行数大幅下降，才算真的命中索引。",
        },
        {
          title: "第二个场景：邮箱登录查账号",
          text: "用户每次登录都要按 `email` 查出对应账号；给 `email` 加唯一索引既能让登录查找保持毫秒级，也能从数据库层面阻止同一邮箱重复注册。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "仍不保证什么",
      text: "建了索引不代表所有查询都会用到它：对索引列套函数、左模糊 `%关键词` 搜索或联合索引漏掉最左列，都可能让查询退回全表扫描；而且每多一个索引都会增加写入耗时和磁盘空间。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["primary-key", "cursor-pagination", "postgresql"],
    },
  ],
  en: {
    quote:
      "Queries were instant with a few rows, but with tens of thousands of orders the page spins—AI says to add an index. What does that mean?",
    tagline:
      "An ordered lookup directory on frequently queried columns so the database avoids scanning every row",
    desc: "Once an orders table reaches 500,000 rows, filtering by `user_id` slows down until an index lets the database jump straight to matching rows. Indexes are not free: every extra index must be updated on inserts and edits, so indexing every column slows down writes and uses extra storage.",
    learning: {
      assumes:
        "You know database tables hold rows and columns that queries filter to find records.",
      outcome:
        "When a query slows down, you can check whether an index is missing, verify index usage with an execution plan, and avoid blindly indexing every column.",
    },
    distinctions: [
      {
        targetId: "primary-key",
        label: "Primary Key",
        text: "A {c:primary-key} uniquely identifies each non-null row and usually creates an index automatically; a {c:database-index} is a lookup structure that speeds up queries and does not require uniqueness unless marked unique.",
      },
      {
        targetId: "cache",
        label: "Cache",
        text: "A {c:cache} stores copied results outside the table (such as in memory or Redis) and needs expiry rules; a {c:database-index} lives inside the database and updates automatically on writes.",
      },
    ],
    demo: '<div class="ai-card-visual bk-card bk-card-index"><div class="bk-card-shell bk-idx-split"><div class="bk-idx-pane is-fail"><div class="bk-idx-title"><b>No Index · Scan</b></div><div class="bk-idx-rows"><span>#1</span><span>#2</span><span>…</span><span class="hit">#48,210</span><span>#50,000</span></div><div class="bk-idx-stat fail">50,000 rows · 184ms</div></div><div class="bk-idx-pane is-ok"><div class="bk-idx-title"><b>B-Tree Index</b></div><div class="bk-idx-tree"><span>Root [a–z]</span><i>↓</i><span>Branch [l–m]</span><i>↓</i><b class="hit">Leaf #48,210 ✓</b></div><div class="bk-idx-stat ok">3 hops · 1.2ms</div></div></div><small class="bk-card-foot">Index hot filter columns; too many indexes slow writes</small></div>',
    modules: [
      {
        type: "concept-visual",
        title: "Indexed vs unindexed: how much work changes to find one row?",
        visualKind: "database-index",
      },
      {
        type: "plain-explanation",
        title: "How an index speeds up reads and what it costs",
        items: [
          {
            title: "From row-by-row scan to directory lookup",
            text: "Without an index, the database reads every row from start to finish (a full table scan). Indexing `email` or `(user_id, created_at)` lets it jump through an ordered directory straight to matching rows.",
          },
          {
            title: "Verify with the query plan",
            text: "Do not guess whether an index worked. Run `EXPLAIN` and look for the plan switching from `Seq Scan` to `Index Scan` with far fewer rows inspected.",
          },
          {
            title: "Second scenario: email login lookup",
            text: "Every sign-in looks up an account by `email`. Adding a unique index keeps login lookups fast as accounts grow while also blocking duplicate emails at the database level.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What this still does not guarantee",
        text: "Having an index does not guarantee a query will use it: wrapping the column in a function, leading-wildcard `%search`, or skipping the leading column of a composite index can fall back to a full scan. Each extra index also adds write latency and disk usage.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["primary-key", "cursor-pagination", "postgresql"],
      },
    ],
  },
});
