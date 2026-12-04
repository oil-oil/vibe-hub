import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "filter",
  name: "Filter",
  cn: "筛选",
  cat: "内容展示",
  quote: "只显示本周、未完成、负责人是我的任务，其他任务先不看。",
  tagline: "筛选是按已有属性或条件缩小当前内容集合的功能。",
  desc: "例如任务列表可按负责人、状态和截止日期只保留符合条件的项，商品列表可按价格或尺寸缩小范围。它基于明确条件排除不符合的内容，不负责理解用户自由输入的一句话，也不等于给结果排序。",
  references: [
    {
      title: "网格模式",
      title_en: "Grid Pattern",
      source: "W3C WAI",
      url: "https://www.w3.org/WAI/ARIA/apg/patterns/grid/",
    },
  ],
  learning: {
    assumes: "在电商、任务或数据列表中按状态、价格或日期缩小过结果。",
    outcome: "能定义一个筛选条件、看懂当前已生效的条件，并区分筛选、搜索和排序各自的作用。",
  },
  lessonPractice: {
    title: "用户只想看“本周到期，而且还没完成”的任务。怎样处理最准确？",
    options: [
      {
        id: "combined-filter",
        label: "同时选择“本周到期”和“未完成”，并显示这两个条件",
        correct: true,
        feedback: "对。两个已知字段共同缩小任务集合，用户也能看见为什么有些任务没有出现。",
      },
      {
        id: "keyword-only",
        label: "输入整句话，只按任务标题匹配",
        correct: false,
        feedback: "标题未必包含“本周到期”或“未完成”，这会把结构化条件误当关键词。",
      },
      {
        id: "sort-only",
        label: "先按截止日期排序，再把已完成任务折叠到列表底部",
        correct: false,
        feedback: "排序不会排除不符合条件的任务，只会改变它们出现的顺序。",
      },
    ],
    en: {
      title:
        "A person wants only tasks due this week and not completed. Which design is most accurate?",
      options: [
        {
          id: "combined-filter",
          label:
            "Use two filters—due date is this week and status is incomplete—and show both as active above the list",
          correct: true,
          feedback:
            "Correct. Two known fields narrow the task set, and people can see why some tasks are absent.",
        },
        {
          id: "keyword-only",
          label: "Have the person type the full sentence and match only title text",
          correct: false,
          feedback:
            "Titles may not contain “due this week” or “incomplete”; that mistakes structured conditions for keywords.",
        },
        {
          id: "sort-only",
          label: "Sort by due date so other tasks naturally disappear",
          correct: false,
          feedback:
            "Sorting does not remove items that fail a condition; it only changes their order.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请给任务列表加入“本周到期”和“未完成”两个筛选条件，并在列表上方显示当前生效条件，支持单独清除和全部重置。改完后验证条件组合、无结果和重置后恢复全部任务。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add This week and Incomplete filters to the task list. Show active conditions above the list and support clearing one or resetting all. Verify combined conditions, no results, and restoration of all tasks after reset.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="foundation-card-visual fc-filter">\n    <div class="fc-filter-controls"><span>状态：待处理 ×</span><span>期限：本周 ×</span><button>重置</button></div>\n    <div class="fc-filter-list"><article><b>修复登录错误</b><small>待处理 · 本周</small></article><article><b>检查手机布局</b><small>待处理 · 本周</small></article><i>5 条 → 2 条</i></div>\n    <div class="fc-foot">条件来自任务已有字段</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "任务列表怎样只留下符合条件的项目",
      visualKind: "filter",
    },
    {
      type: "plain-explanation",
      title: "筛选按什么工作",
      items: [
        {
          title: "条件来自已有字段",
          text: "“未完成”“本周”“负责人是我”对应任务本来就有的状态、日期和负责人字段；多个条件叠加时，界面应让用户看见当前限制了什么。",
        },
        {
          title: "结果应可恢复",
          text: "清除一个条件或重置全部筛选后，用户应能回到完整集合。没有结果时要说明是筛选条件造成，而不是让人误以为数据消失。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "筛选不是搜索或排序。搜索按输入词找候选，筛选按已有属性排除项目，排序只改变当前结果的先后顺序；例如“只看未完成”不会自动让最紧急的任务排在前面。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["chart"],
    },
  ],
  en: {
    quote: "Show only tasks due this week, incomplete, and assigned to me; hide the rest for now.",
    tagline:
      "Filtering is a feature that narrows the current content collection using existing properties or conditions.",
    desc: "A task list can keep only items matching owner, status, and due date; a product list can narrow by price or size. Filtering excludes items that do not meet explicit conditions. It does not interpret a free-form sentence and is not the same as sorting results.",
    learning: {
      assumes: "You have narrowed a shopping, task, or data list by status, price, or date.",
      outcome:
        "You can define a filter condition, read the active conditions, and distinguish filtering from search and sorting.",
    },
    lessonPractice: {
      title:
        "A person wants only tasks due this week and not completed. Which design is most accurate?",
      options: [
        {
          id: "combined-filter",
          label:
            "Use two filters—due date is this week and status is incomplete—and show both as active above the list",
          correct: true,
          feedback:
            "Correct. Two known fields narrow the task set, and people can see why some tasks are absent.",
        },
        {
          id: "keyword-only",
          label: "Have the person type the full sentence and match only title text",
          correct: false,
          feedback:
            "Titles may not contain “due this week” or “incomplete”; that mistakes structured conditions for keywords.",
        },
        {
          id: "sort-only",
          label: "Sort by due date so other tasks naturally disappear",
          correct: false,
          feedback:
            "Sorting does not remove items that fail a condition; it only changes their order.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add This week and Incomplete filters to the task list. Show active conditions above the list and support clearing one or resetting all. Verify combined conditions, no results, and restoration of all tasks after reset.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How a task list keeps only items matching conditions",
        visualKind: "filter",
      },
      {
        type: "plain-explanation",
        title: "What filtering works from",
        items: [
          {
            title: "Conditions come from existing fields",
            text: "Incomplete, this week, and assigned to me map to task status, date, and owner fields. When several conditions combine, the interface should show what currently limits the list.",
          },
          {
            title: "Results should be recoverable",
            text: "Clearing one condition or resetting all filters should return people to the full collection. An empty state should say conditions caused it, not imply the data vanished.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Filtering is not search or sorting. Search finds candidates from entered words, filtering excludes by existing properties, and sorting only changes the order of current results. For example, showing incomplete tasks does not automatically put the most urgent first.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["chart"],
      },
    ],
    demo: '\n  <div class="foundation-card-visual fc-filter">\n    <div class="fc-filter-controls"><span>Status: pending ×</span><span>Due: this week ×</span><button>Reset</button></div>\n    <div class="fc-filter-list"><article><b>Fix sign-in error</b><small>Pending · this week</small></article><article><b>Check mobile layout</b><small>Pending · this week</small></article><i>5 items → 2</i></div>\n    <div class="fc-foot">Conditions come from existing task fields</div>\n  </div>',
    distinctions: [
      {
        targetId: "search",
        label: "Search",
        text: "A {c:filter} narrows the current set with explicit conditions. {c:search} uses typed words to find possibly relevant content.",
      },
    ],
  },
  aliases: ["筛选条件", "过滤", "内容筛选"],
  distinctions: [
    {
      targetId: "search",
      label: "搜索",
      text: "{c:filter} 按明确条件缩小当前集合；{c:search} 根据输入的关键词寻找可能相关的内容。",
    },
  ],
  prerequisites: ["checkbox", "select", "table"],
});
