import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "human-in-the-loop",
  name: "Human-in-the-loop",
  cn: "人在回路",
  cat: "Agent 与工具",
  detailKind: "ai-concept",
  tagline:
    "人在回路是在 AI 工作流的关键判断或高风险动作前暂停，让人审阅、批准、拒绝或修正后再继续的机制。",
  desc: "例如旅行 Agent 可以自动搜索并比较机票，但付款出票前要展示日期、乘机人、总价和退改规则，等你批准后才继续。它不是让人盯着每一步，而是把决定权放在真正重要的暂停点。",
  quote: "攻略和机票可以让 AI 先查，但付款、出票前一定要让我确认。",
  aliases: [
    "HITL",
    "Human in the Loop",
    "人工介入",
    "人类监督",
    "人机协同确认",
    "关键节点人工审批",
  ],
  references: [
    {
      title: "人在回路",
      title_en: "Human-in-the-loop",
      source: "OpenAI Agents SDK",
      url: "https://openai.github.io/openai-agents-js/guides/human-in-the-loop/",
    },
    {
      title: "可信 Agent",
      title_en: "Towards building trustworthy agents",
      source: "Anthropic Research",
      url: "https://www.anthropic.com/research/trustworthy-agents",
    },
    {
      title: "构建有效的 Agent",
      title_en: "Building effective agents",
      source: "Anthropic",
      url: "https://www.anthropic.com/engineering/building-effective-agents",
    },
  ],
  learning: {
    assumes: "知道 AI Agent 可以调用工具并执行多步骤任务。",
    outcome:
      "能找出工作流中需要人工决定的暂停点，并说明审批前必须展示哪些事实、批准或拒绝后怎样继续。",
  },
  lessonPractice: {
    title:
      "旅行 Agent 已经找到合适航班，下一步会直接使用已保存的支付方式出票。怎样设置人在回路最合适？",
    options: [
      {
        id: "pause-before-charge",
        label: "在扣款出票前暂停，展示日期、乘机人、总价和退改规则，批准后才继续",
        correct: true,
        feedback: "对。暂停发生在不可逆动作之前，人也拿到了足够信息，可以批准、拒绝或要求修改。",
      },
      {
        id: "review-after-charge",
        label: "先自动扣款出票，完成后再通知用户检查订单",
        correct: false,
        feedback: "这时高风险动作已经发生，人工检查无法起到事前控制作用。",
      },
      {
        id: "approve-every-search",
        label: "每次搜索一个航班都要求用户确认，连只读比较也暂停",
        correct: false,
        feedback: "人在回路不等于每一步都审批；低风险、可撤销的检索可以自动完成。",
      },
    ],
    en: {
      title:
        "A travel agent has found a suitable flight and is about to ticket it with a saved payment method. Where should human-in-the-loop approval occur?",
      options: [
        {
          id: "pause-before-charge",
          label:
            "Pause before charging and ticketing, show the dates, passenger, total, and change rules, then continue only after approval",
          correct: true,
          feedback:
            "Correct. The pause occurs before the irreversible action and gives the person enough information to approve, reject, or request a change.",
        },
        {
          id: "review-after-charge",
          label: "Charge and issue the ticket automatically, then ask the user to review the order",
          correct: false,
          feedback:
            "The high-risk action has already happened, so the review cannot provide preventive control.",
        },
        {
          id: "approve-every-search",
          label: "Require approval for every flight search, including read-only comparisons",
          correct: false,
          feedback:
            "Human-in-the-loop does not mean approving every step. Low-risk, reversible searches can remain automatic.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "你可以自动搜索和比较上海到东京的周末航班，但付款和出票前必须暂停。请先列出往返日期、乘机人、含税总价、行李和退改规则；只有收到我的明确批准才能继续，拒绝或信息变化时立即停止。",
    en: {
      title: "You can say this to an AI Agent",
      text: "You may search and compare weekend flights from Shanghai to Tokyo automatically, but pause before payment and ticketing. Show the round-trip dates, passenger, total with taxes, baggage, and change rules. Continue only after my explicit approval, and stop if I reject or the information changes.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-hitl">\n    <div class="aic-hitl-head"><span><small>旅行 Agent</small><b>上海 ⇄ 东京</b></span><strong>¥4,260</strong></div>\n    <div class="aic-hitl-track"><span class="done">✓ 自动比价</span><b>→</b><span class="gate"><i>人</i>付款前确认</span><b>→</b><span>扣款出票</span></div>\n    <div class="aic-foot">⏸ 尚未扣款 · 等待你的决定</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "旅行 Agent 到哪一步必须把决定权交给人",
      visualKind: "human-in-the-loop",
    },
    {
      type: "plain-explanation",
      title: "一个有效的人工暂停点包含什么",
      items: [
        {
          title: "把暂停放在动作之前",
          text: "搜索和比较可以自动进行；扣款、出票、发布或删除等高风险动作必须先被拦住，而不是发生后再通知。",
        },
        {
          title: "给人足够的决定信息",
          text: "审批不能只有“是否继续”。界面要同时展示对象、范围、费用、规则和会造成的结果。",
        },
        {
          title: "把决定送回同一次运行",
          text: "批准后从暂停点继续，拒绝后停止；需要修改时带着人的意见回到前一步，不必让整个任务从头开始。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Guardrail 可以按规则自动拦截，人在回路则把关键判断交给人；Auth 决定谁有权限，HITL 决定什么时候必须由人作出决定。这个术语也用于数据标注和模型训练，本页只讲 Agent 运行中的审批与纠正。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["authorization", "authentication", "agent-loop", "harness-engineering"],
    },
  ],
  en: {
    quote:
      "The AI can research the itinerary and flights, but it must ask me before paying or issuing a ticket.",
    tagline:
      "Pausing an AI workflow before a critical decision or high-risk action so a person can review, approve, reject, or correct it",
    desc: "A travel agent may search and compare flights automatically, but before payment it should show the dates, passenger, total, and change rules and wait for approval. Human-in-the-loop adds decision points where they matter rather than making a person watch every step.",
    demo: '\n  <div class="ai-card-visual ai-card-hitl">\n    <div class="aic-hitl-head"><span><small>Travel Agent</small><b>Shanghai ⇄ Tokyo</b></span><strong>¥4,260</strong></div>\n    <div class="aic-hitl-track"><span class="done">✓ Compare</span><b>→</b><span class="gate"><i>You</i>Approve payment</span><b>→</b><span>Charge & ticket</span></div>\n    <div class="aic-foot">⏸ No charge yet · waiting for your decision</div>\n  </div>',
    learning: {
      assumes: "You know an AI agent can call tools and run a multi-step task.",
      outcome:
        "You can identify where a workflow needs a human decision and state what the person must see and how approval or rejection affects the run.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Where a travel agent must return control to a person",
        visualKind: "human-in-the-loop",
      },
      {
        type: "plain-explanation",
        title: "What makes a useful human decision point",
        items: [
          {
            title: "Pause before the action",
            text: "Search and comparison can run automatically. Charging, ticketing, publishing, or deletion must be blocked before the high-risk action occurs.",
          },
          {
            title: "Show enough information to decide",
            text: "An approval cannot be only “continue?” The interface should show the object, scope, cost, rules, and expected consequence.",
          },
          {
            title: "Return the decision to the same run",
            text: "Approval resumes from the pause, rejection stops it, and corrections return with human feedback without restarting the whole task.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A guardrail can block automatically by rule; human-in-the-loop gives a key judgment to a person. Auth decides who has permission, while HITL decides when a human decision is required. The term is also used in data labeling and training; this page focuses on approval and correction during an agent run.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["authorization", "authentication", "agent-loop", "harness-engineering"],
      },
    ],
  },
  prerequisites: ["ai-agent", "tool-calling"],
});
