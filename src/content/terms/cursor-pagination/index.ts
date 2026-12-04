import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "cursor-pagination",
  name: "Cursor Pagination",
  cn: "游标分页",
  cat: "接口与数据",
  detailKind: "foundation-concept",
  tagline: "用上一批末尾记录的唯一位置标记向接口拉取下一批数据，而不是按“跳过前 N 条”翻页",
  desc: "例如动态流每页返回 20 条，并附带最后一条的 `nextCursor`；用户刚看完第 1 页时顶部又插入了 2 条新动态，带着游标拉下一页依然从上次停下的位置往下接，不会把刚看过的两条重复显示一遍。但游标分页不擅长直接跳到“第 8 页”，需要随机跳页和页码分享的后台表格仍适合普通页码分页。",
  quote: "信息流往下滑加载下一页的时候，怎么总把刚才看过的几条又重复显示出来？",
  aliases: ["游标翻页", "Keyset Pagination", "Seek Pagination", "Cursor-Based Pagination"],
  prerequisites: ["api", "primary-key"],
  distinctions: [
    {
      targetId: "pagination",
      label: "分页",
      text: "{c:pagination} 是页面底部的 1、2、3 导航控件，侧重让用户定位页码；{c:cursor-pagination} 是后端接口与数据库按最后一条标记续拉数据的方式，解决实时插入造成的重复和深翻页变慢。",
    },
    {
      label: "偏移分页（OFFSET / LIMIT）",
      text: "偏移分页靠“跳过前 N 条”切页，支持直接跳第 5 页，但新记录插入会挤动位置，翻到很后面时数据库也要先数过前面全部行；游标分页直接从标记位置继续读，顺畅但不能直接跳页。",
    },
  ],
  references: [
    {
      title: "PostgreSQL：LIMIT 与 OFFSET",
      title_en: "PostgreSQL: LIMIT and OFFSET",
      source: "PostgreSQL Documentation",
      url: "https://www.postgresql.org/docs/current/queries-limit.html",
    },
    {
      title: "Relay 游标连接规范",
      title_en: "Relay GraphQL Cursor Connections Specification",
      source: "Relay",
      url: "https://relay.dev/graphql/connections.htm",
    },
  ],
  learning: {
    assumes: "见过列表“加载更多”或接口参数里的 `page=2&limit=20`。",
    outcome:
      "面对实时更新的信息流或大表列表接口，能判断何时该改用游标分页、何时仍保留页码分页，并核对返回结果是否稳定不重复。",
  },
  lessonPractice: {
    title:
      "消息流每分钟都有新记录插到顶部。用 `page=2&limit=20` 拉下一页时，刚看过的 2 条又出现在第 2 页开头。哪种改法能解决？",
    options: [
      {
        id: "switch-to-cursor",
        label: "改用游标分页，带上一批最后一条的稳定排序标记继续查询",
        correct: true,
        feedback:
          "对。游标锚定在具体记录位置上，前面插入多少条新消息都不会挤动下一页起点，因此不会重复或漏条。",
      },
      {
        id: "increase-page-size",
        label: "把每页条数从 20 改成 100，让用户少点几次翻页",
        correct: false,
        feedback:
          "增大每页条数只能推迟翻页时机，只要翻页前有新消息插入顶部，按偏移量切页仍会出现重复记录。",
      },
      {
        id: "remove-ordering",
        label: "去掉接口里的排序条件，让数据库按默认顺序返回下一页",
        correct: false,
        feedback: "没有稳定排序时数据库返回顺序本身就不固定，翻页更容易出现重复和遗漏。",
      },
    ],
    en: {
      title:
        "New items arrive at the top of a feed every minute. Fetching `page=2&limit=20` repeats the last two items from page 1. Which fix solves this?",
      options: [
        {
          id: "switch-to-cursor",
          label: "Switch to cursor pagination using the last item's stable sort marker",
          correct: true,
          feedback:
            "Correct. A cursor anchors the next query to a specific record position, so newly inserted rows at the top do not shift the next page.",
        },
        {
          id: "increase-page-size",
          label: "Raise the page size from 20 to 100 so users load fewer pages",
          correct: false,
          feedback:
            "Larger pages only delay the next fetch; any new rows inserted before the next offset request still shift rows and cause duplicates.",
        },
        {
          id: "remove-ordering",
          label: "Drop the sort order so the database returns rows in its default order",
          correct: false,
          feedback:
            "Without a deterministic sort order, database row order can change between requests and make duplicates or skipped rows worse.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把动态列表接口从 `page/offset` 改成游标分页：按 `(created_at, id)` 倒序排列，返回 `items`、`nextCursor` 和 `hasMore`，并给排序列建索引。改完后做一次验证：先拉第一批，在顶部插入 2 条新记录后再带 `nextCursor` 拉第二批，确认没有重复也没有漏掉任何一条。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Switch the feed API from `page/offset` to cursor pagination: sort by `(created_at, id)` descending, return `items`, `nextCursor`, and `hasMore`, and index the sort columns. Verify by fetching batch 1, inserting 2 new items at the top, and fetching batch 2 with `nextCursor` to confirm zero duplicates or skipped items.",
    },
  },
  demo: '<div class="ai-card-visual bk-card bk-card-cursor"><div class="bk-card-shell"><div class="bk-cur-head"><code>GET /feed?after=104</code><em class="ok">0 重复</em></div><div class="bk-cur-list"><div class="bk-cur-row is-new"><code>#107</code><span>刚插入顶部新动态</span><b>新插入</b></div><div class="bk-cur-row"><code>#105</code><span>第 1 页已浏览</span><span>已看</span></div><div class="bk-cur-row is-anchor"><code>#104</code><span>上页末尾锚点</span><b>游标</b></div><div class="bk-cur-row is-next"><code>#103</code><span>第 2 页续拉起点</span><b>无重复</b></div></div></div><small class="bk-card-foot">顶部插入新动态不挤动 #104，续拉 #103 无重复</small></div>',
  modules: [
    {
      type: "concept-visual",
      title: "新动态插入顶部后，偏移分页和游标分页有什么不同？",
      visualKind: "cursor-pagination",
    },
    {
      type: "plain-explanation",
      title: "游标分页怎样消除翻页重复和深翻页变慢",
      items: [
        {
          title: "问题与核心机制",
          text: "偏移分页靠“跳过前 3 条”定位下一页；一旦顶部新增 1 条记录，原来第 3 条被挤到第 4 位，翻页就把它重复拉回来。游标分页改用上一批末尾的唯一标记（如 `after=104`），直接查排在它后面的记录。",
        },
        {
          title: "怎样验收真的修好了",
          text: "先请求第 1 批记下 `nextCursor`，立即往列表顶部插入新记录，再带游标请求第 2 批：两批拼接后既没有重复 ID，也没有跳漏任何记录；而且翻到后面几十页响应时间依然稳定。",
        },
        {
          title: "第二个场景：海量交易流水导出",
          text: "几十万条账单或审计日志按 `OFFSET 200000` 翻页时，数据库要先把前面 20 万行扫描丢弃；改用带索引的游标顺着位置往后读，查询开销保持平稳。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "仍不保证什么",
      text: "游标分页要求排序字段组合绝对唯一（例如 `created_at` 相同时必须再加 `id` 兜底），否则时间相同的记录仍可能漏条；同时它不支持直接跳到“第 12 页”，如果业务强依赖页码直达和总页数展示，普通页码分页更合适。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["database-index", "pagination", "sql"],
    },
  ],
  en: {
    quote:
      "When I scroll down to load the next page of my feed, why do a couple of posts I just saw show up again?",
    tagline:
      "Fetching the next batch of API data from a unique marker on the last item instead of skipping N rows",
    desc: "When a feed returns 20 items plus a `nextCursor` pointing to the last row, inserting two new posts at the top does not shift where the next request starts, preventing duplicate items. However, cursor pagination cannot jump straight to page 8, so admin tables that require arbitrary page jumps still fit numbered pagination.",
    learning: {
      assumes: "You have seen 'Load more' feeds or API query parameters like `page=2&limit=20`.",
      outcome:
        "For live feeds or large tables, you can decide when to use cursor pagination versus offset pages and verify that results neither repeat nor skip rows.",
    },
    distinctions: [
      {
        targetId: "pagination",
        label: "Pagination",
        text: "{c:pagination} is the page-number navigation control in the UI; {c:cursor-pagination} is the backend data-fetching pattern that resumes from the last row's marker to prevent duplicates and slow deep pages.",
      },
      {
        label: "Offset pagination (OFFSET / LIMIT)",
        text: "Offset pagination skips the first N rows and supports jumping to page 5, but new inserts shift positions and deep offsets grow slow. Cursor pagination resumes from a marker smoothly, without random page jumps.",
      },
    ],
    demo: '<div class="ai-card-visual bk-card bk-card-cursor"><div class="bk-card-shell"><div class="bk-cur-head"><code>GET /feed?after=104</code><em class="ok">0 dupes</em></div><div class="bk-cur-list"><div class="bk-cur-row is-new"><code>#107</code><span>New post at top</span><b>New</b></div><div class="bk-cur-row"><code>#105</code><span>Seen on page 1</span><span>Seen</span></div><div class="bk-cur-row is-anchor"><code>#104</code><span>Page-1 end anchor</span><b>Cursor</b></div><div class="bk-cur-row is-next"><code>#103</code><span>Page-2 resume</span><b>Exact</b></div></div></div><small class="bk-card-foot">Top inserts never shift #104; resumes cleanly at #103</small></div>',
    modules: [
      {
        type: "concept-visual",
        title: "What happens when new posts arrive: offset vs cursor pagination",
        visualKind: "cursor-pagination",
      },
      {
        type: "plain-explanation",
        title: "How cursor pagination stops duplicates and slow deep pages",
        items: [
          {
            title: "Problem and core mechanism",
            text: "Offset pagination asks the database to skip the first 3 rows. If a new post lands at the top, the old 3rd item shifts to position 4 and gets returned again. Cursor pagination passes the last seen marker (such as `after=104`) and reads strictly after it.",
          },
          {
            title: "How to verify the fix",
            text: "Fetch page 1 and save `nextCursor`, insert new items at the top, then fetch page 2 with that cursor. Combined results should have zero duplicate IDs and zero missing items, with steady latency on deeper pages.",
          },
          {
            title: "Second scenario: exporting large ledgers",
            text: "Paging through hundreds of thousands of billing or audit rows with `OFFSET 200000` forces the database to scan and discard 200,000 rows first. An indexed cursor keeps each batch fast.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What this still does not guarantee",
        text: "The sort key must be strictly unique—add a tie-breaker such as `id` alongside `created_at` so identical timestamps do not skip rows. Cursor pagination also cannot jump directly to page 12, so keep offset pagination when page-number jumps and totals matter most.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["database-index", "pagination", "sql"],
      },
    ],
  },
});
