"use client";

import { useMemo, useState } from "react";
import type { AppLocale } from "../../../app-types";
import { CheckIcon } from "../../detail/detail-ui";
import { LINT_SAMPLES } from "./lexicon-data";
import { buildHighlightSegments, lintCopy } from "./lint-engine";
import type { LintSeverity } from "./lint-types";

const SEVERITY_LABEL: Readonly<Record<AppLocale, Readonly<Record<LintSeverity, string>>>> = {
  zh: {
    ban: "硬拦截",
    warn: "语境复核",
    frequency: "频次规则",
  },
  en: {
    ban: "Hard ban",
    warn: "Context review",
    frequency: "Frequency",
  },
};

const CHECKER_COPY = {
  zh: {
    title: "实时 AI 味儿词汇自检器",
    subtitle:
      "粘贴任意中文或英文草稿，即时标出硬拦截词、语境复核词、高频「不是……而是……」与叠用限定词。",
    samplesLabel: "填入示例：",
    clear: "清空",
    inputLabel: "待检测文案",
    inputPlaceholder:
      "粘贴一段文章、产品文案、更新说明或 AI 草稿（支持 Markdown，自动跳过代码块与 URL）……",
    previewLabel: "实时高亮预览",
    previewEmpty: "在左侧输入或点击上方示例按钮，这里会高亮标出命中的词句。",
    findingsTitle: "命中条目与改写建议",
    cleanTitle: "未检测到常见 AI 味儿词汇或模板频次问题",
    cleanBody: "仍建议通读一遍，确认所有判断都有真实事实、来源或实测边界支撑。",
    skipNote: "自动跳过 Markdown 围栏代码块与 URL",
    skippedBlocks: (n: number) => `已跳过 ${n} 段代码块`,
    chars: (n: number) => `${n} 字`,
    lines: (n: number) => `${n} 行`,
    linePrefix: "第",
    lineSuffix: "行",
    hitsUnit: (n: number) => `${n} 处`,
    totalSummary: (total: number) => (total === 0 ? "0 处命中" : `共 ${total} 处命中`),
  },
  en: {
    title: "Live AI-Slop Copy Lint Checker",
    subtitle:
      "Paste Chinese or English prose to highlight hard bans, context warnings, repeated contrast templates, stacked hedges, and backtick plurals.",
    samplesLabel: "Load sample:",
    clear: "Clear",
    inputLabel: "Draft text",
    inputPlaceholder:
      "Paste an article, changelog, product blurb, or AI draft (Markdown supported; fenced code blocks and URLs are skipped automatically)...",
    previewLabel: "Highlighted preview",
    previewEmpty:
      "Paste prose on the left or pick a sample above to see inline severity highlights here.",
    findingsTitle: "Matched rules & plain rewrites",
    cleanTitle: "No hard bans, common AI-slop cues, or template frequency issues detected",
    cleanBody:
      "Still do a quick read-through to confirm every claim is backed by concrete facts or scope.",
    skipNote: "Skips Markdown fenced code blocks and URLs automatically",
    skippedBlocks: (n: number) => `Skipped ${n} code block${n > 1 ? "s" : ""}`,
    chars: (n: number) => `${n} chars`,
    lines: (n: number) => `${n} lines`,
    linePrefix: "L",
    lineSuffix: "",
    hitsUnit: (n: number) => `${n}×`,
    totalSummary: (total: number) => (total === 0 ? "0 findings" : `${total} findings`),
  },
} as const;

