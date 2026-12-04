import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "ai-agent",
  name: "AI Agent",
  cn: "AI Agent",
  cat: "Agent 与工具",
  detailKind: "ai-concept",
  tagline: "具备目标感知、自主规划、工具调用与多步执行能力的 AI 系统。",
  desc: "例如你让它整理会议，它可以读取会议记录、提取决定和待办，再写进文档；每一步会根据实际结果决定下一步。它能使用哪些文件和工具、何时必须确认，仍由产品权限和规则决定。",
  quote: "我不想一步步指挥，能不能给个目标，让它自己想办法完成？",
  aliases: ["智能体", "智能代理", "Agent"],
  references: [
    {
      title: "构建有效的 AI Agent",
      title_en: "Building effective agents",
      source: "Anthropic",
      url: "https://www.anthropic.com/engineering/building-effective-agents?subjects=alignment",
    },
  ],
  learning: {
    assumes: "见过 AI 读取文件、调用工具或分步骤完成任务。",
    outcome: "能根据“下一步由谁决定”区分一次模型回答、预设工作流和 AI Agent。",
  },
  lessonPractice: {
    title: "下面哪一种更符合 AI Agent，而不是单次回答或预先写死的工作流？",
    options: [
      {
        id: "dynamic-debugging",
        label: "它先读报错和相关文件，再根据测试结果自行决定继续定位、修改还是请求人工判断",
        correct: true,
        feedback:
          "对。步骤不是预先固定的，模型会用环境中的真实观察决定下一步，同时仍受工具和停止条件控制。",
      },
      {
        id: "single-summary",
        label: "模型收到一篇文章，只返回一次摘要，不读取外部信息也不继续行动",
        correct: false,
        feedback: "这是一次模型生成，没有围绕环境反馈反复选择行动。",
      },
      {
        id: "fixed-sequence",
        label: "代码固定执行“分类、翻译、发送”三步，模型不能改变顺序或选择其他工具",
        correct: false,
        feedback: "这是预设工作流：模型参与其中，但运行路径由代码提前决定。",
      },
    ],
    en: {
      title:
        "Which example is best described as an AI agent rather than a single response or a predefined workflow?",
      options: [
        {
          id: "dynamic-debugging",
          label:
            "It reads the error and relevant files, then uses test results to decide whether to investigate, edit, or ask for human judgment",
          correct: true,
          feedback:
            "Correct. The path is not fixed in advance: the model chooses actions from real observations while tools and stopping conditions still constrain it.",
        },
        {
          id: "single-summary",
          label:
            "A model receives one article and returns one summary without external information or follow-up action",
          correct: false,
          feedback:
            "That is a single generation, not a loop of actions chosen from environmental feedback.",
        },
        {
          id: "fixed-sequence",
          label:
            "Code always runs classify, translate, and send in that order, and the model cannot change the path or choose another tool",
          correct: false,
          feedback:
            "That is a predefined workflow: a model participates, but code decides the route in advance.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "这个登录失败的原因还不清楚。请先读取报错和相关代码，再自己选择必要的检查；每次修改后运行对应测试。不要改登录以外的功能，也不要读取真实密钥。测试通过就停下并说明证据，遇到需要产品判断的地方先问我。",
    en: {
      title: "You can say this to an AI Agent",
      text: "The cause of this sign-in failure is unclear. Read the error and relevant code first, then choose the checks you need. Run the relevant test after each change. Do not alter unrelated features or read real secrets. Stop when tests pass and show the evidence; ask me before making a product decision.",
    },
  },
  demo: '\n  <div class="ai-card-visual ai-card-agent">\n    <div class="aic-goal"><small>目标</small><b>修复小屏导航溢出</b></div>\n    <div class="aic-agent-work"><span class="aic-agent-core"><i>✦</i><b>Agent</b><small>根据结果决定下一步</small></span><div class="aic-tool-list"><span>读 nav.jsx</span><span>改媒体查询</span><span class="ok">✓ 构建通过</span></div></div>\n    <div class="aic-foot">达到条件 → 停止并汇报证据</div>\n  </div>',
  modules: [
    {
      type: "concept-visual",
      title: "修复一个未知原因的错误时，谁决定下一步",
      visualKind: "ai-agent",
    },
    {
      type: "plain-explanation",
      title: "目标怎样经过行动与观察变成结果",
      items: [
        {
          title: "目标先确定边界",
          text: "用户说明要解决的问题、不可改动的范围和成功标准，运行时再把可用工具与当前环境交给模型。",
        },
        {
          title: "模型动态选择行动",
          text: "模型根据眼前信息决定先读哪个文件、运行哪项检查；工具返回的文件内容或测试结果会影响下一步。",
        },
        {
          title: "运行时控制继续与停止",
          text: "产品校验工具请求、记录进度，并在成功、失败、达到上限或需要人工判断时结束或暂停。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "“Agent”在不同产品里用法并不完全一致。判断时看模型是否会依据观察动态选择步骤，而不是只看产品名称；自主选择也不代表拥有无限权限，真实动作仍受工具、沙箱、确认和停止条件约束。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["context-engineering", "mcp", "agent-loop"],
    },
  ],
  en: {
    quote:
      "I don't want to direct every step. Can I give it a goal and let it figure out how to finish it?",
    tagline:
      "An AI system that can plan steps, use permitted tools, and act on results toward a goal",
    desc: "To fix a page, an agent can read the relevant file, edit it, run a check, and report what passed. It only has the tools, permissions, and context the product gives it.",
    demo: '\n  <div class="ai-card-visual ai-card-agent">\n    <div class="aic-goal"><small>Goal</small><b>Fix the mobile nav overflow</b></div>\n    <div class="aic-agent-work"><span class="aic-agent-core"><i>✦</i><b>Agent</b><small>Chooses from real results</small></span><div class="aic-tool-list"><span>Read nav.jsx</span><span>Patch the media rule</span><span class="ok">✓ Build passed</span></div></div>\n    <div class="aic-foot">Done condition met → stop and report evidence</div>\n  </div>',
    learning: {
      assumes: "You have used a chat assistant or watched one read files and run checks.",
      outcome:
        "You can distinguish an agent’s model output from tool evidence and define a safe, checkable task for it.",
    },
    modules: [
      {
        type: "concept-visual",
        title: "How an agent moves from a request to checked work",
        visualKind: "ai-agent",
      },
      {
        type: "plain-explanation",
        title: "What makes an agent more than a chat reply",
        items: [
          {
            title: "Set a goal and constraints",
            text: "The product gives the agent a task, protected scope, and the information it needs.",
          },
          {
            title: "Use permitted tools",
            text: "The model can request reads, edits, or checks, but the runtime controls what it may do.",
          },
          {
            title: "Report from evidence",
            text: "Real tool results, file changes, and tests determine whether the task is actually complete.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "An agent is not automatically authorized or correct. Its permissions, tool results, and verification still determine what it can safely claim.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["tool-calling", "agent-loop", "sub-agent"],
      },
    ],
    comparison: {
      title: "AI agent vs chatbot: what is the difference?",
      decision:
        "A chatbot describes the conversational interface; an AI agent describes a goal-directed workflow that uses results to decide the next step. One product can be both.",
      currentLabel: "AI Agent",
      otherLabel: "Chatbot",
      dimensions: [
        {
          label: "What it describes",
          current: "A workflow that takes actions, observes results, and continues toward a goal.",
          other: "An interface where people and an AI exchange messages.",
        },
        {
          label: "How work continues",
          current: "Uses tool output or other observations to choose another action or stop.",
          other:
            "Organizes interaction as turns; it may answer directly or provide access to an agent workflow.",
        },
        {
          label: "Typical workflow",
          current:
            "Inspects repository files, edits code, runs tests, and verifies fixes before concluding.",
          other: "Explains why an error occurred based on text pasted into the chat prompt.",
        },
      ],
      scenario: {
        title: "Investigating an application bug",
        text: "A chatbot can explain an error from the details you provide. An AI agent can take on the goal of fixing it: read files, edit code, run tests, and use the results to decide whether more work is needed. A chat interface may be how you control that agent.",
      },
    },
  },
  prerequisites: ["ai-basics", "tool-calling"],
});
