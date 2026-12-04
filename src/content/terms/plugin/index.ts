import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "plugin",
  name: "Plugin",
  cn: "插件",
  cat: "规则与扩展",
  detailKind: "ai-concept",
  tagline: "独立封装并安装到宿主应用中，按标准扩展点为其补充功能、命令或界面的可分发模块。",
  desc: "例如编辑器插件可以增加侧边栏、快捷键、代码补全或 Diff 预览；其他插件也可能只增加命令或外部服务连接。插件不一定带界面，也不等于 Skill 的任务方法或 Hook 的事件脚本。",
  quote: "AI 插件、Hook 和 Skill 都像扩展，这个需求到底该用哪一种？",
  aliases: ["扩展", "IDE 扩展", "编辑器插件", "Extension"],
  distinctions: [
    {
      targetId: "skill",
      label: "Agent Skill",
      text: "{c:plugin} 通常是给宿主软件增加原生 UI、命令或集成通道的代码包；{c:skill} 是教给 AI Agent 执行特定复杂任务的工作流指引与工具指令集。",
    },
  ],
  references: [
    {
      title: "VS Code 扩展 API",
      title_en: "VS Code Extension API",
      source: "Microsoft",
      url: "https://code.visualstudio.com/api",
    },
    {
      title: "JetBrains 插件 SDK",
      title_en: "JetBrains Platform SDK",
      source: "JetBrains",
      url: "https://plugins.jetbrains.com/docs/intellij/welcome.html",
    },
  ],
  learning: {
    assumes: "使用过代码编辑器，也见过侧边栏或代码补全扩展。",
    outcome: "能判断一个需求应该用 Plugin、Skill 还是 Hook，并知道插件不能保证生成代码正确。",
  },
  lessonPractice: {
    title: "团队需要编辑器侧边栏和 diff 预览，哪种扩展更匹配？",
    options: [
      {
        id: "editor-integration",
        label: "使用 Plugin，把界面入口和编辑器集成打包进去",
        correct: true,
        feedback: "对。Plugin 适合提供侧边栏、快捷键、行内建议和 diff 等编辑器能力。",
      },
      {
        id: "skill-ui",
        label: "使用 Skill，因为 Skill 会自动提供跨编辑器的可视化界面",
        correct: false,
        feedback: "Skill 主要提供可复用的任务方法和文件，不等于编辑器 UI 扩展。",
      },
      {
        id: "hook-ui",
        label: "使用 Hook，因为后台事件脚本会自动生成完整的侧边栏",
        correct: false,
        feedback: "Hook 监听事件并执行预设任务，不负责提供编辑器侧边栏或 diff 界面。",
      },
    ],
    en: {
      title: "A team needs an editor sidebar and diff preview. Which extension fits?",
      options: [
        {
          id: "editor-integration",
          label: "Use a Plugin to package the UI entry point and editor integration",
          correct: true,
          feedback:
            "Correct. Plugins can provide sidebars, shortcuts, inline suggestions, and diff views in an editor.",
        },
        {
          id: "skill-ui",
          label: "Use a Skill because Skills automatically provide visual UI across editors",
          correct: false,
          feedback:
            "A Skill mainly provides a reusable task method and files; it is not an editor UI extension.",
        },
        {
          id: "hook-ui",
          label: "Use a Hook because a background event script will create the full sidebar",
          correct: false,
          feedback:
            "A Hook listens for events and runs preset tasks; it does not provide a sidebar or diff interface.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先判断这个需求是编辑器界面集成、可复用任务流程，还是事件后自动检查；只有需要侧边栏、快捷键或 diff 预览时才设计 Plugin。",
    en: {
      title: "You can say this to an AI Agent",
      text: "First classify this need as editor integration, a reusable task workflow, or an event-triggered check. Design a Plugin only if it needs a sidebar, shortcuts, or a diff preview.",
    },
  },
  demo: '<div class="ai-card-visual ai-card-plugin"><span>editor selection</span><i>→</i><b>plugin panel</b><i>→</i><span>diff preview</span><footer>UI and integration layer</footer></div>',
  modules: [
    {
      type: "concept-visual",
      title: "Plugin 怎样把 AI 能力接进编辑器",
      visualKind: "plugin",
    },
    {
      type: "plain-explanation",
      title: "Plugin 做什么",
      items: [
        {
          title: "提供编辑器入口",
          text: "插件可以提供侧边栏、快捷键、行内建议和配置界面。",
        },
        {
          title: "收集当前上下文",
          text: "用户选中代码后，插件可以把文件和语言等上下文发给模型，并在编辑器里展示结果。",
        },
        {
          title: "让修改可预览",
          text: "代码 diff 预览让用户先比较修改，再决定是否接受写回文件。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Plugin 是可安装的软件组件，Skill 是可复用的任务方法，Hook 是事件触发的后台命令。插件改善交互和集成，不保证模型生成的代码没有 Bug。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["skill", "hook", "mcp"],
    },
  ],
  en: {
    quote:
      "AI plugins, hooks, and Skills all look like extensions. Which one actually fits this need?",
    tagline:
      "A distributable software package installed into a host application to provide extended capabilities, commands, or UI via standardized extension points.",
    distinctions: [
      {
        targetId: "skill",
        label: "Agent Skill",
        text: "A {c:plugin} packages code to extend the host application's UI, commands, or runtime; a {c:skill} instructs an AI agent with domain workflows, scripts, and guidelines.",
      },
    ],
    desc: "For example, an editor plugin can add a sidebar, shortcuts, code completion, or diff previews. Other plugins may only add commands or service integrations. A plugin does not require a UI, and it is not the same as a Skill task method or a Hook event script.",
    learning: {
      assumes: "You have used a code editor and seen a sidebar or code-completion extension.",
      outcome:
        "You can choose between a Plugin, Skill, and Hook and know that a plugin cannot guarantee correct generated code.",
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "First classify this need as editor integration, a reusable task workflow, or an event-triggered check. Design a Plugin only if it needs a sidebar, shortcuts, or a diff preview.",
    },
    demo: '<div class="ai-card-visual ai-card-plugin"><span>editor selection</span><i>→</i><b>plugin panel</b><i>→</i><span>diff preview</span><footer>UI and integration layer</footer></div>',
    modules: [
      {
        type: "concept-visual",
        title: "How does a Plugin bring AI into an editor?",
        visualKind: "plugin",
      },
      {
        type: "plain-explanation",
        title: "What does a Plugin do?",
        items: [
          {
            title: "Provide an editor entry point",
            text: "A plugin can add a sidebar, shortcuts, inline suggestions, or a configuration panel.",
          },
          {
            title: "Collect current context",
            text: "After a selection, it can send file and language context to the model and show the result in the editor.",
          },
          {
            title: "Make changes reviewable",
            text: "A side-by-side diff lets the user compare a proposal before accepting it into the file.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A Plugin is installable software, a Skill is a reusable task method, and a Hook is an event-triggered background command. A plugin improves integration but cannot guarantee bug-free output.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["skill", "hook", "mcp"],
      },
    ],
  },
});
