import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "hook",
  name: "Hook",
  cn: "生命周期钩子",
  cat: "规则与扩展",
  detailKind: "ai-concept",
  tagline: "在特定生命周期事件触发时，自动截获流程并执行预设脚本或检查的任务机制。",
  desc: "例如 Git 可以在提交前运行检查，某些 AI 工具也提供写入后触发点。具体事件名、参数以及失败是否会阻止后续流程，都由产品定义；配置前先查当前工具的文档，危险脚本仍要受权限和范围限制。",
  quote: "这个工具支持写入后 Hook 吗？如果支持，让它只格式化刚改过的文件。",
  aliases: ["钩子", "事件钩子", "自动化钩子", "Git Hook"],
  distinctions: [
    {
      targetId: "plugin",
      label: "插件",
      text: "{c:hook} 紧密绑定在特定生命周期事件点触发自动执行；{c:plugin} 则是为软件提供一套完整扩展能力或功能包的独立模块。",
    },
  ],
  references: [
    {
      title: "Git 钩子",
      title_en: "Git hooks",
      source: "Git",
      url: "https://git-scm.com/book/en/v2/Customizing-Git-Git-Hooks",
    },
    {
      title: "Codex Hooks",
      title_en: "Codex hooks",
      source: "OpenAI",
      url: "https://developers.openai.com/codex/docs/hooks",
    },
  ],
  learning: {
    assumes: "知道脚本可以在本地执行格式化、测试或其他检查。",
    outcome: "能根据事件选择 Hook 时机，并知道 Hook、Skill 和 Plugin 的触发方式不同。",
  },
  lessonPractice: {
    title: "想在 AI 写完文件后自动格式化，哪种机制最合适？",
    options: [
      {
        id: "event-trigger",
        label: "配置 post-write Hook，在文件写入事件后运行格式化命令",
        correct: true,
        feedback: "对。Hook 由生命周期事件触发，适合在写入完成后自动执行预设任务。",
      },
      {
        id: "task-method",
        label: "创建 Skill，让 Agent 每次自己判断是否要格式化",
        correct: false,
        feedback: "Skill 是可调用的任务方法，不是写入事件发生时自动触发的监听器。",
      },
      {
        id: "logic-fix",
        label: "配置 Hook 后就能自动修复生成代码中的业务逻辑错误",
        correct: false,
        feedback: "Hook 只能运行预设脚本；格式化或检查不能替代业务逻辑修复和人工验收。",
      },
    ],
    en: {
      title: "Which mechanism fits automatic formatting after the AI writes a file?",
      options: [
        {
          id: "event-trigger",
          label: "Configure a post-write Hook to run the formatter after the file-write event",
          correct: true,
          feedback:
            "Correct. Hooks are triggered by lifecycle events and run preset tasks after a write completes.",
        },
        {
          id: "task-method",
          label: "Create a Skill and let the agent decide whether to format each time",
          correct: false,
          feedback:
            "A Skill is an invokable task method, not a listener that automatically responds to a file-write event.",
        },
        {
          id: "logic-fix",
          label: "A Hook will automatically repair business logic bugs in generated code",
          correct: false,
          feedback:
            "A Hook only runs its preset script; formatting or checks do not replace logic fixes and review.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请为 .ts 和 .tsx 文件配置写入后的格式检查 Hook。先说明它会在哪个事件触发、命令会改什么，再确保命令不会读取密钥或操作无关目录。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Configure a post-write formatting hook for .ts and .tsx files. Explain when it runs and what it changes, and make sure it cannot read secrets or touch unrelated directories.",
    },
  },
  demo: '<div class="ai-card-visual ai-card-hook"><span>file write</span><i>→</i><b>post-write</b><i>→</i><span>format check</span><footer>event trigger · preset local task</footer></div>',
  modules: [
    {
      type: "concept-visual",
      title: "Hook 怎样在文件写入后触发检查",
      visualKind: "hook",
    },
    {
      type: "plain-explanation",
      title: "Hook 做什么",
      items: [
        {
          title: "监听生命周期事件",
          text: "Hook 可以绑定会话启动、文件写入后或命令执行前等时间点。",
        },
        {
          title: "自动运行预设任务",
          text: "事件发生后，工具执行配置好的格式化、检查或准备脚本。",
        },
        {
          title: "失败结果可以拦截流程",
          text: "像提交前测试这样的 Hook 可以用失败状态阻止后续动作，但每次写文件都跑重测试会拖慢流程。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Hook 是事件触发的自动动作；Skill 是被调用的任务方法；Plugin 是可分发的软件包。Hook 能格式化或检查代码，不能替你修复业务逻辑。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["skill", "plugin", "permission-mode"],
    },
  ],
  en: {
    quote:
      "Does this tool support a post-write Hook? If so, have it format only the files that just changed.",
    tagline:
      "An automated mechanism that intercepts execution upon specific lifecycle events to run predefined scripts or checks.",
    desc: "For example, Git can run a check before committing, and some AI tools provide an event after writing a file. The specific event names, parameters, and whether a failure blocks later steps depend on the product. Review the current tool documentation before configuration, and keep dangerous scripts bounded by permissions.",
    learning: {
      assumes: "You know that scripts can run formatting, tests, or other checks locally.",
      outcome:
        "You can choose a Hook timing based on events and distinguish how Hooks, Skills, and Plugins are triggered.",
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Show the Hooks this tool supports and explain their event triggers. If I configure a post-write Hook, make sure it only formats files and cannot run destructive scripts.",
    },
    demo: '<div class="ai-card-visual ai-card-hook"><span>Write file event</span><i>→</i><span>Hook intercept</span><i>→</i><span>Run formatter</span><footer>event happens, script runs</footer></div>',
    modules: [
      {
        type: "concept-visual",
        title: "How does a Hook run a check after a file write?",
        visualKind: "hook",
      },
      {
        type: "plain-explanation",
        title: "What does a Hook do?",
        items: [
          {
            title: "Listen for lifecycle events",
            text: "A Hook can attach to startup, after a file write, or before a command runs.",
          },
          {
            title: "Run a preset task",
            text: "When the event occurs, the tool runs the configured formatter, check, or setup script.",
          },
          {
            title: "A failure can stop the next action",
            text: "A pre-commit test hook can block a commit on failure, while running heavy tests after every write can slow the workflow.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A Hook is an event-triggered action, a Skill is an invoked task method, and a Plugin is a distributable package. A Hook can format or check code but cannot repair business logic.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["skill", "plugin", "permission-mode"],
      },
    ],
    distinctions: [
      {
        targetId: "plugin",
        label: "Plugin",
        text: "A {c:hook} executes automatically when a specific lifecycle event fires; a {c:plugin} is a broader module that packages new features or extensions for the host application.",
      },
    ],
  },
});
