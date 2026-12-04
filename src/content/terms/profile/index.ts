import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "profile",
  name: "Profile",
  cn: "配置档案",
  cat: "连接与配置",
  detailKind: "ai-concept",
  tagline: "命名保存的一组配置集合，用于在工作、个人或不同模型服务环境之间一键整体切换。",
  desc: "例如公司和个人项目使用不同的 Provider、Base URL、密钥变量名或权限设置，可以分别保存为 work 和 personal。选择 Profile 只加载对应配置，不会切换 Git 分支、项目文件或对话历史，也不能代替对实际请求地址和凭证来源的检查。",
  quote:
    "帮我配置两个 Profile：一个叫 work 用我们公司的内网 API，一个叫 personal 用我自己的 API Key，并告诉我怎么切换它们。",
  aliases: ["配置预设", "配置组", "配置文件预设", "环境档案"],
  distinctions: [
    {
      targetId: "config-file",
      label: "配置文件",
      text: "{c:config-file} 是承载设置的物理文件；{c:profile} 是该文件内定义的一组具名配置切片，方便在不同场景间快速切换。",
    },
  ],
  references: [
    {
      title: "Codex CLI 参数",
      title_en: "Codex CLI parameters",
      source: "OpenAI",
      url: "https://developers.openai.com/codex/docs/cli",
    },
    {
      title: "Bash 手册",
      title_en: "Bash manual",
      source: "GNU",
      url: "https://www.gnu.org/software/bash/manual/bash.html",
    },
  ],
  learning: {
    assumes: "需要在多个项目或账户之间切换 AI 工具连接。",
    outcome: "能用命名 Profile 隔离不同连接，并知道它不会替代工作区或 Git 分支。",
  },
  lessonPractice: {
    title: "为了避免把敏感项目请求发到公网，使用 Profile 时哪项做法更安全？",
    options: [
      {
        id: "explicit-profile",
        label: "在敏感项目目录启动工具时明确指定隔离的内网 Profile",
        correct: true,
        feedback:
          "对。显式选择 Profile 能让当前会话加载预期的 Provider 和地址，减少误用默认配置的风险。",
      },
      {
        id: "shared-default",
        label: "把公司和个人密钥都放进同一个 default Profile，启动时最省事",
        correct: false,
        feedback: "共享默认配置容易在敏感项目中误用个人或公网连接，不能提供隔离。",
      },
      {
        id: "branch-switch",
        label: "切换 Profile 就等于切换 Git 分支，因此不需要确认网络地址",
        correct: false,
        feedback:
          "Profile 只切换 AI 连接参数，不会切换代码分支，也不能替代对 Provider 和 Base URL 的检查。",
      },
    ],
    en: {
      title:
        "Which Profile workflow is safer for keeping sensitive project requests off public endpoints?",
      options: [
        {
          id: "explicit-profile",
          label:
            "Explicitly select an isolated intranet Profile when starting the tool in the sensitive project",
          correct: true,
          feedback:
            "Correct. An explicit Profile loads the expected Provider and endpoint and reduces accidental use of a default configuration.",
        },
        {
          id: "shared-default",
          label: "Put both company and personal keys in one default Profile for convenience",
          correct: false,
          feedback:
            "A shared default can route sensitive work through the wrong personal or public connection and does not isolate it.",
        },
        {
          id: "branch-switch",
          label:
            "Treat switching a Profile as switching a Git branch, so endpoint checks are unnecessary",
          correct: false,
          feedback:
            "A Profile changes AI connection settings, not code branches, and does not replace checking the Provider and Base URL.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请帮我检查 work 和 personal 两个 Profile 的 Provider、Base URL 与密钥变量名是否隔离。不要读取密钥值，也不要修改 Git 分支；给出启动时如何明确选择 Profile 的命令。",
    en: {
      title: "You can say this to an AI Agent",
      text: "Check that the work and personal profiles use separate Providers, Base URLs, and key variable names. Do not read key values or change Git branches; show how to select a profile explicitly at startup.",
    },
  },
  demo: '<div class="ai-card-visual ai-card-profile"><span>work</span><b>company gateway</b><i>↔</i><span>personal</span><b>public endpoint</b><footer>one named choice loads one parameter set</footer></div>',
  modules: [
    {
      type: "concept-visual",
      title: "Profile 怎样隔离两套连接配置",
      visualKind: "profile",
    },
    {
      type: "plain-explanation",
      title: "Profile 做什么",
      items: [
        {
          title: "给配置组起名字",
          text: "Provider、Base URL、模型和权限等相关参数可以被保存为一个命名组合。",
        },
        {
          title: "启动时选择一组",
          text: "启动工具时明确指定 Profile，客户端就按该组参数建立当前会话。",
        },
        {
          title: "减少手动改错",
          text: "公司和个人连接各自保存，能减少忘记切换地址或账户后把代码发错地方的风险。",
        },
      ],
    },
    {
      type: "boundary-note",
      title: "容易混淆的地方",
      text: "Profile 不是工作区、Git 分支或 Session。它只切换 AI 工具使用的连接参数，不会改变本地文件、提交历史或对话上下文。",
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["config-file", "provider", "base-url"],
    },
  ],
  en: {
    quote:
      "Configure two profiles for me: 'work' using our company's private API, and 'personal' using my own API Key. Show me how to switch between them.",
    tagline:
      "A named and saved collection of configuration settings for switching between work, personal, or different provider environments.",
    distinctions: [
      {
        targetId: "config-file",
        label: "Configuration File",
        text: "A {c:config-file} is the physical file on disk; a {c:profile} is a named preset group defined within configurations for quick context switching.",
      },
    ],
    desc: "For example, work and personal projects may use separate Providers, Base URLs, key variable names, or permission settings saved as work and personal profiles. Selecting a profile loads its configuration; it does not switch git branches, project files, or conversation history, and it does not replace checking the actual endpoint and credential source.",
    learning: {
      assumes: "You need to switch an AI tool between more than one project or account.",
      outcome:
        "You can isolate connection settings with named profiles and distinguish them from workspaces and branches.",
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "Check that the work and personal profiles use separate Providers, Base URLs, and key variable names. Do not read key values or change Git branches; show how to select a profile explicitly at startup.",
    },
    demo: '<div class="ai-card-visual ai-card-profile"><span>work</span><b>company gateway</b><i>↔</i><span>personal</span><b>public endpoint</b><footer>one named choice loads one parameter set</footer></div>',
    modules: [
      {
        type: "concept-visual",
        title: "How does a Profile isolate two connection settings?",
        visualKind: "profile",
      },
      {
        type: "plain-explanation",
        title: "What does a Profile do?",
        items: [
          {
            title: "It names a settings group",
            text: "Related Provider, Base URL, model, and permission settings can be saved as one named combination.",
          },
          {
            title: "Select one at startup",
            text: "When the tool starts with an explicit profile, the client initializes the session from that group.",
          },
          {
            title: "It reduces manual switching errors",
            text: "Separate work and personal connections reduce the chance of sending code through the wrong endpoint.",
          },
        ],
      },
      {
        type: "boundary-note",
        title: "What people often confuse",
        text: "A Profile is not a workspace, Git branch, or Session. It changes the AI client's connection settings, not local files, commit history, or conversation context.",
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["config-file", "provider", "base-url"],
      },
    ],
  },
});
