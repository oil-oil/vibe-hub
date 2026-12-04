"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { CLIENT_ENTRIES } from "../../catalog/client-catalog.ts";
import { CAT_LABELS } from "../../i18n.ts";
import { entryPath } from "../../routes";
import skillConfig from "../../../skills/vibehub/vibehub.config.json";

const SKILL_REPO_URL = skillConfig.repositoryUrl;
const CLIENT_ENTRY_BY_ID = new Map(CLIENT_ENTRIES.map((entry) => [entry.id, entry]));
const TOOLTIP_ENTRY = CLIENT_ENTRY_BY_ID.get("tooltip");
type Locale = "zh" | "en";

function plainCatalogCopy(value: string, locale: Locale): string {
  return String(value || "").replace(/\{c:([^}]+)\}/g, (_, id) => {
    const entry = CLIENT_ENTRY_BY_ID.get(id);
    return locale === "en" ? entry?.name || id : entry?.cn || entry?.name || id;
  });
}

const SKILL_COPY = {
  zh: {
    installPrompt: `帮我安装这个仓库里的 ${skillConfig.skillPath} Skill。`,
    copied: "已复制",
    copy: "复制",
    breadcrumbAria: "面包屑",
    catalog: "术语图鉴",
    hero: (
      <>
        <span className="skill-hero-context">让 Vibe Coding</span>
        <strong>
          表达更<span className="skill-hero-accent">准确</span>
        </strong>
      </>
    ),
    heroDescription:
      "每当你的描述可能产生歧义，VibeHub 都会找出更恰当的技术术语，把需求改成可以直接发给 Agent 的准确表达，并附上通俗解释和链接。",
    terms: "个可视化术语",
    coreActions: "个核心功能",
    start: "一句话即可开始",
    demoAria: "VibeHub Skill 真实对话演示",
    agentTab: "Agent 对话",
    chatAddress: "agent.local/project",
    userMessage: "鼠标放到这个按钮上时，显示一个小提示，告诉用户它是做什么的。",
    agentDone: "已完成",
    demoAgentReplyStart: "已经加好了：鼠标悬停或键盘聚焦时，会显示“下载”。这种短提示通常叫 ",
    demoAgentTerm: "Tooltip（文字提示）",
    demoAgentReplyEnd: "。",
    demoHint: "点击术语，原地查看通俗解释",
    closeTermPreview: "关闭术语解释",
    openFullTerm: "打开完整词条",
    installation: "一分钟安装",
    installTitle: "复制这段话，发给你的 Agent",
    installDescription: "Agent 会打开 GitHub 仓库并完成安装。",
    copyInstall: "复制安装指令",
    rewriteEyebrow: "功能一 · 规范表达",
    rewriteTitle: "把模糊描述改成可以直接发送的需求",
    rewriteDescription:
      "Skill 会保留你的原意，只补上真正有用的术语，不擅自增加框架、参数或实现方案。",
    before: "你的原话",
    beforeText: "这个按钮鼠标放上去变个色，点下去也要有一下反馈。",
    after: "可以直接对 Agent 说",
    afterStart: "为按钮补充",
    afterMiddle: "状态和",
    afterEnd: "状态，并使用",
    afterTail: "让状态变化更自然。",
    copyRewrite: "复制规范后的表达",
    suggestEyebrow: "功能二 · 主动提示",
    suggestTitle: "不用先问“这叫什么”",
    suggestDescription:
      "只要你的描述存在歧义或缺少恰当名词，Skill 就会主动指出最相关的 1–3 个术语，并把解释放在当前场景里，不需要等你追问。",
    userSays: "你说",
    userQuote: "这个设置我想改了就马上生效，不想再点一次保存。",
    agentReplies: "VibeHub 提示",
    agentReplyStart: "这种场景通常适合",
    agentReplyEnd:
      "：它适合只有开和关两种状态、修改后立即生效的设置。如果用户需要先调整多项内容再统一确认，就不应该这样设计。",
    inlineLink: "术语第一次出现时直接链接到 VibeHub",
    plainExplanation: "解释紧跟当前任务，不讲百科式定义",
    noOverload: "每次最多提示 3 个真正相关的术语",
  },
  en: {
    installPrompt: `Install the ${skillConfig.skillPath} Skill from this repository.`,
    copied: "Copied",
    copy: "Copy",
    breadcrumbAria: "Breadcrumb",
    catalog: "Term catalog",
    hero: (
      <>
        Turn rough ideas
        <br />
        into clear requests
        <br />
        your Agent understands
      </>
    ),
    heroDescription:
      "Whenever a description could be misunderstood, VibeHub finds the most fitting technical terms, turns it into a request that is ready to send, and adds plain-English explanations and links.",
    terms: "visual term guides",
    coreActions: "core functions",
    start: "Start with one sentence",
    demoAria: "A real VibeHub Skill conversation",
    agentTab: "Agent conversation",
    chatAddress: "agent.local/project",
    userMessage: "When someone hovers over this button, show a short hint explaining what it does.",
    agentDone: "Done",
    demoAgentReplyStart:
      "Done. Hovering over or focusing the button now shows “Download.” This kind of short hint is usually called a ",
    demoAgentTerm: "Tooltip",
    demoAgentReplyEnd: ".",
    demoHint: "Select the term to see a plain-English explanation here",
    closeTermPreview: "Close term explanation",
    openFullTerm: "Open the full guide",
    installation: "Install in a minute",
    installTitle: "Copy this and send it to your Agent",
    installDescription: "Your Agent will open the GitHub repository and install the Skill.",
    copyInstall: "Copy install request",
    rewriteEyebrow: "Function one · Rewrite",
    rewriteTitle: "Turn everyday language into a request that is ready to send",
    rewriteDescription:
      "The Skill preserves your intent and adds only the terms that help. It will not invent a framework, parameters, or implementation details.",
    before: "What you said",
    beforeText:
      "Change the button color when I move the mouse over it, and make it react when I press it.",
    after: "Ready to send",
    afterStart: "Add a",
    afterMiddle: "state and an",
    afterEnd: "state to the button, then use a",
    afterTail: "to make the visual change feel smooth.",
    copyRewrite: "Copy rewritten request",
    suggestEyebrow: "Function two · Proactive hints",
    suggestTitle: "You do not have to ask, “What is this called?”",
    suggestDescription:
      "Whenever your wording is ambiguous or missing the right name, the Skill surfaces the one to three terms that actually matter and explains them in context—before you have to ask.",
    userSays: "You said",
    userQuote:
      "I want this setting to take effect as soon as I change it. I do not want another Save button.",
    agentReplies: "VibeHub suggests",
    agentReplyStart: "A",
    agentReplyEnd:
      "is usually a good fit here: it works for a setting with two states that takes effect immediately. If people need to adjust several options and confirm them together, this is not the right pattern.",
    inlineLink: "The first mention links straight to VibeHub",
    plainExplanation: "The explanation stays tied to the task at hand",
    noOverload: "Only one to three genuinely useful terms at a time",
  },
};

