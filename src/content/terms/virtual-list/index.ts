import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "virtual-list",
  name: "Virtual List",
  cn: "虚拟列表",
  cat: "内容展示",
  quote: "这个日志列表有五千条数据，一打开页面就卡死，滚轮都拖不动了。",
  tagline:
    "长列表只渲染当前视口可见的那十几条及少量上下缓冲项，用上下占位高度模拟完整滚动条的性能优化方式。",
  desc: "例如 10,000 条聊天记录、订单明细或实时日志，全部插入 DOM 会让页面排版和内存迅速爆掉；虚拟列表只维持约 10–20 个真实节点，随滚动位置动态替换内容。它不同于分页（按页切分）和无限滚动（越滚挂载的旧节点越多），代价是浏览器原生 `Ctrl+F` 无法搜到未挂载行，几十上百条的短列表无需过早引入。",
  aliases: ["虚拟滚动", "列表虚拟化", "Virtual Scroll", "Windowing", "List Virtualization"],
  prerequisites: ["list", "dom", "overflow"],
  references: [
    {
      title: "使用虚拟化优化超长列表",
      title_en: "Virtualize large lists with react-window",
      source: "web.dev",
      url: "https://web.dev/articles/virtualize-long-lists-react-window",
    },
    {
      title: "TanStack Virtual 文档简介",
      title_en: "TanStack Virtual Introduction",
      source: "TanStack",
      url: "https://tanstack.com/virtual/latest/docs/introduction",
    },
  ],
  distinctions: [
    {
      targetId: "pagination",
      label: "分页",
      text: "{c:pagination} 把数据按第 1 页、第 2 页切分供用户点击翻页；{c:virtual-list} 保留一条连续可拖动的长滚动条，只在底层回收复用可见窗口内的 DOM 节点。",
    },
    {
      targetId: "list",
      label: "列表",
      text: "{c:list} 是逐条展示同类信息的界面组件；{c:virtual-list} 是当列表达到数千甚至上万条时，为了防止页面卡死而采用的按视口窗口渲染技术。",
    },
  ],
  learning: {
    assumes: "浏览过很长的聊天记录、表格或日志页面，知道页面条目过多时会卡顿。",
    outcome:
      "能区分虚拟列表、分页与普通长列表的适用边界，知道引入虚拟列表会带来哪些搜索与动态行高代价。",
  },
  lessonPractice: {
    title:
      "后台有两张列表：一处是只有 45 人的团队成员名单（管理员习惯用浏览器 Ctrl+F 找人），另一处是 8,000 条实时操作日志流。应该怎样选择渲染方案？",
    options: [
      {
        id: "virtual-logs-only",
        label: "只给 8,000 条日志流用虚拟列表，45 人名单保持普通渲染以保留原生 Ctrl+F",
        feedback:
          "对。虚拟列表能避免上千条日志拖垮 DOM，但屏幕外条目不在 DOM 中会导致浏览器自带 Ctrl+F 搜不到；45 条数据量极小，普通渲染更简单且支持原生查找。",
        correct: true,
      },
      {
        id: "virtual-both",
        label: "两处列表统一改用虚拟列表，只要页面里有列表组件就先做虚拟化优化",
        feedback:
          "45 条普通节点对浏览器几乎零负担，强行虚拟化反而破坏管理员熟悉的 Ctrl+F 页面查找并增加动态行高复杂度。",
        correct: false,
      },
      {
        id: "infinite-scroll",
        label: "把 8,000 条日志改成无限滚动加载，这样一路滑到底时页面节点数就不会增长",
        feedback:
          "普通无限滚动只会不断往 DOM 里追加新条目而不会回收旧条目，滚到后面节点依然会累积到数千个并引发卡顿。",
        correct: false,
      },
    ],
    en: {
      title:
        "An admin app has two lists: a 45-person team directory (where admins rely on browser Ctrl+F) and an 8,000-row live activity log. How should you render them?",
      options: [
        {
          id: "virtual-logs-only",
          label:
            "Virtualize only the 8,000-row log stream and keep the 45-row directory normally rendered",
          feedback:
            "Correct. Virtualization keeps thousands of log rows smooth, while normal rendering for 45 rows stays effortless and preserves native Ctrl+F.",
          correct: true,
        },
        {
          id: "virtual-both",
          label: "Virtualize both lists upfront because every list component should be virtualized",
          feedback:
            "45 DOM rows cost almost nothing; virtualizing them unnecessarily breaks native Ctrl+F lookup and adds row-measurement complexity.",
          correct: false,
        },
        {
          id: "infinite-scroll",
          label:
            "Use plain infinite scroll on the 8,000-row log so the DOM node count stops growing",
          feedback:
            "Plain infinite scroll keeps appending rows without unmounting earlier ones, so scrolling far down still bloats the DOM and causes lag.",
          correct: false,
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "这个日志列表超过 5,000 条，打开和滚动都很卡。请改用虚拟列表（如 `@tanstack/react-virtual`），只渲染当前可见区域加少量上下缓冲项，并在顶部提供内置关键词搜索框来弥补浏览器 `Ctrl+F` 搜不到屏幕外行的限制。改完后导入 5,000 条测试数据，检查快速拖滚动条时不白屏、DOM 节点数保持在几十个以内。",
    en: {
      title: "You can say this to an AI Agent",
      text: "This log list has over 5,000 rows and freezes on open and scroll. Switch it to a virtual list (such as `@tanstack/react-virtual`) that renders only the visible rows plus a small overscan buffer, and add an in-app search filter since browser `Ctrl+F` cannot search unmounted rows. Test with 5,000 rows to verify smooth scrolling, no blank flashes, and low mounted DOM node count.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="fe-card"><div class="fe-card-head"><strong>1,000 条数据 · 仅挂 9 个节点</strong><span class="fe-card-tag ok">按窗口渲染</span></div><div class="fe-card-vl-bars"><div class="fe-card-vl-spacer">上方空白占位（未挂载 #1 – #478）</div><div class="fe-card-vl-window"><span>可见窗口 + 缓冲</span><span>#479 – #487</span></div><div class="fe-card-vl-spacer">下方空白占位（未挂载 #488 – #1000）</div></div></div>',
  modules: [
    {
      type: "concept-visual",
      title: "滚动 1,000 条日志，看全量渲染与虚拟列表挂载的节点数差距",
      visualKind: "virtual-list",
    },
    {
      type: "plain-explanation",
      title: "使用虚拟列表前要权衡的两件事",
      items: [
        {
          title: "先给容器定高度，再处理固定或动态行高",
          text: "虚拟列表依赖一个有明确高度的滚动容器（如固定像素或 `flex: 1; min-height: 0`）来算出当前可见哪几行。每行高度固定时计算最快；如果内容长短不一，需要支持动态行高测量，避免滚动条跳动。",
        },
        {
          title: "补上站内搜索，弥补 Ctrl+F 盲区",
          text: "因为屏幕外的条目暂时不在 DOM 里，用户按浏览器自带的 `Ctrl+F` / `⌘F` 找不到它们。凡是上了虚拟列表的日志、表格或消息区，最好配套提供站内关键词筛选或跳转输入框。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "几十上百条的短列表不要盲目虚拟化",
      text: "只有几十到两三百条轻量卡片或名单时，浏览器直接渲染完全流畅。过早引入虚拟列表不仅让键盘导航、原生页内查找和打印整页变复杂，还容易在内容换行变高时出现列表重叠或空白闪烁。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["list", "pagination", "scrollbar"],
    },
  ],
  en: {
    quote:
      "This log viewer has 5,000 rows and the whole page freezes as soon as it opens—even scrolling stutters.",
    tagline:
      "A long-list rendering technique that mounts only the rows visible in the viewport plus a small buffer while using spacer heights to preserve the full scrollbar.",
    desc: "Mounting 10,000 chat messages, ledger rows, or log lines at once overwhelms browser layout and memory; a virtual list keeps only ~10–20 real DOM nodes alive and swaps their data as you scroll. Unlike pagination (splitting into discrete pages) or infinite scroll (which keeps appending nodes without recycling earlier ones), virtualization trades away native `Ctrl+F` over off-screen rows and is unnecessary for short lists.",
    demo: '<div class="fe-card"><div class="fe-card-head"><strong>1,000 items · 9 DOM nodes</strong><span class="fe-card-tag ok">Windowed</span></div><div class="fe-card-vl-bars"><div class="fe-card-vl-spacer">Top spacer (unmounted #1 – #478)</div><div class="fe-card-vl-window"><span>Visible + buffer</span><span>#479 – #487</span></div><div class="fe-card-vl-spacer">Bottom spacer (unmounted #488 – #1000)</div></div></div>',
    learning: {
      assumes:
        "You have scrolled long tables, logs, or chat histories and noticed pages slowing down with too many rows.",
      outcome:
        "Choose correctly among virtual lists, pagination, and normal lists, and account for trade-offs like in-page search and dynamic row heights.",
    },
    distinctions: [
      {
        targetId: "pagination",
        label: "Pagination",
        text: "{c:pagination} splits data into discrete pages such as Page 1 and Page 2. A {c:virtual-list} keeps one continuous scrollbar while mounting only the rows currently in view.",
      },
      {
        targetId: "list",
        label: "List",
        text: "A {c:list} is the UI component for displaying a series of items. A {c:virtual-list} is the windowed rendering optimization used when a list grows to thousands of items and lags the browser.",
      },
    ],
    lessonPractice: {
      title:
        "An admin app has two lists: a 45-person team directory (where admins rely on browser Ctrl+F) and an 8,000-row live activity log. How should you render them?",
      options: [
        {
          id: "virtual-logs-only",
          label:
            "Virtualize only the 8,000-row log stream and keep the 45-row directory normally rendered",
          feedback:
            "Correct. Virtualization keeps thousands of log rows smooth, while normal rendering for 45 rows stays effortless and preserves native Ctrl+F.",
          correct: true,
        },
        {
          id: "virtual-both",
          label: "Virtualize both lists upfront because every list component should be virtualized",
          feedback:
            "45 DOM rows cost almost nothing; virtualizing them unnecessarily breaks native Ctrl+F lookup and adds row-measurement complexity.",
          correct: false,
        },
        {
          id: "infinite-scroll",
          label:
            "Use plain infinite scroll on the 8,000-row log so the DOM node count stops growing",
          feedback:
            "Plain infinite scroll keeps appending rows without unmounting earlier ones, so scrolling far down still bloats the DOM and causes lag.",
          correct: false,
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "This log list has over 5,000 rows and freezes on open and scroll. Switch it to a virtual list (such as `@tanstack/react-virtual`) that renders only the visible rows plus a small overscan buffer, and add an in-app search filter since browser `Ctrl+F` cannot search unmounted rows. Test with 5,000 rows to verify smooth scrolling, no blank flashes, and low mounted DOM node count.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Scroll 1,000 log rows to compare full render vs virtual list DOM counts",
        visualKind: "virtual-list",
      },
      {
        type: "plain-explanation",
        title: "Two practical details before adding virtualization",
        items: [
          {
            title: "Bound the scroll container height and plan for row heights",
            text: "A virtual list needs a scroll container with a known height to calculate the visible slice. Fixed row heights are fastest; variable-height messages or wrapped cells require dynamic measurement so the scrollbar does not jump.",
          },
          {
            title: "Provide in-app search to replace browser Ctrl+F",
            text: "Because off-screen rows are not in the DOM, native `Ctrl+F` / `⌘F` cannot find them. Pair any virtualized log, table, or feed with built-in filtering or jump-to-row search.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Skip virtualization for short lists",
        text: "Lists with a few dozen to a couple hundred lightweight items render smoothly on their own. Virtualizing them early complicates keyboard navigation, native find-in-page, and printing without noticeable gain.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["list", "pagination", "scrollbar"],
      },
    ],
  },
});
