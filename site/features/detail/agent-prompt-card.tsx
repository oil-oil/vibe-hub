"use client";

import { useEffect, useRef, useState } from "react";
import type { AppEntry, AppLocale, TranslateItem } from "../../app-types";
import { skillPath } from "../../routes";
import { richText } from "./detail-render-helpers.ts";
import { CheckIcon, CloseIcon, CopyIcon } from "./detail-ui.tsx";

export interface ResolvedAgentPrompt {
  readonly title: string;
  readonly text: string;
  readonly kind: "dialogue" | "code";
}

export function resolveEntryAgentPrompt(
  entry: AppEntry,
  isEn: boolean,
): ResolvedAgentPrompt | null {
  const defaultTitle = isEn ? "Tell your AI Agent" : "你可以这样告诉 AI Agent";

  if (entry.lessonAgentPrompt) {
    const text = isEn
      ? entry.lessonAgentPrompt.en?.text || entry.lessonAgentPrompt.text
      : entry.lessonAgentPrompt.text;
    const title = isEn
      ? entry.lessonAgentPrompt.en?.title || defaultTitle
      : entry.lessonAgentPrompt.title || defaultTitle;
    if (text?.trim()) {
      return { title, text: text.trim(), kind: "dialogue" };
    }
  }

  if (entry.flowLesson?.agentPrompt) {
    const text = isEn
      ? entry.flowLesson.en?.agentPrompt ||
        entry.en?.flowLesson?.agentPrompt ||
        entry.flowLesson.agentPrompt
      : entry.flowLesson.agentPrompt;
    if (text?.trim()) {
      return { title: defaultTitle, text: text.trim(), kind: "dialogue" };
    }
  }

  const legacyText = isEn ? entry.prompt_en || entry.en?.prompt || entry.prompt : entry.prompt;
  if (legacyText?.trim()) {
    const title = isEn ? entry.promptTitle_en || defaultTitle : entry.promptTitle || defaultTitle;
    return {
      title,
      text: legacyText.trim(),
      kind: entry.promptKind === "code" ? "code" : "dialogue",
    };
  }

  return null;
}

interface AgentPromptCardProps {
  readonly current: AppEntry;
  readonly embedded?: boolean;
  readonly isEn: boolean;
  readonly locale: AppLocale;
  readonly onCopyPrompt?: () => void;
  readonly translateItem: TranslateItem;
}

