"use client";

import { useEffect, useMemo, useState } from "react";
import type { ResolvedCatalogEntry } from "../src/content/model/types.ts";
import { shufflePracticeOptions } from "./catalog/practice-shuffle.ts";

type LessonEntry = Pick<ResolvedCatalogEntry, "id" | "lessonPractice" | "lessonAgentPrompt" | "en">;

function LessonPractice({ entry, isEn }: { entry: LessonEntry; isEn: boolean }) {
  const sourcePractice = entry.lessonPractice;
  const practice =
    isEn && sourcePractice?.en
      ? {
          ...sourcePractice,
          ...sourcePractice.en,
          options: sourcePractice.en.options ?? sourcePractice.options,
        }
      : sourcePractice;
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);
  const options = useMemo(() => {
    const rawOptions = practice?.options || [];
    return shufflePracticeOptions(rawOptions, entry.id);
  }, [practice?.options, entry.id]);
  const selected = useMemo(
    () => options.find((option) => option.id === selectedId) || null,
    [options, selectedId],
  );

  useEffect(() => {
    setSelectedId(undefined);
  }, [entry.id, isEn]);

  if (!practice) return null;

  const inputName = `lesson-practice-${entry.id}`;
  return (
    <section className="lesson-practice" aria-labelledby="lesson-practice-title">
      <div className="lesson-practice-heading">
        <span className="lesson-practice-kicker">{isEn ? "Quick check" : "选择题"}</span>
        <span className="lesson-practice-hint">
          {isEn ? "Choose the best answer" : "选择一个你认为最合适的答案"}
        </span>
      </div>
      <h2 id="lesson-practice-title">{practice.title}</h2>
      <div className="lesson-practice-options">
        {options.map((option, index) => {
          const isSelected = selectedId === option.id;
          const answerState = isSelected ? (option.correct ? " is-correct" : " is-incorrect") : "";
          return (
            <label className={`lesson-practice-option${answerState}`} key={option.id}>
              <input
                type="radio"
                name={inputName}
                checked={isSelected}
                onChange={() => setSelectedId(option.id)}
                aria-describedby={isSelected ? "lesson-practice-feedback" : undefined}
              />
              <span className="lesson-practice-marker" aria-hidden="true">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="lesson-practice-label">{option.label}</span>
              {isSelected && (
                <span className="lesson-practice-state" aria-hidden="true">
                  {option.correct ? "✓" : "×"}
                </span>
              )}
            </label>
          );
        })}
      </div>
      {selected && (
        <div
          className={`lesson-practice-feedback${selected.correct ? " is-correct" : " is-incorrect"}`}
          id="lesson-practice-feedback"
          role="status"
          aria-live="polite"
        >
          <span className="lesson-practice-feedback-icon" aria-hidden="true">
            {selected.correct ? "✓" : "!"}
          </span>
          <div>
            <strong>
              {selected.correct
                ? isEn
                  ? "Correct"
                  : "回答正确"
                : isEn
                  ? "Try again"
                  : "这个答案不太对"}
            </strong>
            <p>{selected.feedback}</p>
          </div>
        </div>
      )}
    </section>
  );
}

function LessonAgentPrompt({ entry, isEn }: { entry: LessonEntry; isEn: boolean }) {
  const [promptLang, setPromptLang] = useState<"zh" | "en">("zh");
  const [copied, setCopied] = useState(false);
  const sourcePrompt = entry.lessonAgentPrompt;

  useEffect(() => {
    setPromptLang("zh");
    setCopied(false);
  }, [entry.id, isEn]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  if (!sourcePrompt) return null;
  const enPrompt = sourcePrompt.en ?? entry.en?.lessonAgentPrompt;
  const zhText = sourcePrompt.text;
  const enText = enPrompt?.text || "";
  const hasBilingual = !isEn && Boolean(enText && enText !== zhText);
  const showEnglish = isEn || (hasBilingual && promptLang === "en");
  const title = isEn && enPrompt?.title ? enPrompt.title : sourcePrompt.title;
  const text = showEnglish ? enText || zhText : zhText;
  const copyLabel = isEn
    ? copied
      ? "Copied prompt"
      : "Copy prompt"
    : copied
      ? "已复制这段要求"
      : "复制这段要求";

  return (
    <section className="lesson-agent-prompt" aria-labelledby="lesson-agent-title">
      <div className="lesson-agent-head">
        <h2 id="lesson-agent-title">{title}</h2>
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
      </div>
      <blockquote lang={showEnglish ? "en" : undefined}>
        <span className="lesson-agent-quote" aria-hidden="true">
          “
        </span>
        <p>{text}</p>
        <button
          type="button"
          className={`prompt-copy lesson-agent-copy${copied ? " is-copied" : ""}`}
          aria-label={copyLabel}
          title={copyLabel}
          onClick={() => {
            const result = navigator.clipboard?.writeText(text);
            if (result?.then)
              result.then(
                () => setCopied(true),
                () => setCopied(true),
              );
            else setCopied(true);
          }}
        >
          {copied ? (
            <svg className="ui-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m5 12.5 4.2 4.2L19 7" />
            </svg>
          ) : (
            <svg className="ui-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="8" y="8" width="11" height="11" rx="2" />
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
            </svg>
          )}
        </button>
      </blockquote>
    </section>
  );
}

export default function LessonExtras({
  entry,
  isEn,
  showPractice = true,
  showAgentPrompt = false,
}: {
  entry: LessonEntry;
  isEn: boolean;
  showPractice?: boolean;
  showAgentPrompt?: boolean;
}) {
  const hasPractice = Boolean(showPractice && entry.lessonPractice);
  const hasAgentPrompt = Boolean(showAgentPrompt && entry.lessonAgentPrompt);
  if (!hasPractice && !hasAgentPrompt) return null;

  return (
    <div className="lesson-extras">
      {hasPractice && <LessonPractice entry={entry} isEn={isEn} />}
      {hasAgentPrompt && <LessonAgentPrompt entry={entry} isEn={isEn} />}
    </div>
  );
}