type SkillCopy = typeof SKILL_COPY.zh;

function CopyButton({
  text,
  label,
  copiedLabel,
}: {
  text: string;
  label: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState<boolean>(false);
  const [widths, setWidths] = useState<{ idle: number; success: number } | null>(null);
  const idleRef = useRef<HTMLSpanElement>(null);
  const successRef = useRef<HTMLSpanElement>(null);
  const resetTimerRef = useRef<number | null>(null);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => setCopied(false), 1600);
  }

  useLayoutEffect(() => {
    const idle = idleRef.current?.getBoundingClientRect().width ?? 0;
    const success = successRef.current?.getBoundingClientRect().width ?? 0;
    if (idle && success) setWidths({ idle, success });
  }, [label, copiedLabel]);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const widthStyle = widths
    ? ({
        "--skill-copy-idle-width": `${widths.idle}px`,
        "--skill-copy-success-width": `${widths.success}px`,
      } as CSSProperties)
    : undefined;

  return (
    <button
      type="button"
      className={`skill-copy${copied ? " is-copied" : ""}`}
      style={widthStyle}
      onClick={copy}
      aria-label={copied ? copiedLabel : label}
    >
      <span className="skill-copy-state skill-copy-idle" ref={idleRef} aria-hidden="true">
        <i className="ti ti-copy" />
        <span>{label}</span>
      </span>
      <span className="skill-copy-state skill-copy-success" ref={successRef} aria-hidden="true">
        <i className="ti ti-check" />
        <span>{copiedLabel}</span>
      </span>
    </button>
  );
}

function TermLink({ id, locale, children }: { id: string; locale: Locale; children: ReactNode }) {
  return (
    <a className="skill-term-link" href={entryPath(id, locale)}>
      {children}
    </a>
  );
}

