import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: "config-file",
  name: "Configuration File",
  cn: "配置文件",
  cat: "连接与配置",
  detailKind: "ai-concept",
  tagline: "配置文件是用文件保存的软件设置，供程序在启动或运行时读取。",
  desc: "例如 AI 工具可以从配置文件读取模型、连接地址、超时和权限设置，而项目规则文件负责说明当前项目的技术栈和协作要求。配置文件可能引用密钥变量，但真实密钥应放在环境变量或密钥管理服务中，并确认不会被 Git 跟踪。",
  quote: "帮我把 AI 工具的配置文件里默认的模型换成 DeepSeek，并且把超时限制设置成 60 秒。",
  aliases: ["设置文件", "配置项", "config.json", "config.toml"],
  distinctions: [
    {
      targetId: "project-rules",
      label: "项目规则",
      text: "{c:config-file} 配置软件本身的运行参数（如模型、接口地址、超时时间）；{c:project-rules} 指导 AI 在当前工程中的编码规范与业务约束。",
    },
  ],
  references: [
    {
      title: "TOML 规范",
      title_en: "TOML specification",
      source: "TOML",
      url: "https://toml.io/cn/",
    },
    {
      title: "Claude Code 配置",
      title_en: "Claude Code configuration",
      source: "Claude Code",
      url: "https://code.claude.com/docs/en/configuration",
    },
  ],
  learning: {
    assumes: "知道 AI 工具需要选择平台和模型。",
    outcome: "能区分配置文件负责选择平台和模型，项目规则负责约定模型在项目中的工作方式。",
  },
  lessonPractice: {
    title: "模型调用失败时，应该先查看什么类型的文件？",
    options: [
      {
        id: "config-file",
        label: "配置文件",
        correct: true,
        feedback: "对。模型调用失败时，应先检查配置文件中的 Provider、模型和连接设置。",
      },
      {
        id: "project-rules",
        label: "项目规则文件",
        correct: false,
        feedback: "不对。模型调用失败时，应先检查配置文件中的 Provider、模型和连接设置。",
      },
      {
        id: "page-style",
        label: "页面样式文件",
        correct: false,
        feedback: "不对。模型调用失败时，应先检查配置文件中的 Provider、模型和连接设置。",
      },
    ],
    en: {
      title: "What type of file should you check first when a model call fails?",
      options: [
        {
          id: "config-file",
          label: "The config file",
          correct: true,
          feedback:
            "Correct. First check the Provider, model, and connection settings in the config file.",
        },
        {
          id: "project-rules",
          label: "The project rules file",
          correct: false,
          feedback:
            "Not quite. First check the Provider, model, and connection settings in the config file.",
        },
        {
          id: "page-style",
          label: "The page style file",
          correct: false,
          feedback:
            "Not quite. First check the Provider, model, and connection settings in the config file.",
        },
      ],
    },
  },
  lessonAgentPrompt: {
    title: "你可以这样告诉 AI Agent",
    text: "请先确认当前工具实际读取哪一个配置文件，再检查模型、连接地址和超时设置。不要读取或打印真实密钥；完成后告诉我生效的文件路径和配置层级。",
    en: {
      title: "You can say this to an AI Agent",
      text: "First identify which config file this tool actually loads, then check its model, endpoint, and timeout settings. Do not read or print real secrets; report the effective path and configuration layer.",
    },
  },
  demo: '<div class="ai-card-visual ai-card-config-file"><span>配置文件</span><b>平台 + 模型</b><span>项目规则</span><b>工作规范</b><footer>先选平台和模型，再按规则工作</footer></div>',
  modules: [
    {
      type: "concept-visual",
      title: "AI 工具配置文件对照",
      visualKind: "config-file",
    },
    {
      type: "plain-explanation",
      title: "配置文件和项目规则分别负责什么",
      items: [
        {
          title: "配置文件保存运行设置（JSON / YAML / TOML）",
          text: "用于保存 Provider、模型、地址、端口或权限等运行参数。常见格式有 JSON（严格键值对）、YAML（可写注释）和 TOML（分块清晰）。",
        },
        {
          title: "项目规则规范协作要求",
          text: "项目规则用于说明模型在当前项目中需要遵守的要求，例如技术栈、代码风格和协作规范。",
        },
        {
          title: "修改配置后通常需要重启",
          text: "多数工具只在启动时读取配置文件。修改 next.config.js、.env 或 tailwind.config.ts 后，通常要重启开发服务器（Ctrl+C 再 npm run dev）才能生效。",
        },
      ],
    },
    {
      type: "learning-path",
      title: "接下来学什么",
      ids: ["provider", "project-rules"],
    },
  ],
  en: {
    quote:
      "Help me update the default model in the AI tool's config file to DeepSeek, and increase the timeout limit to 60 seconds.",
    tagline:
      "A structured file containing runtime settings and environment parameters for software to parse upon startup or runtime.",
    desc: "For example, an AI tool may read its model, endpoint, timeout, and permission settings from a config file, while project rules describe the stack and collaboration conventions for the current codebase. A config may reference secret variable names, but real secrets belong in environment variables or a secret manager and must not be tracked by git.",
    learning: {
      assumes: "You know that an AI tool needs a model service.",
      outcome:
        "You can distinguish the config's platform and model choice from the way the model should work under project rules.",
    },
    lessonAgentPrompt: {
      title: "You can say this to an AI Agent",
      text: "First identify which config file this tool actually loads, then check its model, endpoint, and timeout settings. Do not read or print real secrets; report the effective path and configuration layer.",
    },
    demo: '<div class="ai-card-visual ai-card-config-file"><span>Config file</span><b>Platform + model</b><span>Project rules</span><b>Work conventions</b><footer>choose the platform and model, then follow the rules</footer></div>',
    modules: [
      {
        type: "concept-visual",
        title: "AI tool configuration file comparison",
        visualKind: "config-file",
      },
      {
        type: "plain-explanation",
        title: "What do a config file and project rules each control?",
        items: [
          {
            title: "Config files store runtime settings (JSON / YAML / TOML)",
            text: "Stores provider, model, endpoint, port, or permission parameters. Common formats include JSON (strict key-value), YAML (supports comments), and TOML (clear sections).",
          },
          {
            title: "Project rules specify collaboration requirements",
            text: "Project rules describe the constraints and conventions the model must follow in the current codebase, such as stack, code style, and boundaries.",
          },
          {
            title: "Restart usually required after changes",
            text: "Most tools only read configs on startup. Modifying next.config.js, .env, or tailwind.config.ts usually requires restarting the dev server (Ctrl+C then npm run dev).",
          },
        ],
      },
      {
        type: "learning-path",
        title: "Learn next",
        ids: ["provider", "project-rules"],
      },
    ],
    distinctions: [
      {
        targetId: "project-rules",
        label: "Project Rules",
        text: "A {c:config-file} configures the tool's runtime settings (such as model, Base URL, or timeout); {c:project-rules} instruct the AI on coding conventions and project constraints.",
      },
    ],
  },
});
