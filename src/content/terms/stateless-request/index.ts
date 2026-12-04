import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "stateless-request",
  name: "Stateless Request",
  cn: "无状态请求",
  cat: "请求与输出",
  detailKind: "ai-concept",
  tagline: "无状态请求是一次模型调用只依据本次收到的内容，不会自动保留上一轮输入和结果。",
  desc: "例如上一轮生成了表格，下一轮只发送“继续”，模型就不知道要继续哪张表。产品可以保存表格和聊天记录，但仍要把本轮需要的目标、表格和上一轮结果重新放进请求。",
  quote: "聊天里明明有刚才的表格，为什么只发“继续”时 AI 还是不知道要做什么？",
  lessonPractice: {
    title:
      "服务端只收到一句“继续完成刚才的表格”，请求里没有表格或上一轮结果。模型应该如何获得背景？",
    options: [
      {
        id: "rebuild-needed-context",
        label: "由应用在每次请求中重新附上当前表格、目标和相关上一轮结果",
        correct: true,
        feedback: "请求本身无状态，模型只能使用这次收到的内容，应用需要重建必要背景。",
      },
      {
        id: "model-remembers-session",
        label: "只发送“继续”，模型会根据用户账号自动恢复之前内容",
        correct: false,
        feedback: "账号或会话存在不代表模型持有旧请求，缺少背景时“继续”没有可确定对象。",
      },
      {
        id: "ui-history-is-context",
        label: "让聊天界面保留旧表格即可，不必把它加入新请求",
        correct: false,
        feedback: "界面存储服务于展示，只有实际组装进请求的内容才能被模型读取。",
      },
    ],
    en: {
      title:
        "A server receives only Continue the previous table, with no table or prior result in the request. How should the model get context?",
      options: [
        {
          id: "rebuild-needed-context",
          label:
            "Have the application attach the current table, goal, and relevant prior result to each request",
          correct: true,
          feedback:
            "The request is stateless and the model can only use current input, so the application rebuilds required background.",
        },
        {
          id: "model-remembers-session",
          label:
            "Send only Continue and let the model recover previous content from the user account",
          correct: false,
          feedback:
            "An account or session does not mean the model retains prior requests, leaving Continue without a known object.",
        },
        {
          id: "ui-history-is-context",
          label: "Keep the old table visible in the chat UI without adding it to the new request",
          correct: false,
          feedback:
            "UI storage supports display; only content assembled into the request can be read by the model.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "下一次不要只发“继续”。请把当前表格、还没完成的目标、上一轮结果和这次要输出的内容一起放进请求，并记录实际发送了什么，方便我确认模型拿到了必要背景。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Treat every model call as stateless: send the current task, required data, relevant history, and expected output. Do not send only Continue or rely on visible messages; inspect the actual request for required context.",
    },
  },
  aliases: ["无状态 API"],
  references: [
    {
      title: "管理对话状态",
      title_en: "Conversation state",
      source: "OpenAI",
      url: "https://developers.openai.com/api/docs/guides/conversation-state",
    },
  ],
  learning: {
    assumes: "用过可刷新、可重新打开的聊天或任务页面。",
    outcome: "能看懂模型只看本次收到的内容，背景由产品重新带入。",
  },
  demo: '\n  <div class="ai-card-visual ai-card-stateless">\n    <div class="aic-request-row"><section><small>请求 ①</small><span>资料：当前表格</span><b>补全价格列</b></section><i>→</i><span class="model">模型</span></div>\n    <div class="aic-request-row second"><section><small>请求 ②</small><span>当前表格 + 上轮结果</span><b>继续补全</b></section><i>→</i><span class="model">模型</span></div>\n    <div class="aic-foot">每次都重新带上本轮需要的资料</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "为什么第二次只发“继续”，模型不知道要继续什么",
      visualKind: "stateless-request",
    },
    {
      type: "plain-explanation",
      title: "下一次请求怎样重新拿到刚才的表格",
      items: [
        {
          title: "模型只收到当前请求",
          text: "第二次调用如果只有“继续”，模型看不到上一轮的表格、目标和结果，无法确定要继续什么。",
        },
        {
          title: "产品从记录中找回资料",
          text: "应用可以从自己保存的聊天或任务记录中取回当前表格、未完成目标和上一轮结果。",
        },
        {
          title: "把必要资料放进新请求",
          text: "应用把找回的资料和“继续”一起发送，模型这次才有完成任务所需的内容。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "无状态不等于产品不能保存数据。对话历史可以保存在产品里，但每次调用仍只看实际发送的内容；保存记录和提供本轮背景是两件事。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["conversation-history", "structured-output", "agent-loop"],
    },
  ],
  en: {
    quote:
      "The table is still visible in the chat. Why does the AI not know what to do when I send only “continue”?",
    tagline:
      "A stateless request is a model call that uses only what it receives this time and does not automatically retain prior input or results",
    desc: "If one request creates a table and the next contains only “continue,” the model does not know which table to continue. The product may save the table and chat, but it must include the current goal, table, and relevant result again.",
    demo: '\n  <div class="ai-card-visual ai-card-stateless">\n    <div class="aic-request-row"><section><small>Request ①</small><span>Data: current table</span><b>Complete the price column</b></section><i>→</i><span class="model">Model</span></div>\n    <div class="aic-request-row second"><section><small>Request ②</small><span>Current table + prior result</span><b>Continue filling it</b></section><i>→</i><span class="model">Model</span></div>\n    <div class="aic-foot">Each request carries the material it needs</div>\n  </div>',
    learning: {
      assumes: "You have used chat or task pages that can refresh or reopen.",
      outcome:
        "You can tell that a model sees only the material in the current request and that the product supplies the background.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "Why does a second request containing only “continue” lack a task?",
        visualKind: "stateless-request",
      },
      {
        type: "plain-explanation",
        title: "How the next request gets the earlier table",
        items: [
          {
            title: "The model receives only this request",
            text: "If the second call contains only “continue,” it lacks the earlier table, goal, and result.",
          },
          {
            title: "The product retrieves saved material",
            text: "The application can recover the current table, unfinished goal, and prior result from its records.",
          },
          {
            title: "The new request includes what is needed",
            text: "The application sends that material with “continue,” giving the model enough context this time.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Stateless does not mean the product cannot save data. Conversation history may be stored, but each model call still sees only what was actually sent.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["conversation-history", "structured-output", "agent-loop"],
      },
    ],
  },
  prerequisites: ["api", "http"],
});