export function AgentPromptCard({
  current,
  embedded = false,
  isEn,
  locale,
  onCopyPrompt,
  translateItem,
}: AgentPromptCardProps) {
  const [copied, setCopied] = useState(false);
  const [promptLang, setPromptLang] = useState<"zh" | "en">("zh");
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setCopied(false);
    setPromptLang("zh");
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, [current.id, isEn]);

  const zhResolved = resolveEntryAgentPrompt(current, false);
  const enResolved = resolveEntryAgentPrompt(current, true);
  const hasBilingual =
    !isEn && Boolean(zhResolved && enResolved && enResolved.text !== zhResolved.text);
  const showEnglish = isEn || (hasBilingual && promptLang === "en");
  const resolved = showEnglish ? enResolved || zhResolved : zhResolved;
  if (!resolved) return null;
  const headingTitle = isEn
    ? enResolved?.title || resolved.title
    : zhResolved?.title || resolved.title;

  const avoidItems =
    !current.omitUsage && current.dont?.length
      ? current.dont
          .slice(0, 2)
          .map((_, index) => translateItem(current, "dont", index).t)
          .filter(Boolean)
      : [];
  const hasContrast = avoidItems.length > 0;
  const vagueQuote = isEn ? current.en?.quote || current.quote : current.quote;

  const handleCopy = () => {
    const triggerFeedback = () => {
      setCopied(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
      onCopyPrompt?.();
    };

    const writePromise = navigator.clipboard?.writeText(resolved.text);
    if (writePromise?.then) {
      writePromise.then(triggerFeedback, triggerFeedback);
    } else {
      triggerFeedback();
    }
  };

  const titleId = `agent-prompt-card-title-${current.id}`;

  return (
    <section
      className={`agent-prompt-card${hasContrast ? " has-contrast" : ""}`}
      aria-labelledby={titleId}
    >
      <div className="agent-prompt-card-head">
        <div className="agent-prompt-card-titles">
          <h2 className="agent-prompt-card-title" id={titleId}>
            {headingTitle}
          </h2>
          <span className="agent-prompt-card-sub">
            {isEn
              ? "Ready to paste into Cursor, Claude Code, or Codex"
              : "可直接复制给 Cursor / Claude Code / Codex"}
          </span>
        </div>

        <div className="agent-prompt-card-actions">
          {hasBilingual && (
            <div className="prompt-lang-toggle" role="group" aria-label="提示词语言切换">
              <button
                type="button"
                className={promptLang === "zh" ? "is-active" : undefined}
                aria-pressed={promptLang === "zh"}
                onClick={() => setPromptLang("zh")}
              >
                中文
              </button>
              <button
                type="button"
                className={promptLang === "en" ? "is-active" : undefined}
                aria-pressed={promptLang === "en"}
                onClick={() => setPromptLang("en")}
              >
                EN
              </button>
            </div>
          )}
          <button
            type="button"
            className={`agent-prompt-copy-btn${copied ? " is-copied" : ""}`}
            onClick={handleCopy}
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
            <span>
              {copied
                ? isEn
                  ? "Copied Prompt"
                  : "已复制 Prompt"
                : isEn
                  ? "Copy Prompt"
                  : "一键复制 Prompt"}
            </span>
          </button>
        </div>
      </div>

      <div className={`agent-prompt-card-grid${hasContrast ? " is-split" : " is-single"}`}>
        {hasContrast && (
          <div className="agent-prompt-pane is-avoid">
            <div className="agent-prompt-pane-head">
              <span className="agent-prompt-badge is-avoid">
                <CloseIcon />
                <span>{isEn ? "Vague phrasing & misuse" : "模糊口语误区"}</span>
              </span>
            </div>
            {vagueQuote && <p className="agent-prompt-vague-quote">“{vagueQuote}”</p>}
            <ul className="agent-prompt-avoid-list">
              {avoidItems.map((item, index) => (
                <li
                  key={`${current.id}-avoid-${index}`}
                  dangerouslySetInnerHTML={{ __html: richText(item, locale) }}
                />
              ))}
            </ul>
          </div>
        )}

        <div className="agent-prompt-pane is-good">
          <div className="agent-prompt-pane-head">
            <span className="agent-prompt-badge is-good">
              <CheckIcon />
              <span>
                {hasContrast
                  ? isEn
                    ? "Structured constraint prompt"
                    : "精准结构化约束 Prompt"
                  : isEn
                    ? "Structured AI Agent prompt"
                    : "精准结构化 Prompt"}
              </span>
            </span>
          </div>
          {resolved.kind === "code" ? (
            <code className="agent-prompt-code" lang={showEnglish ? "en" : undefined}>
              {resolved.text}
            </code>
          ) : (
            <blockquote className="agent-prompt-quote" lang={showEnglish ? "en" : undefined}>
              <p>{resolved.text}</p>
            </blockquote>
          )}
        </div>
      </div>

      <div className="agent-prompt-skill-bar">
        <span>
          {isEn
            ? "Want your Agent to translate plain-language UI ideas automatically?"
            : "想让 Agent 自动把口语描述改写成精准术语？"}
        </span>
        <a
          className="agent-prompt-skill-link"
          href={skillPath(locale)}
          target={embedded ? "_blank" : undefined}
          rel={embedded ? "noreferrer" : undefined}
        >
          {isEn ? "Install free VibeHub Skill →" : "免费安装 VibeHub Skill →"}
        </a>
      </div>
    </section>
  );
}
