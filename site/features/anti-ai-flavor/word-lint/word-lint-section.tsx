"use client";

import { useMemo, useState } from "react";
import type { AppLocale } from "../../../app-types";
import { CheckIcon, CopyIcon } from "../../detail/detail-ui";
import { useCopyFeedback } from "../use-copy-feedback";
import { buildWordLintPrompt, LEXICON_CATEGORIES } from "./lexicon-data";
import type { LintSeverity } from "./lint-types";
import { WordLintChecker } from "./word-lint-checker";

type LexiconFilter = "all" | "ban" | "warn" | "frequency" | "en" | "zh";

const SECTION_COPY = {
  zh: {
    sectionTitle: "AI 味儿词汇 Lint",
    sectionSubtitle: "分层黑名单、语境复核规则、实时自检器与可直接带走的写作规范",
    sectionCount: (n: number) => `${n} 类词表`,
    tiers: [
      {
        severity: "ban" as const,
        title: "硬拦截（Hard Ban）",
        description:
          "命中即应改写的高频 AI 口头禅、空泛过渡、夸张速度词与英文反引号复数（如 `Skill`s）。",
      },
      {
        severity: "warn" as const,
        title: "语境复核（Context Warning）",
        description:
          "结合上下文判断是否删改：宏大时代背景、公关通稿拔高、商业黑话、直译腔、模糊归因与聊天残留。",
      },
      {
        severity: "frequency" as const,
        title: "全文频次规则（Frequency）",
        description:
          "同一篇文稿出现 2 处及以上「不是/并非……而是……」反差模板，或短句内叠用限定词（可能/或许/在一定程度上）时告警。",
      },
    ],
    lexiconTitle: "分层词表与平实改写对照",
    lexiconSubtitle: "按触发层级或语言筛选，每组附常见命中词、原因与前后改写对比。",
    filters: [
      { id: "all" as const, label: "全部" },
      { id: "ban" as const, label: "含硬拦截" },
      { id: "warn" as const, label: "含语境复核" },
      { id: "frequency" as const, label: "含频次规则" },
      { id: "en" as const, label: "英文与格式" },
    ],
    severityBadge: {
      ban: "硬拦截",
      warn: "语境复核",
      frequency: "频次规则",
    },
    langBadge: {
      zh: "中文",
      en: "EN",
    },
    badLabel: "AI 味原句",
    goodLabel: "自然改写",
    promptTitle: "一键复制防 AI 味儿写作规范",
    promptSubtitle: "可直接贴进 AGENTS.md、CLAUDE.md 或写作系统提示词，让 AI 写完先按规则自检。",
    promptLangZh: "中文规范",
    promptLangEn: "English Rules",
    copyPrompt: "复制 Markdown 规范",
    copied: "已复制",
    expandPrompt: "展开完整规范",
    collapsePrompt: "收起预览",
  },
  en: {
    sectionTitle: "AI-Slop Word Lint",
    sectionSubtitle:
      "Two-tier lexicon, document-wide frequency checks, live copy linter, and copyable rules for your agent",
    sectionCount: (n: number) => `${n} groups`,
    tiers: [
      {
        severity: "ban" as const,
        title: "Hard Ban",
        description:
          "Rewrite on sight: overused AI hype words (effortless, game-changer, delve into), awkward backtick plurals (`Skill`s), and Chinese filler tics.",
      },
      {
        severity: "warn" as const,
        title: "Context Review",
        description:
          "Check in context before cutting: grandiose era openers, press-release inflation, corporate buzzwords, unsourced claims, and chat residue.",
      },
      {
        severity: "frequency" as const,
        title: "Document Frequency",
        description:
          "Flags repeated 'not just X, but Y' / 'it's not X, it's Y' contrast templates (2+ hits per doc) and stacked hedging qualifiers.",
      },
    ],
    lexiconTitle: "Categorized Lexicon & Plain Rewrites",
    lexiconSubtitle:
      "English rules appear first, with Chinese bilingual reference groups available below or via filter.",
    filters: [
      { id: "all" as const, label: "All" },
      { id: "en" as const, label: "English & format" },
      { id: "ban" as const, label: "Hard ban" },
      { id: "warn" as const, label: "Context review" },
      { id: "frequency" as const, label: "Frequency" },
      { id: "zh" as const, label: "Chinese reference" },
    ],
    severityBadge: {
      ban: "Hard ban",
      warn: "Context",
      frequency: "Frequency",
    },
    langBadge: {
      zh: "ZH ref",
      en: "EN",
    },
    badLabel: "AI default",
    goodLabel: "Plain rewrite",
    promptTitle: "Copyable Anti-AI-Slop Lint Rules",
    promptSubtitle:
      "Paste straight into AGENTS.md, CLAUDE.md, or a writing system prompt so your agent checks drafts before delivery.",
    promptLangZh: "Chinese rules",
    promptLangEn: "English rules",
    copyPrompt: "Copy Markdown rules",
    copied: "Copied",
    expandPrompt: "Expand full rules",
    collapsePrompt: "Collapse preview",
  },
} as const;