export function WordLintChecker({ locale }: { readonly locale: AppLocale }) {
  const copy = CHECKER_COPY[locale];
  const severityLabels = SEVERITY_LABEL[locale];
  const orderedSamples = useMemo(() => {
    if (locale === "en") {
      return [...LINT_SAMPLES].sort((a, b) => (a.lang === "en" ? -1 : b.lang === "en" ? 1 : 0));
    }
    return LINT_SAMPLES;
  }, [locale]);

  const defaultSample = orderedSamples[0];
  const [text, setText] = useState<string>(defaultSample?.text ?? "");
  const [activeSampleId, setActiveSampleId] = useState<string | null>(defaultSample?.id ?? null);

  const result = useMemo(() => lintCopy(text), [text]);
  const segments = useMemo(
    () => buildHighlightSegments(text, result.matches),
    [text, result.matches],
  );

  const lineCount = text ? text.split("\n").length : 0;

  function applySample(sampleId: string, sampleText: string) {
    setText(sampleText);
    setActiveSampleId(sampleId);
  }

  function handleChange(nextText: string) {
    setText(nextText);
    setActiveSampleId(null);
  }

  function formatLines(lines: readonly number[]): string {
    if (locale === "en") {
      return lines.map((line) => `${copy.linePrefix}${line}`).join(", ");
    }
    return `${copy.linePrefix} ${lines.join("、")} ${copy.lineSuffix}`;
  }

  return (
    <div className="aif-lint-checker">
      <div className="aif-lint-checker-head">
        <div>
          <h3>{copy.title}</h3>
          <p>{copy.subtitle}</p>
        </div>
        <div className="aif-lint-counters" aria-live="polite">
          <span className={`aif-lint-pill is-total${result.counts.total === 0 ? " is-clean" : ""}`}>
            {copy.totalSummary(result.counts.total)}
          </span>
          {result.counts.ban > 0 && (
            <span className="aif-lint-pill is-ban">
              {severityLabels.ban} {result.counts.ban}
            </span>
          )}
          {result.counts.warn > 0 && (
            <span className="aif-lint-pill is-warn">
              {severityLabels.warn} {result.counts.warn}
            </span>
          )}
          {result.counts.frequency > 0 && (
            <span className="aif-lint-pill is-frequency">
              {severityLabels.frequency} {result.counts.frequency}
            </span>
          )}
        </div>
      </div>

      <div className="aif-lint-toolbar">
        <div className="aif-lint-samples" role="group" aria-label={copy.samplesLabel}>
          <span className="aif-lint-samples-label">{copy.samplesLabel}</span>
          {orderedSamples.map((sample) => (
            <button
              key={sample.id}
              type="button"
              className={`aif-lint-chip${activeSampleId === sample.id ? " is-active" : ""}`}
              aria-pressed={activeSampleId === sample.id}
              onClick={() => applySample(sample.id, sample.text)}
            >
              {sample.label[locale]}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="aif-lint-clear-btn"
          onClick={() => handleChange("")}
          disabled={text.length === 0}
        >
          {copy.clear}
        </button>
      </div>

      <div className="aif-lint-workbench">
        <div className="aif-lint-pane">
          <div className="aif-lint-pane-bar">
            <label htmlFor="aif-lint-textarea">{copy.inputLabel}</label>
            <span className="aif-lint-meta">
              {copy.chars(text.length)} · {copy.lines(lineCount)}
            </span>
          </div>
          <textarea
            id="aif-lint-textarea"
            className="aif-lint-textarea"
            value={text}
            onChange={(event) => handleChange(event.target.value)}
            placeholder={copy.inputPlaceholder}
            rows={10}
            spellCheck={false}
          />
          <div className="aif-lint-pane-foot">
            <span>{copy.skipNote}</span>
            {result.skippedBlockCount > 0 && (
              <span className="aif-lint-skip-badge">
                {copy.skippedBlocks(result.skippedBlockCount)}
              </span>
            )}
          </div>
        </div>

        <div className="aif-lint-pane">
          <div className="aif-lint-pane-bar">
            <span>{copy.previewLabel}</span>
            <span className="aif-lint-legend" aria-hidden="true">
              <i className="is-ban">{severityLabels.ban}</i>
              <i className="is-warn">{severityLabels.warn}</i>
              <i className="is-frequency">{severityLabels.frequency}</i>
            </span>
          </div>
          <div className="aif-lint-preview" role="region" aria-label={copy.previewLabel}>
            {text.trim().length === 0 ? (
              <p className="aif-lint-preview-empty">{copy.previewEmpty}</p>
            ) : (
              <div className="aif-lint-preview-text">
                {segments.map((segment, index) => {
                  if (!segment.match) {
                    return <span key={index}>{segment.text}</span>;
                  }
                  const { severity, label, suggestion } = segment.match;
                  return (
                    <mark
                      key={`${segment.match.ruleId}-${segment.match.start}`}
                      className={`aif-lint-mark is-${severity}`}
                      title={`[${severityLabels[severity]}] ${label[locale]} — ${suggestion[locale]}`}
                    >
                      {segment.text}
                    </mark>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {text.trim().length > 0 && (
        <div className="aif-lint-findings">
          <div className="aif-lint-findings-head">
            <h4>{copy.findingsTitle}</h4>
          </div>

          {result.summaries.length === 0 ? (
            <div className="aif-lint-clean">
              <span className="aif-lint-clean-icon" aria-hidden="true">
                <CheckIcon />
              </span>
              <div>
                <strong>{copy.cleanTitle}</strong>
                <p>{copy.cleanBody}</p>
              </div>
            </div>
          ) : (
            <ul className="aif-lint-finding-list">
              {result.summaries.map((item) => (
                <li key={item.ruleId} className="aif-lint-finding-item">
                  <div className="aif-lint-finding-top">
                    <span className={`aif-lint-badge is-${item.severity}`}>
                      {severityLabels[item.severity]}
                    </span>
                    <strong className="aif-lint-finding-label">{item.label[locale]}</strong>
                    <span className="aif-lint-finding-loc">
                      {copy.hitsUnit(item.count)} · {formatLines(item.lines)}
                    </span>
                  </div>
                  <div className="aif-lint-finding-snippets">
                    {item.snippets.map((snippet) => (
                      <code key={snippet} className={`is-${item.severity}`}>
                        {snippet}
                      </code>
                    ))}
                  </div>
                  <p className="aif-lint-finding-suggestion">{item.suggestion[locale]}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
