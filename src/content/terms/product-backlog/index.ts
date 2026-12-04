import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "product-backlog",
  name: "Product Backlog",
  cn: "产品待办列表",
  cat: "产品规划",
  detailKind: "technology",
  tagline: "按顺序维护产品未来可能需要完成的功能、修复和改进的动态清单",
  desc: "例如，行程应用收到支付故障和地图导出建议后，会根据产品目标、风险和新证据重新排列条目。靠前内容通常更清楚，但进入列表不代表已经承诺日期或一定交付。",
  quote: "把这些需求和问题整理成待办列表，先按重要程度排好，但别把每一项都当成已经答应上线。",
  aliases: ["产品积压", "产品待办", "Backlog", "Product Backlog Item", "PBI"],
  references: [
    {
      title: "Scrum 指南",
      title_en: "The Scrum Guide",
      source: "Scrum Guides",
      url: "https://scrumguides.org/scrum-guide.html",
    },
  ],
  learning: {
    assumes: "手里同时有新功能、缺陷、改进建议和技术工作，不知道它们怎样进入后续计划。",
    outcome:
      "能把候选工作整理成有顺序、会变化且逐步细化的产品待办列表，并区分待办列表、路线图和当前迭代计划。",
  },
  lessonPractice: {
    title: "支付故障影响所有订单，同时团队收到一个地图配色建议。怎样更新产品待办列表更合理？",
    options: [
      {
        id: "reorder-by-goal-risk",
        label: "核对影响后把支付故障移到前面并补充验收条件，配色建议保留在后面等待更多证据",
        correct: true,
        feedback:
          "对。列表顺序可以根据风险和证据调整；近期条目需要更清楚，较远的想法可以先保留必要信息。",
      },
      {
        id: "append-only",
        label: "所有新内容只按收到时间追加，原有顺序永远不变",
        correct: false,
        feedback: "产品待办列表是动态的。新风险和证据出现后仍保持旧顺序，会让列表失去决策作用。",
      },
      {
        id: "promise-all",
        label: "给列表里的每一项确定发布日期，并立即向用户承诺全部实现",
        correct: false,
        feedback: "进入待办列表只表示该项被记录和考虑，不等于已经承诺范围或日期。",
      },
    ],
    en: {
      title:
        "A payment failure affects every order, while the team also receives a map-color suggestion. How should the product backlog change?",
      options: [
        {
          id: "reorder-by-goal-risk",
          label:
            "Verify the impact, move the payment failure upward with clearer acceptance conditions, and keep the color idea lower while gathering evidence",
          correct: true,
          feedback:
            "Correct. The order can change with risk and evidence. Near-term items need more clarity than distant ideas.",
        },
        {
          id: "append-only",
          label: "Append every new item by arrival time and never change the existing order",
          correct: false,
          feedback:
            "A product backlog is dynamic. Keeping the old order after new risk appears removes its decision value.",
        },
        {
          id: "promise-all",
          label: "Assign a release date to every item and promise that all of them will ship",
          correct: false,
          feedback:
            "Being in the backlog means an item is considered, not that its scope or release date is committed.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请把这批功能、缺陷和改进建议整理成产品待办列表。根据我提供的产品目标、用户影响、风险和证据提出顺序，并分别说明理由；没有数据的判断标成假设。靠前条目补充问题、范围和验收条件，较远条目保持简洁。先给排序建议，不要自行承诺发布日期或删除低优先级内容。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Organize these features, defects, and improvements into a product backlog. Propose an order using the product goal, user impact, risk, and evidence I provide, and explain each choice. Mark unsupported judgments as assumptions. Add the problem, scope, and acceptance conditions to near-term items while keeping distant items brief. Recommend the order without promising dates or deleting lower items.",
    },
  },
  demo: '<div class="product-mini backlog-mini"><span><b>1</b>支付失败修复</span><span><b>2</b>行程自动保存</span><span><b>3</b>地图配色建议</span></div>',
  modules: [
    {
      type: "concept-visual",
      title: "新风险出现后，产品待办列表怎样重新排序",
      visualKind: "product-backlog",
    },
    {
      type: "plain-explanation",
      title: "产品待办列表怎样支持持续取舍",
      items: [
        {
          title: "收纳不同类型的候选工作",
          text: "功能、缺陷、体验改进和必要技术工作都可以进入列表，但每项都要能说明它与产品目标的关系。",
        },
        {
          title: "用顺序表达当前判断",
          text: "排序综合价值、风险、依赖和证据，不是给每项贴一个永远不变的高、中、低标签。",
        },
        {
          title: "越靠近实施越具体",
          text: "近期条目需要清楚的范围和完成条件，远期想法可以等待更多信息后再拆分和估算。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "{c:product-backlog} 保存并排列候选工作；{c:product-roadmap} 解释一段时间内的目标和方向；{c:gantt-chart} 才把已经选定的任务放到具体时间轴上。待办列表中的条目不自动等于交付承诺。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["product-roadmap", "gantt-chart"],
    },
  ],
  en: {
    quote:
      "Put these requests and problems into an ordered backlog, but do not treat every item as a delivery promise.",
    tagline:
      "A dynamic, ordered list of features, fixes, and improvements that a product may need next",
    desc: "When a trip app receives both a payment incident and a map-export idea, the team can reorder items using product goals, risk, and new evidence. Items near the top are usually clearer, but backlog inclusion does not promise a date or delivery.",
    demo: '<div class="product-mini backlog-mini"><span><b>1</b>Fix payment failure</span><span><b>2</b>Autosave trips</span><span><b>3</b>Map color idea</span></div>',
    learning: {
      assumes:
        "You have features, defects, improvements, and technical work competing for attention.",
      outcome:
        "You can maintain an ordered, evolving, progressively refined product backlog and distinguish it from a roadmap or current delivery plan.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Reorder a product backlog when a new risk appears",
        visualKind: "product-backlog",
      },
      {
        type: "plain-explanation",
        title: "How a product backlog supports ongoing choices",
        items: [
          {
            title: "Collect different kinds of candidate work",
            text: "Features, defects, experience improvements, and necessary technical work can all enter the list.",
          },
          {
            title: "Use order to express the current judgment",
            text: "Order reflects value, risk, dependencies, and evidence rather than a permanent priority label.",
          },
          {
            title: "Add detail as work gets closer",
            text: "Near-term items need clear scope and completion conditions; distant ideas can wait for more evidence.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A {c:product-backlog} orders candidate work, a {c:product-roadmap} communicates goals and direction, and a {c:gantt-chart} schedules selected tasks. A backlog item is not automatically a delivery commitment.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["product-roadmap", "gantt-chart"],
      },
    ],
  },
  prerequisites: ["prd"],
});