export function WordLintSection({ locale }: { readonly locale: AppLocale }) {
  const copy = SECTION_COPY[locale];
  const [filter, setFilter] = useState<LexiconFilter>("all");
  const [promptLocale, setPromptLocale] = useState<AppLocale>(locale);
  const [promptExpanded, setPromptExpanded] = useState(false);
  const [copied, copyPromptText] = useCopyFeedback();

  const orderedCategories = useMemo(() => {
    if (locale === "en") {
      return [...LEXICON_CATEGORIES].sort((a, b) =>
        a.lang === b.lang ? 0 : a.lang === "en" ? -1 : 1,
      );
    }
    return LEXICON_CATEGORIES;
  }, [locale]);

  const visibleCategories = useMemo(() => {
    if (filter === "all") return orderedCategories;
    if (filter === "en" || filter === "zh") {
      return orderedCategories.filter((cat) => cat.lang === filter);
    }
    return orderedCategories.filter((cat) => cat.severities.includes(filter));
  }, [filter, orderedCategories]);

  const promptMarkdown = useMemo(() => buildWordLintPrompt(promptLocale), [promptLocale]);

  return (
    <section className="cat-section aif-word-lint-section" id="aif-word-lint">
      <div className="cat-title aif-cat-title">
        <div>
          {copy.sectionTitle}
          <small>{copy.sectionSubtitle}</small>
        </div>
        <span>{copy.sectionCount(LEXICON_CATEGORIES.length)}</span>
      </div>

      {/* 1. Two-tier mechanism + document frequency overview */}
      <div className="aif-lint-tiers">
        {copy.tiers.map((tier) => (
          <article key={tier.severity} className="aif-lint-tier-card">
            <span className={`aif-lint-badge is-${tier.severity}`}>
              {copy.severityBadge[tier.severity]}
            </span>
            <h3>{tier.title}</h3>
            <p>{tier.description}</p>
          </article>
        ))}
      </div>

      {/* 2. Interactive Copy Lint Checker */}
      <WordLintChecker locale={locale} />

      {/* 3. Categorized Lexicon with Bad vs Natural comparisons */}
      <div className="aif-lexicon-block">
        <div className="aif-lexicon-head">
          <div>
            <h3>{copy.lexiconTitle}</h3>
            <p>{copy.lexiconSubtitle}</p>
          </div>
          <div className="aif-lexicon-filters" role="group" aria-label={copy.lexiconTitle}>
            {copy.filters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`aif-lint-chip${filter === item.id ? " is-active" : ""}`}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="aif-lexicon-grid">
          {visibleCategories.map((cat) => {
            const example = cat.examples[locale];
            return (
              <article key={cat.id} className="aif-lexicon-card">
                <div className="aif-lexicon-card-head">
                  <div className="aif-lexicon-badges">
                    {cat.severities.map((sev: LintSeverity) => (
                      <span key={sev} className={`aif-lint-badge is-${sev}`}>
                        {copy.severityBadge[sev]}
                      </span>
                    ))}
                    <span className="aif-lint-lang-tag">{copy.langBadge[cat.lang]}</span>
                  </div>
                  <h4>{cat.title[locale]}</h4>
                  <p className="aif-lexicon-subtitle">{cat.subtitle[locale]}</p>
                </div>

                <div className="aif-lexicon-triggers">
                  {cat.triggers.map((trigger) => (
                    <code key={trigger}>{trigger}</code>
                  ))}
                </div>

                <p className="aif-lexicon-why">{cat.why[locale]}</p>

                <div className="aif-lexicon-compare">
                  <div className="aif-lexicon-row is-bad">
                    <span>{copy.badLabel}</span>
                    <p>{example.bad}</p>
                  </div>
                  <div className="aif-lexicon-row is-good">
                    <span>{copy.goodLabel}</span>
                    <p>{example.good}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* 4. Copyable Writing Lint Prompt */}
      <div className="aif-lint-prompt-card">
        <div className="aif-lint-prompt-head">
          <div>
            <h3>{copy.promptTitle}</h3>
            <p>{copy.promptSubtitle}</p>
          </div>
          <div className="aif-lint-prompt-actions">
            <div className="aif-lint-lang-switch" role="group" aria-label={copy.promptTitle}>
              <button
                type="button"
                className={promptLocale === "zh" ? "is-active" : ""}
                aria-pressed={promptLocale === "zh"}
                onClick={() => setPromptLocale("zh")}
              >
                {copy.promptLangZh}
              </button>
              <button
                type="button"
                className={promptLocale === "en" ? "is-active" : ""}
                aria-pressed={promptLocale === "en"}
                onClick={() => setPromptLocale("en")}
              >
                {copy.promptLangEn}
              </button>
            </div>
            <button
              type="button"
              className={`aif-lint-copy-btn${copied ? " is-copied" : ""}`}
              onClick={() => copyPromptText(promptMarkdown)}
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
              <span>{copied ? copy.copied : copy.copyPrompt}</span>
            </button>
          </div>
        </div>

        <pre className={`aif-lint-prompt-pre${promptExpanded ? " is-expanded" : ""}`}>
          <code>{promptMarkdown}</code>
        </pre>

        <button
          type="button"
          className="aif-lint-expand-btn"
          aria-expanded={promptExpanded}
          onClick={() => setPromptExpanded((prev) => !prev)}
        >
          {promptExpanded ? copy.collapsePrompt : copy.expandPrompt}
        </button>
      </div>
    </section>
  );
}
