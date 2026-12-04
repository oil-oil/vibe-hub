import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "token-cost",
  name: "Token Usage & Cost",
  cn: "Token 用量与成本",
  cat: "性能与成本",
  detailKind: "ai-concept",
  tagline: "AI 处理的文字片段会逐轮累加，费用还要按所用模型的价格计算。",
  desc: "系统规则、聊天记录、文件、工具结果和 AI 回答都会计入用量，多轮任务要把每一轮的输入和输出加总。费用还取决于模型，以及输入、输出和缓存内容的不同价格；外部工具也可能另收费。",
  quote: "这个月 API 账单炸了，钱到底花在哪了？",
  lessonPractice: {
    title: "Agent 每轮都重新发送长系统规则、完整聊天和工具结果，账单持续上涨。怎样定位并降低成本？",
    options: [
      {
        id: "per-round-usage-audit",
        label: "逐轮统计输入、输出、缓存和模型价格，裁剪无关上下文",
        correct: true,
        feedback: "多轮成本来自每次实际处理的内容和价格，分项记录才能找到重复输入与高成本环节。",
      },
      {
        id: "count-user-message-only",
        label: "只计算用户新输入的几句话，忽略系统规则、历史和工具结果",
        correct: false,
        feedback: "模型每轮读取的所有输入都会占用用量，界面上新写的文字只是其中一部分。",
      },
      {
        id: "hide-history-in-ui",
        label: "把旧消息从聊天界面隐藏，假设请求成本也会自动下降",
        correct: false,
        feedback: "显示与请求组装是两层，隐藏消息不代表后端不再发送它们。",
      },
    ],
    en: {
      title:
        "An Agent resends long system rules, full chat, and tool results every round, and the bill keeps rising. How should cost be diagnosed and reduced?",
      options: [
        {
          id: "per-round-usage-audit",
          label:
            "Track input, output, cache, and model price per round, then remove irrelevant context",
          correct: true,
          feedback:
            "Multi-round cost follows actual processed content and rates, so itemized usage reveals repeated input and expensive stages.",
        },
        {
          id: "count-user-message-only",
          label:
            "Count only the user's new sentences and ignore system rules, history, and tool results",
          correct: false,
          feedback:
            "Everything the model reads each round contributes to usage; newly visible user text is only one part.",
        },
        {
          id: "hide-history-in-ui",
          label:
            "Hide old messages in the chat interface and assume request cost falls automatically",
          correct: false,
          feedback:
            "Display and request assembly are separate, so hidden messages may still be sent by the backend.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请输出这次 Agent 任务每一轮的输入、输出、缓存 Token、所用模型和估算费用，标记重复历史与大型工具结果。先裁剪无关上下文，再评估更便宜模型；不要只统计用户新消息。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Report each Agent round's input, output, cached tokens, model, and estimated cost, marking repeated history and large tool results. Remove irrelevant context before considering a cheaper model, and never count only new user text.",
    },
  },
  aliases: ["Token 费用", "模型调用成本"],
  references: [
    {
      title: "API 价格",
      title_en: "API pricing",
      source: "OpenAI",
      url: "https://developers.openai.com/api/docs/pricing",
    },
    {
      title: "成本优化指南",
      title_en: "Cost optimization",
      source: "OpenAI",
      url: "https://developers.openai.com/api/docs/guides/cost-optimization",
    },
  ],
  learning: {
    assumes: "知道 Token 是模型处理文字的小片段。",
    outcome: "能区分多轮任务的 Token 用量与按价格表计算出的成本。",
  },
  demo: '\n  <div class="ai-card-visual ai-card-cost">\n    <div class="aic-cost-turns"><span><small>第 1 轮</small><b>输入 1.2k</b><em>输出 280</em></span><span><small>第 2 轮</small><b>输入 2.1k</b><em>输出 460</em></span><span><small>第 3 轮</small><b>输入 3.0k</b><em>输出 190</em></span></div>\n    <div class="aic-cost-total"><span>输入 × 输入价</span><i>＋</i><span>输出 × 输出价</span><b>＝ 总成本</b></div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "三轮（示意）任务的 Token 为什么不是只算最后一句回答",
      visualKind: "token-cost",
    },
    {
      type: "plain-explanation",
      title: "多轮输入输出怎样累计用量与成本",
      items: [
        {
          title: "每轮都有输入",
          text: "系统规则、聊天历史、新文件和工具结果会一次次随任务送入模型。",
        },
        {
          title: "每轮也有输出",
          text: "模型的回答、下一步建议或工具请求同样会产生输出 Token。",
        },
        {
          title: "分别按计费类别计算",
          text: "按每轮使用的模型分别汇总输入、输出、缓存等计费类别，再乘对应单价。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Token 数量相同不代表价格相同；要区分模型、输入、输出和缓存价格，外部工具费用也不能混进 Token 用量里。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["context-window", "rate-limit", "agent-loop"],
    },
  ],
  en: {
    quote: "My API bill blew up this month. What am I actually paying for?",
    tagline:
      "The cumulative model tokens in a task and the price calculated from the model’s rate card",
    desc: "System rules, chat history, files, tool results, and model output all use tokens across a multi-turn task. Cost also depends on the model and separate input, output, and cached-token prices; external tools may have their own fees.",
    demo: '\n  <div class="ai-card-visual ai-card-cost">\n    <div class="aic-cost-turns"><span><small>Turn 1</small><b>In 1.2k</b><em>Out 280</em></span><span><small>Turn 2</small><b>In 2.1k</b><em>Out 460</em></span><span><small>Turn 3</small><b>In 3.0k</b><em>Out 190</em></span></div>\n    <div class="aic-cost-total"><span>Input × input rate</span><i>＋</i><span>Output × output rate</span><b>＝ total cost</b></div>\n  </div>',
    learning: {
      assumes: "You know that tokens are pieces of text a model processes.",
      outcome:
        "You can separate token usage across a task from the cost calculated from a price sheet.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why three turns cost more than the last answer alone",
        visualKind: "token-cost",
      },
      {
        type: "plain-explanation",
        title: "How multi-turn usage and cost add up",
        items: [
          {
            title: "Every turn has input",
            text: "Rules, chat history, files, and tool results may enter the model again each turn.",
          },
          {
            title: "Every turn has output",
            text: "Responses, next-step suggestions, and tool requests also produce output tokens.",
          },
          {
            title: "Calculate each token category separately",
            text: "Add input, output, cache, and model categories, then apply the matching rates.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "The same number of tokens can cost different amounts. Do not mix external-tool charges into token usage.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["context-window", "rate-limit", "agent-loop"],
      },
    ],
  },
  prerequisites: ["token", "context-window"],
});
