import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "project-rules",
  name: "Project Rules",
  cn: "项目规则",
  cat: "规则与扩展",
  detailKind: "ai-concept",
  tagline: "保存在工程目录中的规范文件，用于向 AI 智能体注入团队技术栈、代码约定与操作边界约束。",
  desc: "例如团队可以在 AGENTS.md、CLAUDE.md 或工具支持的其他规则文件中写明技术栈、代码风格、验证方式和操作边界。是否读取、作用于哪些目录以及规则优先级由具体工具决定；规则能减少重复说明，但不能保证每次都被遵守，也不能代替权限控制和测试。",
  quote: "每次都要提醒 AI 使用 TypeScript 和项目现有样式，有办法把这些要求放进项目规则吗？",
  aliases: ["AGENTS.md", "CLAUDE.md", "项目规范", "Agent 指南", "Cursor Rules"],
  distinctions: [
    {
      targetId: "system-prompt",
      label: "系统提示词",
      text: "{c:system-prompt} 塑造模型的基础角色、推理基准与底层安全红线；{c:project-rules} 专注于当前代码仓库的工程规范、技术选型与协作流程。",
    },
  ],
  references: [
    {
      title: "Claude Code 记忆与规则",
      title_en: "Claude Code memory and rules",
      source: "Claude Code",
      url: "https://code.claude.com/docs/en/memory",
    },
    {
      title: "Codex AGENTS.md 指南",
      title_en: "Codex AGENTS.md guide",
      source: "OpenAI",
      url: "https://developers.openai.com/codex/guides/agents-md.md",
    },
  ],
  learning: {
    assumes: "会在项目中与 AI Agent 协作修改代码。",
    outcome: "能把稳定的技术栈和确认规则写进项目规则，并区分它和配置文件、系统提示词。",
  },
  lessonPractice: {
    title: "AI 总是生成不符合团队技术栈的代码，哪种做法最直接？",
    options: [
      {
        id: "shared-project-guidance",
        label: "在项目规则文件中写明技术栈、代码风格和高风险操作确认要求",
        correct: true,
        feedback: "对。项目规则会作为任务上下文提供给 Agent，帮助它在生成阶段遵循团队约定。",
      },
      {
        id: "client-config-rule",
        label: "把代码风格规则写进只控制 Provider 和端口的客户端配置文件",
        correct: false,
        feedback: "客户端配置控制工具怎么连接和运行，不能代替给 Agent 的项目开发规范。",
      },
      {
        id: "compiler-enforce",
        label: "只增加编译或 Linter 检查，就能在生成前告诉 AI 应该怎么写",
        correct: false,
        feedback: "编译器和 Linter 主要在生成后发现问题，不能替代项目规则在生成阶段提供指导。",
      },
    ],
    en: {
      title: "The AI keeps generating code outside the team's stack. What is the most direct fix?",
      options: [
        {
          id: "shared-project-guidance",
          label:
            "Put the stack, code style, and risky-action approval rules in project instructions",
          correct: true,
          feedback:
            "Correct. Project rules enter the agent's task context and guide generation toward the team's conventions.",
        },
        {
          id: "client-config-rule",
          label:
            "Put code style rules in the client config that only controls the Provider and port",
          correct: false,
          feedback:
            "Client config controls how the tool connects and runs; it does not replace project guidance for the agent.",
        },
        {
          id: "compiler-enforce",
          label:
            "Only add compiler or linter checks and they will tell the AI how to write code before generation",
          correct: false,
          feedback:
            "Compilers and linters mainly catch problems after generation; they do not replace guidance during generation.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先读取项目根目录的规则文件，再修改按钮组件。遵循既有技术栈，不使用 any；删除或重置前先说明命令并等待确认，改完运行项目已有检查。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Read the project rules before editing the button component. Follow the existing stack, do not use any, and ask before delete or reset commands. Run the project's existing checks after editing.",
    },
  },
  demo: '<div class="ai-card-visual ai-card-project-rules"><span>AGENTS.md</span><b>stack + style + approval rules</b><i>→</i><span>Agent context</span><i>→</i><span>consistent code</span><footer>guidance, not a compiler or permission barrier</footer></div>',
  modules: [
    {
      type: "concept-visual",
      title: "项目规则怎样影响 Agent 的代码生成",
      visualKind: "project-rules",
    },
    {
      type: "plain-explanation",
      title: "项目规则负责什么",
      items: [
        {
          title: "一份规则文件包含约定与禁止项",
          text: "典型的 AGENTS.md 或 .cursorrules 包含：(1) 项目概述与技术栈；(2) 文件结构与风格约定；(3) 禁止行为（如私自提交代码、删除数据库）；(4) 验收方式。建议先写 5-10 条最容易踩坑的规则。",
        },
        {
          title: "自动成为多轮任务的上下文",
          text: "工具读取项目规则后，模型会把它们带入当前任务，减少每次重复说明要求。",
        },
        {
          title: "规则可随仓库共享，但绝不能放密钥",
          text: "团队规则通常随 Git 提交；真实 API 密钥和个人绝对路径不应写进规则文件，密钥应交给环境变量。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "项目规则不能代替硬性检查",
      text: "项目规则是给 Agent 的指导，不是客户端权限策略，也不会像编译器、Linter 或测试那样自动证明结果正确。敏感操作仍要由权限边界控制，修改结果仍要用项目已有检查和人工判断验收。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["config-file", "skill", "permission-mode"],
    },
  ],
  en: {
    quote:
      "I keep reminding the AI to use TypeScript and our existing styles. Can these requirements live in project rules?",
    tagline:
      "Repository-level instruction files that inject team stack requirements, coding conventions, and operational boundaries into an AI agent.",
    distinctions: [
      {
        targetId: "system-prompt",
        label: "System Prompt",
        text: "A {c:system-prompt} shapes the model's fundamental persona and reasoning guidelines; {c:project-rules} define repository-specific engineering conventions and workflow constraints.",
      },
    ],
    desc: "For example, a team can record its stack, code style, validation steps, and operating boundaries in AGENTS.md, CLAUDE.md, or another file supported by the tool. Whether it is loaded, which directories it covers, and its precedence are product-specific. Rules reduce repetition but do not guarantee compliance or replace permissions and tests.",
    learning: {
      assumes: "You collaborate with an AI agent on code inside a project.",
      outcome:
        "You can put stable stack and approval rules in project instructions and distinguish them from client config and system prompts.",
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Read the project rules before editing the button component. Follow the existing stack, do not use any, and ask before delete or reset commands. Run the project's existing checks after editing.",
    },
    demo: '<div class="ai-card-visual ai-card-project-rules"><span>AGENTS.md</span><b>stack + style + approval rules</b><i>→</i><span>Agent context</span><i>→</i><span>consistent code</span><footer>guidance, not a compiler or permission barrier</footer></div>',
    modules: [
      {
        type: "concept-visual",
        title: "How do project rules affect an agent's code generation?",
        visualKind: "project-rules",
      },
      {
        type: "plain-explanation",
        title: "What do project rules control?",
        items: [
          {
            title: "Rules files contain conventions and constraints",
            text: "A typical AGENTS.md or .cursorrules includes: (1) project overview and tech stack; (2) code conventions and structure; (3) forbidden actions (e.g. no committing, deleting DBs); (4) verification steps. Starting with 5–10 high-value rules works best.",
          },
          {
            title: "Become part of the multi-turn context",
            text: "Tools read project rules and pass them to the model automatically, reducing repetitive prompting.",
          },
          {
            title: "Share rules with the repo, but never secrets",
            text: "Team rules are committed to Git; real API keys and local paths belong in environment variables, not rules files.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "Project rules do not replace hard checks",
        text: "Project rules guide the agent; they are not a client permission policy and do not prove correctness like a compiler, linter, or test. Keep sensitive actions inside permission boundaries, then verify changes with the project's checks and human judgment.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["config-file", "skill", "permission-mode"],
      },
    ],
  },
});
