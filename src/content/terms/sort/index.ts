import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "sort",
  name: "Sort",
  cn: "排序",
  cat: "内容展示",
  aliases: ["排序方式", "升序降序", "正序倒序"],
  tagline:
    "排序是把列表按某个字段排先后——按日期从新到旧、按金额从大到小，记录一条不少，只是换了位置。",
  desc: "例如报价列表默认按创建时间倒序，最新的一条永远在最上面；点一下「金额」列头，就变成金额最大的在前。排序和筛选是搭档但方向不同：筛选把不符合条件的藏起来，列表会变短；排序不减少任何记录，只调整先后。跟 AI 说「按创建时间倒序」比说「把最新的放上面」更准。",
  quote: "报价列表打开时最新的放最上面，金额那列能点一下按大小排。",
  references: [
    {
      title: "aria-sort 属性",
      title_en: "aria-sort attribute",
      source: "MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-sort",
    },
  ],
  learning: {
    assumes: "用过手机相册按时间排列照片，或表格里点过列头。",
    outcome: "能把「我想让某某排在前面」翻译成「按某字段升序或降序」，并分清排序和筛选。",
  },
  lessonPractice: {
    title: "想看「金额最大的几条报价」，下面哪种操作不会减少列表里的记录数？",
    options: [
      {
        id: "sort-desc",
        label: "按金额从大到小排序",
        correct: true,
        feedback: "对。排序只调整先后，所有记录都还在，金额最大的排到最上面；想看前几条看前几行。",
      },
      {
        id: "filter-range",
        label: "筛选金额大于 10,000 的记录",
        correct: false,
        feedback: "筛选会把不符合条件的记录藏起来，列表变短——数量变了，这是筛选不是排序。",
      },
      {
        id: "delete-small",
        label: "把金额小的记录删掉",
        correct: false,
        feedback: "删除直接减少数据本身，代价是记录没了；看排序不该用删除实现。",
      },
    ],
    en: {
      title:
        'To see "the largest quotes," which operation does NOT reduce the number of records in the list?',
      options: [
        {
          id: "sort-desc",
          label: "Sort by amount, largest first",
          correct: true,
          feedback:
            "Correct. Sorting only reorders—every record stays, the largest ones move to the top.",
        },
        {
          id: "filter-range",
          label: "Filter to records above 10,000",
          correct: false,
          feedback:
            "Filtering hides non-matching records and shortens the list—the count changes. That is filtering, not sorting.",
        },
        {
          id: "delete-small",
          label: "Delete the small-amount records",
          correct: false,
          feedback:
            "Deleting removes the data itself. Viewing order should never be built on deletion.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "报价列表的金额列可以点击切换从大到小和从小到大，其他列不动。改完我在手机上点一遍金额列头，确认顺序在变、记录条数不变。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Make the amount column clickable to toggle largest-first and smallest-first, leaving other columns alone. After the change, I will tap the amount header on mobile to confirm the order changes while the record count stays the same.",
    },
  },
  detailKind: "foundation-concept",
  demo: '<div class="wf-card wf-sort-card"><span class="col on">金额 ↓</span><span class="col">日期</span><span class="col">状态</span><b>点列头换顺序，记录一条不少</b></div>',
  modules: [
    {
      type: "concept-visual",
      title: "点一下「金额」列头，看看什么变了",
      visualKind: "sort",
    },
    {
      type: "plain-explanation",
      title: "排序和筛选各管什么",
      items: [
        {
          title: "排序换位置，不减数量",
          text: "按哪个字段排、从大到小还是从小到大，都只调整先后。列表还是那些记录，只是顺序变了。",
        },
        {
          title: "升序和降序",
          text: "升序是从小到大（1、2、3），降序是从大到小（3、2、1）。「最新的在最上面」通常就是按创建时间降序。",
        },
        {
          title: "默认排序要说清楚",
          text: "列表打开时的顺序就是默认排序。跟 AI 指定「默认按创建时间倒序」，能避免它随便给一个字母序。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "排序和筛选经常一起用：先筛出「跟进中」的，再按金额降序。「置顶」是另一回事——手动钉一条在最上面，其他记录顺序不动；跟 AI 说「置顶」它不会当排序做。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["filter", "search", "table"],
    },
  ],
  en: {
    quote:
      "When the quote list opens, show the newest on top, and let me tap the amount column to sort by size.",
    tagline:
      "Sorting puts a list in order by one field—newest first, or largest amount first—without removing a single record.",
    desc: 'A quote list can default to newest first, and tapping the amount header flips to largest first. Sorting and filtering partner in opposite directions: filtering hides non-matching records and shortens the list, while sorting keeps every record and only reorders. Telling an AI "sort by creation time descending" beats "put the new ones on top."',
    learning: {
      assumes: "You have sorted photos by time or clicked a table column header.",
      outcome:
        'You can turn "I want X on top" into "sort by field ascending/descending," and tell sorting from filtering.',
    },
    lessonPractice: {
      title:
        'To see "the largest quotes," which operation does NOT reduce the number of records in the list?',
      options: [
        {
          id: "sort-desc",
          label: "Sort by amount, largest first",
          correct: true,
          feedback:
            "Correct. Sorting only reorders—every record stays, the largest ones move to the top.",
        },
        {
          id: "filter-range",
          label: "Filter to records above 10,000",
          correct: false,
          feedback:
            "Filtering hides non-matching records and shortens the list—the count changes. That is filtering, not sorting.",
        },
        {
          id: "delete-small",
          label: "Delete the small-amount records",
          correct: false,
          feedback:
            "Deleting removes the data itself. Viewing order should never be built on deletion.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Make the amount column clickable to toggle largest-first and smallest-first, leaving other columns alone. After the change, I will tap the amount header on mobile to confirm the order changes while the record count stays the same.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Tap the amount header and watch what changes",
        visualKind: "sort",
      },
      {
        type: "plain-explanation",
        title: "What sorting and filtering each cover",
        items: [
          {
            title: "Ascending and descending",
            text: 'Ascending goes small to large (1, 2, 3); descending goes large to small (3, 2, 1). "Newest on top" is creation time descending.',
          },
          {
            title: "State the default sort",
            text: 'The order on open is the default sort. Specifying "newest by creation time" keeps the AI from picking an arbitrary alphabetical order.',
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: 'Sorting is not filtering: filtering narrows the list, sorting reorders it without losing a record—they often combine, filtering "following up" then sorting by amount. Pinning a row to the top is also not sorting; it manually pins one record and leaves the rest untouched.',
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["filter", "search", "table"],
      },
    ],
    demo: '<div class="wf-card wf-sort-card"><span class="col on">Amount ↓</span><span class="col">Date</span><span class="col">Status</span><b>tap a header to reorder—nothing is removed</b></div>',
    distinctions: [
      {
        targetId: "filter",
        label: "Filter",
        text: "{c:filter} hides non-matching records and shortens the list; {c:sort} reorders records without losing any.",
      },
      {
        targetId: "search",
        label: "Search",
        text: "{c:search} finds records matching keywords; {c:sort} arranges the found records by a field.",
      },
    ],
  },
  distinctions: [
    {
      targetId: "filter",
      label: "筛选",
      text: "{c:filter} 把不符合条件的记录藏起来，列表变短；{c:sort} 只调整先后，记录一条不少。",
    },
    {
      targetId: "search",
      label: "搜索",
      text: "{c:search} 按关键词找出相关记录；{c:sort} 把找出来的记录按某个字段排先后。",
    },
  ],
  prerequisites: ["table", "filter"],
});
