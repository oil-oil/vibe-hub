import { useContext, useState, type ReactNode } from "react";
import { VisualLocaleContext, VisualStage } from "../shared-runtime";
import { text, type LocalizedText } from "./shared";

type PermissionModeOptionId = "ask" | "approve" | "full" | "custom";

type PermissionModeStatus = {
  readonly label: LocalizedText;
  readonly value: LocalizedText;
};

type PermissionModeOption = {
  readonly id: PermissionModeOptionId;
  readonly icon: string;
  readonly label: LocalizedText;
  readonly description: LocalizedText;
  readonly status: readonly PermissionModeStatus[];
  readonly commonSettings?: LocalizedText;
};

const PERMISSION_MODE_OPTIONS: readonly PermissionModeOption[] = [
  {
    id: "ask",
    icon: "ti-hand-stop",
    label: { zh: "请求批准", en: "Ask for approval" },
    description: {
      zh: "Codex 可以读取和编辑当前工作区的文件，并运行常规本地命令。访问互联网或超出工作区边界前，它会先询问。",
      en: "Codex can read and edit files in the current workspace and run routine local commands. It asks before using the internet or going beyond the workspace boundary.",
    },
    status: [
      {
        label: { zh: "沙箱", en: "Sandbox" },
        value: { zh: "workspace-write", en: "workspace-write" },
      },
      {
        label: { zh: "审批策略", en: "Approvals policy" },
        value: { zh: "on-request", en: "on-request" },
      },
      { label: { zh: "审查者", en: "Reviewer" }, value: { zh: "用户", en: "user" } },
    ],
  },
  {
    id: "approve",
    icon: "ti-shield-check",
    label: { zh: "代为批准", en: "Approve for me" },
    description: {
      zh: "代为批准会沿用“请求批准”的 workspace-write 沙箱，但符合条件的审批请求会交给自动审查，而不是显示给用户手动批准。",
      en: "Approve for me keeps the same workspace-write sandbox as Ask for approval, but eligible approval requests are routed through automatic review instead of showing a prompt for manual approval.",
    },
    status: [
      {
        label: { zh: "沙箱", en: "Sandbox" },
        value: { zh: "workspace-write", en: "workspace-write" },
      },
      {
        label: { zh: "审批策略", en: "Approvals policy" },
        value: { zh: "on-request", en: "on-request" },
      },
      { label: { zh: "审查者", en: "Reviewer" }, value: { zh: "自动审查", en: "auto_review" } },
    ],
  },
  {
    id: "full",
    icon: "ti-alert-circle",
    label: { zh: "完全访问", en: "Full access" },
    description: {
      zh: "Codex 可以编辑工作区之外的文件并访问互联网，无需请求批准。只有在你希望 Codex 获得完整机器访问权限时才使用此设置。",
      en: "Codex can edit files outside the workspace and use the internet without asking for approval. Use this only when you want Codex to operate with full machine access.",
    },
    status: [
      {
        label: { zh: "沙箱", en: "Sandbox" },
        value: { zh: "danger-full-access", en: "danger-full-access" },
      },
      { label: { zh: "审批策略", en: "Approvals policy" }, value: { zh: "never", en: "never" } },
      { label: { zh: "审查者", en: "Reviewer" }, value: { zh: "不适用", en: "Not Applicable" } },
    ],
  },
  {
    id: "custom",
    icon: "ti-settings-2",
    label: { zh: "自定义（config.toml）", en: "Custom (config.toml)" },
    description: {
      zh: "Codex 使用本地配置中的权限配置和沙箱设置。你可以在这里定义比内置预设更窄或更宽的默认范围。",
      en: "Codex uses the permissions profile and sandbox settings from your local configuration. This is where you define narrower or broader defaults than the built-in presets.",
    },
    status: [
      {
        label: { zh: "沙箱", en: "Sandbox" },
        value: { zh: "在配置中设置", en: "Configured in profile" },
      },
      {
        label: { zh: "审批策略", en: "Approvals policy" },
        value: { zh: "在配置中设置", en: "Configured in profile" },
      },
      {
        label: { zh: "审查者", en: "Reviewer" },
        value: { zh: "在配置中设置", en: "Configured in profile" },
      },
    ],
    commonSettings: {
      zh: "常见自定义设置包括 default_permissions、sandbox_mode、approval_policy 和命名的 [permissions.<name>] 配置。",
      en: "Common custom settings include default_permissions, sandbox_mode, approval_policy, and named [permissions.<name>] profiles.",
    },
  },
];