function ConversationBrowserDemo({ copy, locale }: { copy: SkillCopy; locale: Locale }) {
  const [termOpen, setTermOpen] = useState<boolean>(false);
  if (!TOOLTIP_ENTRY) return null;
  const termHref = entryPath("tooltip", locale);
  const localizedTerm = locale === "en" ? TOOLTIP_ENTRY.en : TOOLTIP_ENTRY;
  const termCategory =
    locale === "en" ? CAT_LABELS.en[TOOLTIP_ENTRY.cat] || TOOLTIP_ENTRY.cat : TOOLTIP_ENTRY.cat;
  const termTitle = locale === "en" ? TOOLTIP_ENTRY.name : TOOLTIP_ENTRY.cn;
  const termSecondaryTitle = locale === "en" ? "" : TOOLTIP_ENTRY.name;

  return (
    <section className="skill-browser-demo" aria-label={copy.demoAria}>
      <div className="skill-browser-chrome">
        <span className="skill-browser-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="skill-browser-back" aria-hidden="true">
          <i className="ti ti-arrow-left" aria-hidden="true" />
        </span>
        <div className="skill-browser-address">
          <i className="ti ti-lock" aria-hidden="true" />
          <span>{copy.chatAddress}</span>
        </div>
        <span className="skill-browser-more" aria-hidden="true">
          •••
        </span>
      </div>

      <div className="skill-browser-tab">
        <i className="ti ti-message-circle" aria-hidden="true" />
        <span>{copy.agentTab}</span>
      </div>

      <div className="skill-browser-viewport" aria-live="polite">
        <div className="skill-browser-thread">
          <div className="skill-browser-user">
            <span>{copy.userMessage}</span>
          </div>
          <div className="skill-browser-agent">
            <div className="skill-browser-agent-head">
              <i className="ti ti-sparkles" aria-hidden="true" />
              <strong>Agent</strong>
              <span>
                <i className="ti ti-check" aria-hidden="true" />
                {copy.agentDone}
              </span>
            </div>
            <div className="skill-browser-agent-bubble">
              <p>
                {copy.demoAgentReplyStart}
                <button
                  type="button"
                  className="skill-browser-term-trigger"
                  aria-expanded={termOpen}
                  aria-controls="skill-tooltip-preview"
                  onClick={() => setTermOpen((open) => !open)}
                >
                  {copy.demoAgentTerm}
                </button>
                {copy.demoAgentReplyEnd}
              </p>
              {termOpen ? (
                <aside
                  id="skill-tooltip-preview"
                  className="skill-browser-term-popover"
                  role="dialog"
                  aria-modal="false"
                  aria-labelledby="skill-tooltip-preview-title"
                >
                  <header>
                    <span>{termCategory}</span>
                    <button
                      type="button"
                      aria-label={copy.closeTermPreview}
                      onClick={() => setTermOpen(false)}
                    >
                      <i className="ti ti-x" aria-hidden="true" />
                    </button>
                  </header>
                  <h2 id="skill-tooltip-preview-title">
                    {termTitle}
                    {termSecondaryTitle ? <small>{termSecondaryTitle}</small> : null}
                  </h2>
                  <strong>{plainCatalogCopy(localizedTerm.tagline, locale)}</strong>
                  <p>{plainCatalogCopy(localizedTerm.desc, locale)}</p>
                  <a href={termHref}>
                    {copy.openFullTerm}
                    <i className="ti ti-arrow-up-right" aria-hidden="true" />
                  </a>
                </aside>
              ) : null}
            </div>
            <small>
              <i className="ti ti-pointer" aria-hidden="true" />
              {copy.demoHint}
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}

function RewrittenSentence({ copy, locale }: { copy: SkillCopy; locale: Locale }) {
  return (
    <>
      {copy.afterStart}{" "}
      <TermLink id="hover" locale={locale}>
        Hover
      </TermLink>{" "}
      {copy.afterMiddle}{" "}
      <TermLink id="active" locale={locale}>
        Active
      </TermLink>{" "}
      {copy.afterEnd}{" "}
      <TermLink id="transition" locale={locale}>
        Transition
      </TermLink>{" "}
      {copy.afterTail}
    </>
  );
}

function RewriteVisual({ copy, locale }: { copy: SkillCopy; locale: Locale }) {
  const plainText =
    locale === "en"
      ? "Add a Hover state and an Active state to the button, then use a Transition to make the visual change feel smooth."
      : "为按钮补充 Hover 状态和 Active 状态，并使用 Transition 让状态变化更自然。";

  return (
    <div className="skill-rewrite-visual">
      <div className="skill-rewrite-before">
        <span>{copy.before}</span>
        <p>{copy.beforeText}</p>
      </div>
      <i className="ti ti-arrow-down skill-rewrite-arrow" aria-hidden="true" />
      <div className="skill-rewrite-after">
        <header>
          <span>{copy.after}</span>
          <CopyButton text={plainText} label={copy.copyRewrite} copiedLabel={copy.copied} />
        </header>
        <p>
          <RewrittenSentence copy={copy} locale={locale} />
        </p>
      </div>
    </div>
  );
}

function SuggestVisual({ copy, locale }: { copy: SkillCopy; locale: Locale }) {
  return (
    <div className="skill-suggest-visual">
      <div className="skill-dialogue-user">
        <small>{copy.userSays}</small>
        <p>{copy.userQuote}</p>
      </div>
      <div className="skill-dialogue-agent">
        <header>
          <i className="ti ti-sparkles" aria-hidden="true" />
          <small>{copy.agentReplies}</small>
        </header>
        <p>
          {copy.agentReplyStart}{" "}
          <TermLink id="switch" locale={locale}>
            Switch
          </TermLink>
          {copy.agentReplyEnd}
        </p>
      </div>
      <ul className="skill-suggest-rules">
        <li>
          <i className="ti ti-link" aria-hidden="true" />
          {copy.inlineLink}
        </li>
        <li>
          <i className="ti ti-message-circle" aria-hidden="true" />
          {copy.plainExplanation}
        </li>
        <li>
          <i className="ti ti-filter" aria-hidden="true" />
          {copy.noOverload}
        </li>
      </ul>
    </div>
  );
}

export default function SkillPage({
  locale = "zh",
  onBack,
}: {
  locale?: Locale;
  onBack: () => void;
}) {
  const copy = (SKILL_COPY[locale] ?? SKILL_COPY.zh) as SkillCopy;
  const installPrompt = `${SKILL_REPO_URL}\n${copy.installPrompt}`;

  return (
    <div className="skill-page">
      <div className="skill-detail">
        <nav className="detail-breadcrumb skill-breadcrumb" aria-label={copy.breadcrumbAria}>
          <button className="breadcrumb-link" type="button" onClick={onBack}>
            {copy.catalog}
          </button>
          <span className="breadcrumb-separator" aria-hidden="true">
            ›
          </span>
          <span className="breadcrumb-current" aria-current="page">
            VibeHub Skill
          </span>
        </nav>

        <section className="skill-intro">
          <div className="skill-intro-copy">
            <div className="skill-label">VibeHub Skill</div>
            <h1>{copy.hero}</h1>
            <p>{copy.heroDescription}</p>
            <div className="skill-facts">
              <div className="skill-fact">
                <b>{CLIENT_ENTRIES.length}</b>
                <span>{copy.terms}</span>
              </div>
              <div className="skill-fact">
                <b>2</b>
                <span>{copy.coreActions}</span>
              </div>
              <div className="skill-fact">
                <i className="ti ti-message" aria-hidden="true" />
                <span>{copy.start}</span>
              </div>
            </div>
          </div>
          <ConversationBrowserDemo copy={copy} locale={locale} />
        </section>

        <section className="skill-install" id="skill-install" aria-labelledby="install-title">
          <div className="skill-install-copy">
            <small>{copy.installation}</small>
            <h2 id="install-title">{copy.installTitle}</h2>
            <p>{copy.installDescription}</p>
          </div>
          <div className="skill-install-prompt">
            <code>
              <a href={SKILL_REPO_URL} target="_blank" rel="noreferrer">
                {SKILL_REPO_URL}
              </a>
              <span>{copy.installPrompt}</span>
            </code>
            <CopyButton text={installPrompt} label={copy.copyInstall} copiedLabel={copy.copied} />
          </div>
        </section>

        <section className="skill-block" aria-labelledby="rewrite-title">
          <div className="skill-block-title">
            <span>{copy.rewriteEyebrow}</span>
            <h2 id="rewrite-title">{copy.rewriteTitle}</h2>
            <p>{copy.rewriteDescription}</p>
          </div>
          <RewriteVisual copy={copy} locale={locale} />
        </section>

        <section className="skill-block" aria-labelledby="suggest-title">
          <div className="skill-block-title">
            <span>{copy.suggestEyebrow}</span>
            <h2 id="suggest-title">{copy.suggestTitle}</h2>
            <p>{copy.suggestDescription}</p>
          </div>
          <SuggestVisual copy={copy} locale={locale} />
        </section>
      </div>
    </div>
  );
}
