import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "conversation-history",
  name: "Conversation History",
  cn: "对话历史",
  cat: "上下文",
  detailKind: "ai-concept",
  tagline: "对话历史是产品保存的旧消息，其中与当前问题有关的部分可以在下一次请求中再次交给模型。",
  desc: "例如用户说“把第二条改短”时，应用需要从记录中找回原来的三个标题，并把相关内容放进本次请求。聊天界面保存了全部消息，不代表模型这次收到了全部消息。",
  quote: "聊天界面里明明还有前面的内容，AI 为什么还是答错了我说的第二条？",
  lessonPractice: {
    title: "用户在很长对话后说“把第二条改短”，界面能看到所有旧消息，但模型答错了对象。怎样改进？",
    options: [
      {
        id: "relevant-history-context",
        label: "在本次请求中带回相关列表和指代，并控制无关历史的长度",
        correct: true,
        feedback: "模型需要当前所指内容才能解析“第二条”，界面可见不代表请求实际包含它。",
      },
      {
        id: "send-everything-forever",
        label: "每次永久发送完整历史，不考虑窗口、费用或无关信息",
        correct: false,
        feedback: "全量历史会持续占用空间和成本，还可能让旧目标干扰当前任务。",
      },
      {
        id: "visible-means-sent",
        label: "保持界面显示旧消息即可，不必检查请求里有没有发送",
        correct: false,
        feedback: "产品保存和展示消息是一层，组装模型输入是另一层，二者不能互相替代。",
      },
    ],
    en: {
      title:
        "After a long chat, a user says Shorten the second one. All old messages are visible, but the model edits the wrong item. How should this improve?",
      options: [
        {
          id: "relevant-history-context",
          label:
            "Include the relevant list and reference in this request while limiting unrelated history",
          correct: true,
          feedback:
            "The model needs the referenced content to resolve second; visible history does not prove it was sent.",
        },
        {
          id: "send-everything-forever",
          label: "Always send the complete history without considering window, cost, or relevance",
          correct: false,
          feedback:
            "Full history continuously consumes space and cost and may let outdated goals interfere with the task.",
        },
        {
          id: "visible-means-sent",
          label:
            "Keep old messages visible in the UI and do not inspect whether the request includes them",
          correct: false,
          feedback:
            "Saving and displaying messages is separate from assembling model input, so one cannot replace the other.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请检查这次发给模型的内容里有没有原来的三个标题。保留与“第二条”有关的消息，较早且无关的对话不用带；不要因为聊天界面还显示旧消息，就假定模型已经收到了。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Before editing the second item, confirm the referenced list is in the current context and restate the target. Keep only relevant history and summarize older material; never assume visible UI messages were sent.",
    },
  },
  aliases: ["聊天记录", "消息历史"],
  references: [
    {
      title: "管理对话状态",
      title_en: "Conversation state",
      source: "OpenAI",
      url: "https://developers.openai.com/api/docs/guides/conversation-state",
    },
  ],
  learning: {
    assumes: "用过可以连续追问的聊天产品。",
    outcome: "能说出连续对话依赖产品重新带入之前的相关消息。",
  },
  demo: '\n  <div class="ai-card-visual ai-card-history">\n    <div class="aic-history-question">“把第二条改短”</div>\n    <div class="aic-history-compare"><section class="with"><small>带回相关历史</small><span>1. 新手指南</span><span class="active">2. 完整安装说明</span><b>✓ 知道“第二条”</b></section><section class="without"><small>只发当前消息</small><strong>第二条是指什么？</strong><b>缺少指代</b></section></div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "为什么界面里看得到旧消息，AI 仍可能不知道“第二条”",
      visualKind: "conversation-history",
    },
    {
      type: "plain-explanation",
      title: "旧消息怎样重新进入下一次请求",
      items: [
        {
          title: "产品先保存旧消息",
          text: "聊天产品可以把原来的三个标题和后续回复保存在自己的记录里，供界面展示或之后查找。",
        },
        {
          title: "应用选择相关部分",
          text: "收到“把第二条改短”后，应用从记录中取回那三个标题，并把它们和新消息一起发送。",
        },
        {
          title: "模型只看实际收到的内容",
          text: "如果这次请求只有一句“把第二条改短”，模型就看不到界面里的旧标题，也无法可靠判断指代。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "对话历史说的是产品保存了哪些旧消息；无状态请求说的是每次调用仍要重新提供本轮需要的内容。保存不等于发送。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["stateless-request", "context-window", "agent-loop"],
    },
  ],
  en: {
    quote:
      "The earlier messages are still visible in the chat. Why did the AI edit the wrong second item?",
    tagline:
      "Conversation history is the earlier messages a product saves and can include again when they matter to a new request",
    desc: "When you say “make the second one shorter,” the application retrieves the three earlier titles and includes the relevant material in this request. A complete transcript in the interface does not mean the model received every message this time.",
    demo: '\n  <div class="ai-card-visual ai-card-history">\n    <div class="aic-history-question">“Make the second one shorter”</div>\n    <div class="aic-history-compare"><section class="with"><small>Relevant history included</small><span>1. Starter guide</span><span class="active">2. Full install guide</span><b>✓ Resolves “second”</b></section><section class="without"><small>Current message only</small><strong>Which second item?</strong><b>Missing referent</b></section></div>\n  </div>',
    learning: {
      assumes: "You have used a chat product that supports follow-up questions.",
      outcome:
        "You can explain that continuous chat depends on the product bringing relevant earlier messages into the next request.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why can the AI miss “the second one” when old messages are still visible?",
        visualKind: "conversation-history",
      },
      {
        type: "plain-explanation",
        title: "How old messages enter a new request",
        items: [
          {
            title: "The product saves old messages",
            text: "The chat product can keep the three titles and later replies in its own records.",
          },
          {
            title: "The application selects relevant parts",
            text: "For this request, it retrieves the three titles and sends them with the new message.",
          },
          {
            title: "The model sees only what was sent",
            text: "If the request contains only “make the second one shorter,” visible UI history cannot resolve the reference.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Conversation history is what the product has saved. A stateless request still needs the relevant material supplied again. Saved does not mean sent.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["stateless-request", "context-window", "agent-loop"],
      },
    ],
  },
  prerequisites: ["context-window"],
});