export function PermissionModeVisual(): ReactNode {
  const locale = useContext(VisualLocaleContext);
  const [selectedId, setSelectedId] = useState<PermissionModeOptionId>("ask");
  const [menuOpen, setMenuOpen] = useState(true);
  const selected =
    PERMISSION_MODE_OPTIONS.find((option) => option.id === selectedId) ??
    PERMISSION_MODE_OPTIONS[0]!;
  const stageLabel = locale === "en" ? "Codex permissions" : "Codex 权限设置";

  return (
    <VisualStage label={stageLabel} className="permission-mode-visual">
      <div className={`permission-mode-codex-shell${menuOpen ? " is-menu-open" : ""}`}>
        <div className="permission-mode-composer">
          <span className="permission-mode-composer-placeholder">
            {locale === "en" ? "Ask Codex anything." : "向 Codex 提问。"}
          </span>
          <div className="permission-mode-toolbar">
            <div className="permission-mode-toolbar-group permission-mode-toolbar-group-start">
              <span className="permission-mode-tool-button" aria-hidden="true">
                <i className="ti ti-plus" />
              </span>
              <div className="permission-mode-selector">
                <button
                  type="button"
                  className="permission-mode-selector-trigger"
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                  onClick={() => setMenuOpen((open) => !open)}
                >
                  <i
                    className={`ti ${selected.icon} permission-mode-selector-icon`}
                    aria-hidden="true"
                  />
                  <span>{text(selected.label, locale)}</span>
                  <i
                    className="ti ti-chevron-down permission-mode-selector-chevron"
                    aria-hidden="true"
                  />
                </button>
                {menuOpen && (
                  <div
                    className="permission-mode-selector-menu"
                    role="menu"
                    aria-label={locale === "en" ? "Choose an option" : "选择权限设置"}
                  >
                    {PERMISSION_MODE_OPTIONS.map((option) => {
                      const isSelected = option.id === selectedId;
                      return (
                        <button
                          type="button"
                          className={`permission-mode-option${isSelected ? " is-selected" : ""}`}
                          role="menuitemradio"
                          aria-checked={isSelected}
                          onClick={() => {
                            setSelectedId(option.id);
                          }}
                          key={option.id}
                        >
                          <i
                            className={`ti ${option.icon} permission-mode-option-icon`}
                            aria-hidden="true"
                          />
                          <span>{text(option.label, locale)}</span>
                          {isSelected && (
                            <i
                              className="ti ti-check permission-mode-option-check"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
            <div
              className="permission-mode-toolbar-group permission-mode-toolbar-group-end"
              aria-hidden="true"
            >
              <span className="permission-mode-model">5.6 Sol Medium</span>
              <span className="permission-mode-tool-button">
                <i className="ti ti-microphone" />
              </span>
              <span className="permission-mode-send-button">
                <i className="ti ti-arrow-up" />
              </span>
            </div>
          </div>
        </div>
        <section className="permission-mode-details" aria-live="polite">
          <div className="permission-mode-details-heading">
            <i className={`ti ${selected.icon}`} aria-hidden="true" />
            <h4>{text(selected.label, locale)}</h4>
          </div>
          <p>{text(selected.description, locale)}</p>
          <dl>
            {selected.status.map((item) => (
              <div key={item.label.en}>
                <dt>{text(item.label, locale)}</dt>
                <dd>
                  <code>{text(item.value, locale)}</code>
                </dd>
              </div>
            ))}
          </dl>
          {selected.commonSettings && <p>{text(selected.commonSettings, locale)}</p>}
        </section>
      </div>
    </VisualStage>
  );
}

type ConfigFileDoc = {
  readonly url: string;
  readonly label: LocalizedText;
  readonly logo: ConfigFileLogo;
};

type ConfigFileLogo = {
  readonly src: string;
  readonly alt: LocalizedText;
};

type ConfigFileTool = {
  readonly id: string;
  readonly name: LocalizedText;
  readonly supportsEditing: boolean;
  readonly locations?: readonly LocalizedText[];
  readonly productConfiguration?: LocalizedText;
  readonly doc: ConfigFileDoc;
};

const CONFIG_FILE_TOOLS: readonly ConfigFileTool[] = [
  {
    id: "codex",
    name: { zh: "Codex", en: "Codex" },
    supportsEditing: true,
    locations: [
      { zh: "~/.codex/config.toml", en: "~/.codex/config.toml" },
      {
        zh: "项目级：<项目目录>/.codex/config.toml",
        en: "Project: <project directory>/.codex/config.toml",
      },
    ],
    doc: {
      url: "https://developers.openai.com/codex/config-reference/",
      label: { zh: "官方文档", en: "Official docs" },
      logo: {
        src: "/assets/ai-tools/codex.png",
        alt: { zh: "Codex 官方 Logo", en: "Codex official logo" },
      },
    },
  },
  {
    id: "claude-code",
    name: { zh: "Claude Code", en: "Claude Code" },
    supportsEditing: true,
    locations: [
      { zh: "~/.claude/settings.json", en: "~/.claude/settings.json" },
      {
        zh: "项目级：<项目目录>/.claude/settings.json",
        en: "Project: <project directory>/.claude/settings.json",
      },
    ],
    doc: {
      url: "https://code.claude.com/docs/en/settings",
      label: { zh: "官方文档", en: "Official docs" },
      logo: {
        src: "/assets/ai-tools/claude-code.ico",
        alt: { zh: "Claude Code 官方 Logo", en: "Claude Code official logo" },
      },
    },
  },
  {
    id: "gemini-cli",
    name: { zh: "Gemini CLI", en: "Gemini CLI" },
    supportsEditing: true,
    locations: [
      {
        zh: "%USERPROFILE%\\.gemini\\settings.json",
        en: "%USERPROFILE%\\.gemini\\settings.json",
      },
      {
        zh: "项目级：<项目目录>\\.gemini\\settings.json",
        en: "Project: <project directory>\\.gemini\\settings.json",
      },
    ],
    doc: {
      url: "https://geminicli.com/docs/reference/configuration/",
      label: { zh: "官方文档", en: "Official docs" },
      logo: {
        src: "/assets/ai-tools/gemini-cli.ico",
        alt: { zh: "Gemini CLI 官方 Logo", en: "Gemini CLI official logo" },
      },
    },
  },
  {
    id: "qoder",
    name: { zh: "Qoder", en: "Qoder" },
    supportsEditing: false,
    productConfiguration: {
      zh: "可通过工具内的模型配置入口 /model 配置。",
      en: "Configure models from the in-tool /model entry.",
    },
    doc: {
      url: "https://docs.qoder.com/cli/custom-models.md",
      label: { zh: "官方文档", en: "Official docs" },
      logo: {
        src: "/assets/ai-tools/qoder.svg",
        alt: { zh: "Qoder 官方 Logo", en: "Qoder official logo" },
      },
    },
  },
  {
    id: "trae",
    name: { zh: "Trae", en: "Trae" },
    supportsEditing: false,
    productConfiguration: {
      zh: "可通过产品内“设置 → 模型”配置。",
      en: "Configure models in the product under “Settings → Models”.",
    },
    doc: {
      url: "https://docs.trae.ai/ide/models?_lang=en",
      label: { zh: "官方文档", en: "Official docs" },
      logo: {
        src: "/assets/ai-tools/trae.png",
        alt: { zh: "Trae 官方 Logo", en: "Trae official logo" },
      },
    },
  },
  {
    id: "workbuddy",
    name: { zh: "WorkBuddy", en: "WorkBuddy" },
    supportsEditing: false,
    productConfiguration: {
      zh: "可通过产品内“设置 → 模型”配置。",
      en: "Configure models in the product under “Settings → Models”.",
    },
    doc: {
      url: "https://www.workbuddy.ai/docs/zh/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Model",
      label: { zh: "官方文档", en: "Official docs" },
      logo: {
        src: "/assets/ai-tools/workbuddy.svg",
        alt: { zh: "WorkBuddy 官方 Logo", en: "WorkBuddy official logo" },
      },
    },
  },
];

export function ConfigFileVisual(): ReactNode {
  const locale = useContext(VisualLocaleContext);
  const isEn = locale === "en";
  const stageLabel = isEn ? "AI tool configuration file comparison" : "AI 工具配置文件对照";

  return (
    <VisualStage label={stageLabel} className="config-file-visual">
      <div className="config-file-table-wrap">
        <table
          className="config-file-table"
          aria-label={isEn ? "AI tool configuration file comparison" : "AI 工具配置文件对照"}
        >
          <thead>
            <tr>
              <th scope="col">{isEn ? "AI tool" : "AI 工具名称"}</th>
              <th scope="col">{isEn ? "Can edit config file" : "是否支持修改配置文件"}</th>
              <th scope="col">{isEn ? "Configuration file location" : "配置文件位置"}</th>
              <th scope="col">{isEn ? "Official docs" : "官方文档"}</th>
            </tr>
          </thead>
          <tbody>
            {CONFIG_FILE_TOOLS.map((tool) => (
              <tr key={tool.id}>
                <th scope="row">{text(tool.name, locale)}</th>
                <td>
                  <span
                    className={`config-file-status ${tool.supportsEditing ? "is-supported" : "is-unsupported"}`}
                  >
                    {tool.supportsEditing
                      ? isEn
                        ? "Supported"
                        : "支持"
                      : isEn
                        ? "Not supported"
                        : "不支持"}
                  </span>
                </td>
                <td>
                  <div className="config-file-location">
                    {tool.supportsEditing ? (
                      tool.locations?.map((location) => (
                        <code className="config-file-path" key={location.en}>
                          {text(location, locale)}
                        </code>
                      ))
                    ) : (
                      <span className="config-file-product">
                        {text(tool.productConfiguration!, locale)}
                      </span>
                    )}
                  </div>
                </td>
                <td className="config-file-doc-cell">
                  <a
                    className="config-file-doc"
                    href={tool.doc.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {/* Local brand marks are shipped with the visual at their rendered size. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="config-file-doc-logo"
                      src={tool.doc.logo.src}
                      alt={text(tool.doc.logo.alt, locale)}
                      width={28}
                      height={28}
                    />
                    <span className="config-file-doc-label">
                      <span>{text(tool.doc.label, locale)}</span>
                      <i className="ti ti-external-link" aria-hidden="true" />
                    </span>
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </VisualStage>
  );
}
