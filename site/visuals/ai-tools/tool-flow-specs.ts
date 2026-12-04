import type { GenericAiToolsVisualId, ToolVisualSpec } from "./shared";

export const TOOL_VISUAL_SPECS: Record<GenericAiToolsVisualId, ToolVisualSpec> = {
  profile: {
    ariaLabel: {
      zh: "Profile 在不同配置组之间切换",
      en: "A Profile switching between configuration sets",
    },
    nodes: [
      {
        id: "selector",
        label: { zh: "Profile 选择", en: "Profile selector" },
        detail: { zh: "选择当前要使用的配置组", en: "Chooses which configuration set to use" },
        evidence: {
          kind: "tabs",
          lines: [
            { zh: "默认", en: "default" },
            { zh: "工作", en: "work" },
          ],
        },
      },
      {
        id: "sets",
        label: { zh: "配置组 A / B", en: "Config set A / B" },
        detail: {
          zh: "各自保存一组服务和运行设置",
          en: "Each keeps its own service and runtime settings",
        },
        evidence: {
          kind: "file",
          lines: [
            { zh: "provider = ...", en: "provider = ..." },
            { zh: "sandbox = ...", en: "sandbox = ..." },
          ],
        },
        tone: "brand",
      },
      {
        id: "run",
        label: { zh: "本次工具运行", en: "Current tool run" },
        detail: { zh: "按选中的配置工作", en: "Works with the selected configuration" },
        evidence: {
          kind: "status",
          lines: [
            { zh: "当前：工作", en: "Active: work" },
            { zh: "使用已选设置", en: "Uses selected settings" },
          ],
        },
      },
    ],
    relations: [
      { from: "selector", to: "sets", label: { zh: "切换配置组", en: "selects a set" } },
      { from: "sets", to: "run", label: { zh: "应用设置", en: "applies settings" } },
    ],
    conclusion: {
      zh: "Profile 主要隔离配置，不等于新建一个会话；会话和配置是两个不同概念。",
      en: "A Profile isolates configuration; it does not create a new session. Sessions and configuration are different concepts.",
    },
  },
  "project-rules": {
    ariaLabel: {
      zh: "项目仓库、规则文件和 Agent 行为的关系",
      en: "How a repository rule file influences agent behavior",
    },
    nodes: [
      {
        id: "repo",
        label: { zh: "项目仓库", en: "Project repository" },
        detail: {
          zh: "代码、目录和当前任务所在的位置",
          en: "Where the code, folders, and task live",
        },
        evidence: {
          kind: "tree",
          lines: [
            { zh: "project/", en: "project/" },
            { zh: "src/", en: "src/" },
            { zh: "AGENTS.md · CLAUDE.md", en: "AGENTS.md · CLAUDE.md" },
          ],
        },
      },
      {
        id: "rules",
        label: { zh: "AGENTS.md / CLAUDE.md", en: "AGENTS.md / CLAUDE.md" },
        detail: { zh: "说明当前范围内要遵守的规则", en: "States rules for the applicable scope" },
        evidence: {
          kind: "file",
          lines: [
            { zh: "AGENTS.md / CLAUDE.md", en: "AGENTS.md / CLAUDE.md" },
            { zh: "作用域规则", en: "Scoped rules" },
          ],
        },
        tone: "brand",
      },
      {
        id: "behavior",
        label: { zh: "Agent 行为", en: "Agent behavior" },
        detail: {
          zh: "读文件、改代码和验证时遵守规则",
          en: "Follows the rules while reading, editing, and verifying",
        },
        evidence: {
          kind: "status",
          lines: [
            { zh: "读取", en: "Read" },
            { zh: "按规则执行", en: "Follows rules" },
          ],
        },
      },
    ],
    relations: [
      { from: "repo", to: "rules", label: { zh: "按作用域读取", en: "reads by scope" } },
      { from: "rules", to: "behavior", label: { zh: "影响执行", en: "shapes actions" } },
    ],
    conclusion: {
      zh: "项目规则告诉 Agent 在当前目录怎样工作；它不是模型本身的永久记忆。",
      en: "Project rules tell an agent how to work in a directory; they are not permanent memory inside the model.",
    },
  },
  hook: {
    ariaLabel: {
      zh: "生命周期事件触发 Hook 并得到命令结果",
      en: "A lifecycle event triggering a Hook and receiving a result",
    },
    nodes: [
      {
        id: "event",
        label: { zh: "生命周期事件", en: "Lifecycle event" },
        detail: {
          zh: "例如工具开始或完成一次动作",
          en: "For example, an action starts or finishes",
        },
        evidence: {
          kind: "timeline",
          lines: [
            { zh: "开始编辑", en: "Before edit" },
            { zh: "命令完成", en: "After command" },
          ],
        },
      },
      {
        id: "hook",
        label: { zh: "Hook", en: "Hook" },
        detail: { zh: "在指定事件发生时被触发", en: "Runs when the configured event occurs" },
        evidence: {
          kind: "file",
          lines: [
            { zh: "Hook 配置", en: "Hook config" },
            { zh: "command: npm test", en: "command: npm test" },
          ],
        },
        tone: "brand",
      },
      {
        id: "result",
        label: { zh: "命令或结果", en: "Command or result" },
        detail: {
          zh: "执行检查、记录或后续动作",
          en: "Runs a check, records data, or performs a follow-up",
        },
        evidence: {
          kind: "status",
          lines: [
            { zh: "检查通过", en: "Check passed" },
            { zh: "记录结果", en: "Result recorded" },
          ],
        },
      },
    ],
    relations: [
      { from: "event", to: "hook", label: { zh: "触发", en: "triggers" } },
      { from: "hook", to: "result", label: { zh: "执行动作", en: "runs action" } },
    ],
    conclusion: {
      zh: "Hook 是事件触发的自动动作，不是用户每次手动输入的提示词。",
      en: "A Hook is an event-triggered action, not a prompt the user must type every time.",
    },
  },
  plugin: {
    ariaLabel: {
      zh: "编辑器或工作区通过 Plugin 获得界面能力",
      en: "An editor or workspace gaining a tool surface through a Plugin",
    },
    nodes: [
      {
        id: "workspace",
        label: { zh: "编辑器 / 工作区", en: "Editor / workspace" },
        detail: {
          zh: "用户正在使用的开发环境",
          en: "The development environment the user is using",
        },
        evidence: {
          kind: "window",
          lines: [
            { zh: "编辑器", en: "Editor" },
            { zh: "文件树", en: "File tree" },
          ],
        },
      },
      {
        id: "plugin",
        label: { zh: "Plugin", en: "Plugin" },
        detail: {
          zh: "把扩展能力接入宿主环境",
          en: "Connects an extension to the host environment",
        },
        evidence: {
          kind: "code",
          lines: [
            { zh: "Plugin", en: "Plugin" },
            { zh: "扩展入口", en: "Extension entry" },
          ],
        },
        tone: "brand",
      },
      {
        id: "surface",
        label: { zh: "界面中的工具", en: "Tool surface" },
        detail: { zh: "菜单、面板或编辑器内能力", en: "A menu, panel, or in-editor capability" },
        evidence: {
          kind: "window",
          lines: [
            { zh: "菜单", en: "Menu" },
            { zh: "侧边面板", en: "Side panel" },
          ],
        },
      },
    ],
    relations: [
      { from: "workspace", to: "plugin", label: { zh: "加载扩展", en: "loads extension" } },
      { from: "plugin", to: "surface", label: { zh: "提供界面入口", en: "adds an interface" } },
    ],
    conclusion: {
      zh: "Plugin 主要扩展宿主工具的能力和界面；它不等同于 MCP 的连接协议或 Skill 的做事方法。",
      en: "A Plugin mainly extends a host tool's capabilities and interface; it is not the MCP connection protocol or a Skill's method.",
    },
  },
  sandbox: {
    ariaLabel: {
      zh: "Agent 进程受到文件和网络边界限制",
      en: "An agent process operating within file and network boundaries",
    },
    nodes: [
      {
        id: "process",
        label: { zh: "Agent 进程", en: "Agent process" },
        detail: { zh: "尝试读取文件或访问网络", en: "Tries to read files or access the network" },
        evidence: {
          kind: "terminal",
          lines: [
            { zh: "读取项目文件", en: "Read project files" },
            { zh: "执行命令", en: "Run command" },
          ],
        },
      },
      {
        id: "boundary",
        label: { zh: "文件 / 网络边界", en: "File / network boundary" },
        detail: { zh: "规定哪些资源可以接触", en: "Defines which resources can be reached" },
        evidence: {
          kind: "boundary",
          lines: [
            { zh: "project/ 允许", en: "project/ allowed" },
            { zh: "网络受限", en: "network limited" },
          ],
        },
        tone: "warning",
      },
      {
        id: "access",
        label: { zh: "允许 / 拒绝访问", en: "Access allowed / denied" },
        detail: { zh: "系统返回可观察的结果", en: "The system returns an observable result" },
        evidence: {
          kind: "status",
          lines: [
            { zh: "文件：允许", en: "File: allowed" },
            { zh: "网络：拒绝", en: "Network: denied" },
          ],
        },
      },
    ],
    relations: [
      { from: "process", to: "boundary", label: { zh: "受到限制", en: "meets boundary" } },
      { from: "boundary", to: "access", label: { zh: "放行或拦截", en: "allows or blocks" } },
    ],
    conclusion: {
      zh: "Sandbox 是运行边界；它减少越界影响，但不能替代权限、审核和用户确认。",
      en: "A Sandbox is a runtime boundary; it reduces blast radius but does not replace permissions, review, or user approval.",
    },
  },
};
