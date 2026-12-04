import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "tool-calling",
  name: "Tool Calling",
  cn: "工具调用",
  cat: "Agent 与工具",
  detailKind: "ai-concept",
  tagline: "工具调用是 AI 请求应用执行某项操作，再读取操作结果的方式。",
  desc: "例如 AI 可以请求查询日历，应用确认权限和查询条件后才实际读取日程，再把真实结果交给 AI。删除、发送等操作仍须确认对象和范围。",
  quote: "AI 光会说不会做，怎么让它真的去查数据库、发请求？",
  aliases: ["Function Calling", "函数调用"],
  references: [
    {
      title: "工具调用指南",
      title_en: "Function calling",
      source: "OpenAI",
      url: "https://developers.openai.com/api/docs/guides/function-calling",
    },
  ],
  learning: {
    assumes: "用过会查询日历、文件或订单的聊天助手。",
    outcome: "能说出工具调用是请求，不能把模型的请求当成已执行的动作。",
  },
  lessonPractice: {
    title: "Agent 说“已经创建日历会议”，但还没有执行日历工具。此时最准确的状态是什么？",
    options: [
      {
        id: "request-not-result",
        label: "它只提出了工具调用请求；应用执行并返回结果后才能说会议已创建",
        correct: true,
        feedback: "对。模型选择工具不等于外部操作已经发生。",
      },
      {
        id: "model-done",
        label: "模型写出了会议标题，就可视为会议已经存在",
        correct: false,
        feedback: "文字和真实日历状态是两件事。",
      },
      {
        id: "skip-result",
        label: "直接告诉用户成功，不必等待工具的返回",
        correct: false,
        feedback: "工具可能失败、被拒绝或创建了不同结果，必须依据真实返回确认。",
      },
    ],
    en: {
      title:
        "An agent says a calendar meeting is created but has not run the calendar tool. What is the accurate state?",
      options: [
        {
          id: "request-not-result",
          label:
            "It has only requested a tool call; claim creation only after the app executes it and returns a result",
          correct: true,
          feedback: "Correct. Choosing a tool is not the same as an external action occurring.",
        },
        {
          id: "model-done",
          label: "A meeting title in model text means the meeting exists",
          correct: false,
          feedback: "Text and real calendar state are different things.",
        },
        {
          id: "skip-result",
          label: "Tell the user it worked without waiting for the tool response",
          correct: false,
          feedback:
            "The tool may fail, be denied, or create a different result; confirm from its real return.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先用 mock 日历或专用测试日历验证创建流程，不要写入真实日程。调用前展示时间、参会人和标题；分别模拟创建成功与权限拒绝，并按工具真实返回报告结果。若测试日历确实生成了事件，结束后删除它。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Validate meeting creation with a mock or dedicated test calendar, not a real schedule. Show the proposed time, attendees, and title before the call; simulate one success and one permission denial, reporting only from the actual tool result. Delete any event created in the test calendar afterward.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-tool-call">\n    <div class="aic-tool-request"><small>模型请求</small><code>calendar.read({ day: \"tomorrow\" })</code></div>\n    <div class="aic-tool-flow"><span class="gate"><small>应用校验</small><b>权限 ✓ 参数 ✓</b></span><i>→</i><span class="result"><small>真实结果</small><b>14:00 空闲</b></span></div>\n    <div class="aic-foot">tool call 是请求 · 工具返回才是结果</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "“查询明天下午”从工具请求到日历结果",
      visualKind: "tool-calling",
    },
    {
      type: "plain-explanation",
      title: "工具请求怎样变成真实结果",
      items: [
        {
          title: "根据工具定义发起调用请求",
          text: "工具由名称、功能说明与参数格式定义。模型根据用户需求填入参数发起 tool call，但这只是发出调用请求，模型并未直接操作外部系统。",
        },
        {
          title: "产品先校验权限与参数",
          text: "产品检查工具是否允许、参数是否合理，以及当前用户有没有执行权限。",
        },
        {
          title: "执行后的真实结果再返回模型",
          text: "只有外部工具执行后的真实数据才会带回模型，由模型整理成最终给用户的回答。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "参数长得像数据也不能直接执行；删除、发送等动作仍应检查范围和确认。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["react-pattern", "agent-loop", "structured-output"],
    },
  ],
  en: {
    quote: "AI can talk, but how do I get it to actually check the database or make a request?",
    tagline: "A model’s request for an application to run a named tool with parameters",
    desc: "A model can request a calendar lookup, but the application must validate the permissions and parameters before it reads the schedule. The returned result, not the request text, proves what happened.",
    demo: '\n  <div class="ai-card-visual ai-card-tool-call">\n    <div class="aic-tool-request"><small>Model request</small><code>calendar.read({ day: \"tomorrow\" })</code></div>\n    <div class="aic-tool-flow"><span class="gate"><small>App validates</small><b>Permission ✓ params ✓</b></span><i>→</i><span class="result"><small>Real result</small><b>2 PM available</b></span></div>\n    <div class="aic-foot">A tool call is a request · the return is the result</div>\n  </div>',
    learning: {
      assumes: "You have used a chat assistant that can look up calendars, files, or orders.",
      outcome: "You can explain that a tool call is a request, not a completed external action.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "From “check tomorrow afternoon” to a calendar result",
        visualKind: "tool-calling",
      },
      {
        type: "plain-explanation",
        title: "How a tool request becomes a real result",
        items: [
          {
            title: "Request execution based on tool definitions",
            text: "Tools are defined with a name, description, and typed parameters. The model fills parameters to request a tool call, but this is only an invocation request—the model does not run the tool directly.",
          },
          {
            title: "The application validates permissions and parameters",
            text: "It checks whether the tool is permitted, whether parameters make sense, and whether the user has access.",
          },
          {
            title: "Real execution results return to the model",
            text: "Only the executed result from the external tool comes back to the model to formulate the final answer.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "Data-shaped parameters are not permission to act. Delete and send actions still need scope checks and confirmation.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["react-pattern", "agent-loop", "structured-output"],
      },
    ],
  },
  prerequisites: ["structured-output", "api"],
});
