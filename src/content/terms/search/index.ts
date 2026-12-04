import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "search",
  name: "Search",
  cn: "搜索",
  cat: "导航",
  quote: "在项目列表顶部加搜索，输入名称或关键词后快速找到可能相关的项目。",
  tagline: "搜索是根据用户输入的关键词，从内容集合中找出可能相关结果的功能。",
  desc: "例如用户输入“预算”后，项目名称、描述或标签中包含相关词的项目出现在结果里；帮助中心也可按问题关键词找文章。它回答“我要找什么”，结果通常按匹配程度或其他规则排序，不是用固定条件缩小全部内容。",
  references: [
    {
      title: "搜索表单",
      title_en: "Search forms",
      source: "W3C WAI",
      url: "https://www.w3.org/WAI/tutorials/forms/",
    },
  ],
  learning: {
    assumes: "在网站、文件列表或帮助中心输入过关键词。",
    outcome: "能描述搜索应匹配哪些字段、空结果怎样显示，并与按固定条件筛选区分开。",
  },
  lessonPractice: {
    title: "用户想找名称或描述里提到“预算”的项目，但不知道项目状态。应该先做什么？",
    options: [
      {
        id: "keyword-search",
        label: "搜索“预算”，从名称和描述中找相关项目",
        correct: true,
        feedback: "对。目标是从用户输入的词找到候选，不是先指定一个固定分类条件。",
      },
      {
        id: "status-filter",
        label: "先筛选“未完成”，再只在剩余项目的标题里搜索“预算”",
        correct: false,
        feedback: "状态不能代表“预算”这个词出现在哪里，会遗漏仍在进行中的相关项目。",
      },
      {
        id: "chart-only",
        label: "按最近更新时间排序，再从前几页人工查找“预算”",
        correct: false,
        feedback:
          "排序只能改变查看顺序，不能定位关键词；相关项目也可能很久没有更新，人工翻页容易漏掉。",
      },
    ],
    en: {
      title:
        "A person wants projects whose name or description mentions “budget” but does not know their status. What should they use first?",
      options: [
        {
          id: "keyword-search",
          label:
            "Search for “budget” across project names and descriptions, then filter further if needed",
          correct: true,
          feedback:
            "Correct. The goal is to find candidates from a person's words, not to choose a fixed category condition first.",
        },
        {
          id: "status-filter",
          label: "Use only a Completed filter because all searches should be by status",
          correct: false,
          feedback:
            "Status cannot represent where “budget” appears and would miss relevant in-progress projects.",
        },
        {
          id: "chart-only",
          label: "Draw a status chart so the person can guess which projects are relevant",
          correct: false,
          feedback: "Charts compare data; they do not locate specific content by keyword.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请为项目列表加搜索：匹配项目名称和描述，输入“预算”能找到相关项目；无结果时显示清楚提示并允许清空关键词。不要把状态筛选混进搜索逻辑。改完后分别测试有结果、无结果和清空输入。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Add search to the project list: match project names and descriptions so “budget” finds relevant projects; show a clear empty result and let people clear the query. Do not mix status filtering into search logic. Test results, no results, and clearing the input afterward.",
    },
  },
  detailKind: "foundation-concept",
  demo: '\n  <div class="foundation-card-visual fc-search">\n    <div class="fc-search-input"><span>⌕</span><b>退款</b><i>×</i></div>\n    <div class="fc-search-results"><article><b><mark>退款</mark>政策</b><small>帮助文档</small></article><article><b>订单<mark>退款</mark>进度</b><small>项目 · 售后</small></article></div>\n    <div class="fc-foot">在名称和描述中找到 2 条候选结果</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "输入一个关键词后，结果从哪里来",
      visualKind: "search",
    },
    {
      type: "plain-explanation",
      title: "搜索怎样帮助找到候选内容",
      items: [
        {
          title: "查询来自用户表达",
          text: "用户输入名称、题目或关键词，系统在指定内容字段中寻找可能相关的项目；匹配范围要与界面提示一致，不能暗中只搜标题。",
        },
        {
          title: "结果也需要反馈",
          text: "搜索应显示正在查找、结果数量或空结果，并让用户能修改关键词或清除查询。拼写不同和排序策略可以逐步完善，但不能替代基本可发现性。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "搜索不是筛选。搜索由用户输入的词寻找候选；筛选用类别、状态、价格等已有条件缩小集合。二者可同时使用，但不应把“只看已完成”伪装成关键词搜索。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["filter", "chat-ui"],
    },
  ],
  en: {
    quote:
      "Add search above the project list so a name or keyword quickly finds potentially relevant projects.",
    tagline:
      "Search is a feature that uses a person's keywords to find potentially relevant results in a collection.",
    desc: "After someone enters “budget,” projects whose name, description, or tags contain related words can appear; a help center can find articles by problem keywords too. Search answers what someone is looking for, usually ranking results by match or another rule. It does not merely narrow everything by a fixed condition.",
    learning: {
      assumes: "You have entered a keyword in a site, file list, or help center.",
      outcome:
        "You can state which fields search should match, how an empty result should appear, and how it differs from a fixed-condition filter.",
    },
    lessonPractice: {
      title:
        "A person wants projects whose name or description mentions “budget” but does not know their status. What should they use first?",
      options: [
        {
          id: "keyword-search",
          label:
            "Search for “budget” across project names and descriptions, then filter further if needed",
          correct: true,
          feedback:
            "Correct. The goal is to find candidates from a person's words, not to choose a fixed category condition first.",
        },
        {
          id: "status-filter",
          label: "Use only a Completed filter because all searches should be by status",
          correct: false,
          feedback:
            "Status cannot represent where “budget” appears and would miss relevant in-progress projects.",
        },
        {
          id: "chart-only",
          label: "Draw a status chart so the person can guess which projects are relevant",
          correct: false,
          feedback: "Charts compare data; they do not locate specific content by keyword.",
        },
      ],
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Add search to the project list: match project names and descriptions so “budget” finds relevant projects; show a clear empty result and let people clear the query. Do not mix status filtering into search logic. Test results, no results, and clearing the input afterward.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Where results come from after one keyword is entered",
        visualKind: "search",
      },
      {
        type: "plain-explanation",
        title: "How search finds candidate content",
        items: [
          {
            title: "The query comes from the person",
            text: "Someone enters a name, topic, or keyword, and the system looks for potentially relevant items in specified fields. The matching scope should match the interface hint, not secretly search title only.",
          },
          {
            title: "Results need feedback too",
            text: "Search should show that it is working, a result count or empty state, and a way to change or clear the query. Spelling tolerance and ranking can improve later, but cannot replace basic findability.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What it is not",
        text: "Search is not filtering. Search uses words someone enters to find candidates; filters use existing conditions such as category, status, or price to shrink a collection. They can work together, but “show completed only” should not be presented as keyword search.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["filter", "chat-ui"],
      },
    ],
    demo: '\n  <div class="foundation-card-visual fc-search">\n    <div class="fc-search-input"><span>⌕</span><b>refund</b><i>×</i></div>\n    <div class="fc-search-results"><article><b><mark>Refund</mark> policy</b><small>Help article</small></article><article><b>Order <mark>refund</mark> status</b><small>Project · support</small></article></div>\n    <div class="fc-foot">2 candidate results from names and descriptions</div>\n  </div>',
    distinctions: [
      {
        targetId: "filter",
        label: "Filter",
        text: "{c:search} uses a query to find possible matches. A {c:filter} applies explicit conditions such as status, date, or category to narrow an existing result set.",
      },
    ],
  },
  aliases: ["站内搜索", "关键词搜索", "内容搜索"],
  distinctions: [
    {
      targetId: "filter",
      label: "筛选",
      text: "{c:search} 根据用户输入的关键词寻找候选内容；{c:filter} 使用状态、日期、分类等明确条件缩小现有结果集合。",
    },
  ],
  prerequisites: ["input", "list"],
});
