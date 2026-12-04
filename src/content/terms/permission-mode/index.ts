import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "permission-mode",
  name: "Permission Mode",
  cn: "权限模式",
  cat: "权限与运行",
  detailKind: "ai-concept",
  tagline: "规范 AI 智能体执行任务时，预设的一组访问范围和审批设置。",
  desc: "例如 Codex 的某个权限选项可以允许在当前工作区内读写和运行常规命令，越过工作区或访问网络时再询问。不同工具的名称和组合并不通用；选择前要分别看清沙箱范围、何时询问，以及谁负责批准。",
  quote: "当前项目里的常规修改可以自动继续，删除、越界访问和外部操作还是先问我，应该选哪种权限？",
  aliases: ["审批模式", "权限策略", "自主执行级别", "安全模式"],
  distinctions: [
    {
      targetId: "sandbox",
      label: "沙箱",
      text: "{c:sandbox} 是底层操作系统或容器层面的强制资源隔离环境；{c:permission-mode} 是上层 AI 工具向用户提供的交互审批规则与放行级别。",
    },
  ],
  references: [
    {
      title: "Codex 沙箱与权限",
      title_en: "Codex sandbox and permissions",
      source: "OpenAI",
      url: "https://learn.chatgpt.com/docs/sandboxing?surface=app&sandbox-os=ubuntu-debian#how-you-control-it",
    },
  ],
  learning: {
    assumes: "知道 AI Agent 可以读取文件、修改代码或运行终端命令。",
    outcome:
      "能区分 Codex 的请求批准、代为批准、完全访问和自定义设置，能根据只读分析、常规修改和扩大访问范围的任务选择设置。",
  },
  lessonPractice: {
    title: "关于权限模式，哪种说法正确？",
    options: [
      {
        id: "plan-is-read-only",
        label: "Plan / read-only 主要用于读取和分析，不修改代码；确认方案后再进入执行阶段",
        correct: true,
        feedback:
          "对。Plan / read-only 用于理解上下文和制定计划，代码修改应在确认方案后，根据需要选择合适的访问范围和审批方式。",
      },
      {
        id: "full-access-is-model-quality",
        label: "Full access 只决定模型能力，不影响 AI 对文件和网络资源的访问范围",
        correct: false,
        feedback:
          "不对。Full access 会扩大或取消沙箱等访问限制，影响 AI 可以访问的文件和网络资源。",
      },
      {
        id: "ask-is-always-read-only",
        label: "Ask for approval 表示 AI 永远不能修改代码，只能向用户提问",
        correct: false,
        feedback:
          "不对。Ask for approval 表示执行需要批准的动作前先询问；获得批准后，AI 仍可能在允许范围内修改代码。",
      },
    ],
    en: {
      title: "Which statement about permission modes is correct?",
      options: [
        {
          id: "plan-is-read-only",
          label:
            "Plan / read-only is mainly for reading and analysis without changing code; after confirming the plan, move to the execution phase",
          correct: true,
          feedback:
            "Correct. Plan / read-only is for understanding context and preparing a plan. Code changes should happen after confirmation, with access and approval settings chosen for the task.",
        },
        {
          id: "full-access-is-model-quality",
          label:
            "Full access only changes model capability and does not affect the AI's access to files or network resources",
          correct: false,
          feedback:
            "Not quite. Full access widens or removes sandbox restrictions, which affects the files and network resources the AI can access.",
        },
        {
          id: "ask-is-always-read-only",
          label:
            "Ask for approval means the AI can never change code and may only ask the user questions",
          correct: false,
          feedback:
            "Not quite. Ask for approval means the AI asks before actions that need approval. After approval, it may still change code within the permitted scope.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "开始任何代码开发前，请先和我确认需求，并在 Plan 或 read-only 模式下读取必要信息、制定清晰的方案和计划。在我确认方案没有问题之前，不要修改代码或执行其他开发操作。确认后，再根据任务所需的访问范围选择合适的权限设置；每次扩大范围前先说明影响，完成后检查 Diff 并运行测试。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Before any code development, first confirm the requirements with me, read the necessary context in Plan or read-only mode, and prepare a clear approach and plan. Do not change code or perform other development actions until I confirm the plan. After confirmation, choose the permission settings that match the task's access scope; explain the impact before widening the scope, then inspect the Diff and run the tests.",
    },
  },
  demo: '<div class="ai-card-visual ai-card-permission-mode"><span>先理解</span><b>Plan / read-only</b><span>再实现</span><b class="ok">Ask for approval</b><span>扩大范围</span><b class="fail">Full access</b><footer>先看任务需要的访问范围</footer></div>',
  modules: [
    {
      type: "concept-visual",
      title: "Codex的权限模式",
      visualKind: "permission-mode",
    },
    {
      type: "boundary-note",
      title: "先分清沙箱和审批",
      text: "沙箱决定命令能访问哪些文件、网络和系统资源；审批策略决定动作何时停下来询问。产品界面常把两者组合成一个权限选项，但批准动作不会自动扩大沙箱，取消询问也不等于没有访问边界。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["sandbox", "project-rules", "api-key"],
    },
  ],
  en: {
    quote:
      "Routine changes inside this project can continue automatically, but ask before deletion, wider access, or external actions. Which permission setting fits?",
    tagline:
      "A set of control presets defining file system boundaries, network access limits, and user confirmation triggers for an AI agent.",
    distinctions: [
      {
        targetId: "sandbox",
        label: "Sandbox",
        text: "A {c:sandbox} is a runtime isolation barrier enforced by the operating system or container; a {c:permission-mode} defines user confirmation rules and operational freedom for an AI tool.",
      },
    ],
    desc: "For example, one Codex permission option can allow routine reads, writes, and local commands inside the current workspace, then ask before network access or crossing that boundary. Names and combinations differ across tools. Check the sandbox scope, when prompts appear, and who reviews them before choosing.",
    learning: {
      assumes: "You know that an AI agent may read files, edit code, or run terminal commands.",
      outcome:
        "You can distinguish Codex's Ask for approval, Approve for me, Full access, and Custom settings, then choose settings for read-only analysis, routine changes, and wider access.",
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Before any code development, first confirm the requirements with me, read the necessary context in Plan or read-only mode, and prepare a clear approach and plan. Do not change code or perform other development actions until I confirm the plan. After confirmation, choose the permission settings that match the task's access scope; explain the impact before widening the scope, then inspect the Diff and run the tests.",
    },
    demo: '<div class="ai-card-visual ai-card-permission-mode"><span>understand</span><b>Plan / read-only</b><span>implement</span><b class="ok">Ask for approval</b><span>wider scope</span><b class="fail">Full access</b><footer>choose the scope the task actually needs</footer></div>',
    modules: [
      {
        type: "concept-visual",
        title: "Codex permission modes",
        visualKind: "permission-mode",
      },
      {
        type: "boundary-note",
        title: "Separate sandboxing from approvals",
        text: "The sandbox determines which files, networks, and system resources commands can access; the approval policy determines when an action pauses to ask. A product may combine both into one permission option, but approving an action does not automatically widen the sandbox, and fewer prompts do not mean there is no access boundary.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["sandbox", "project-rules", "api-key"],
      },
    ],
  },
});
