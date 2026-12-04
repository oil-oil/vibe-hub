import type { AppLocale } from "../../../app-types";

export type LintSeverity = "ban" | "warn" | "frequency";

export type LintLang = "zh" | "en";

export type LintCategoryId =
  | "empty-transitions"
  | "grandiose-pr"
  | "hype-buzzwords"
  | "self-praise-tics"
  | "metaphor-slang"
  | "translationese-absolute"
  | "chat-residue"
  | "en-hype-cliches"
  | "en-format-structure";

export interface LocalizedText {
  readonly zh: string;
  readonly en: string;
}

export interface LintRule {
  readonly id: string;
  readonly severity: LintSeverity;
  readonly lang: LintLang;
  readonly category: LintCategoryId;
  readonly pattern: string;
  readonly flags?: string;
  /** Minimum occurrences across the whole text required before flagging (defaults to 1). */
  readonly minOccurrences?: number;
  /** When true, runs before inline backtick code spans are masked (still skips fenced blocks & URLs). */
  readonly inspectInlineCode?: boolean;
  readonly label: LocalizedText;
  readonly reason: LocalizedText;
  readonly suggestion: LocalizedText;
}

export interface LintMatch {
  readonly ruleId: string;
  readonly severity: LintSeverity;
  readonly lang: LintLang;
  readonly category: LintCategoryId;
  readonly matchedText: string;
  readonly start: number;
  readonly end: number;
  readonly line: number;
  readonly label: LocalizedText;
  readonly reason: LocalizedText;
  readonly suggestion: LocalizedText;
  /** Present when a frequency rule triggers with multiple occurrences across the document. */
  readonly totalRuleHits?: number;
}

export interface LintRuleSummary {
  readonly ruleId: string;
  readonly severity: LintSeverity;
  readonly lang: LintLang;
  readonly category: LintCategoryId;
  readonly label: LocalizedText;
  readonly reason: LocalizedText;
  readonly suggestion: LocalizedText;
  readonly count: number;
  readonly lines: readonly number[];
  readonly snippets: readonly string[];
}

export interface LintCounts {
  readonly total: number;
  readonly ban: number;
  readonly warn: number;
  readonly frequency: number;
}

export interface LintResult {
  readonly matches: readonly LintMatch[];
  readonly summaries: readonly LintRuleSummary[];
  readonly counts: LintCounts;
  readonly skippedBlockCount: number;
}

export interface LintSegment {
  readonly text: string;
  readonly match: LintMatch | null;
}

export interface LexiconPair {
  readonly bad: string;
  readonly good: string;
}

export interface LexiconCategory {
  readonly id: LintCategoryId;
  readonly lang: LintLang;
  readonly severities: readonly LintSeverity[];
  readonly title: LocalizedText;
  readonly subtitle: LocalizedText;
  readonly triggers: readonly string[];
  readonly why: LocalizedText;
  readonly rewriteTip: LocalizedText;
  readonly examples: Readonly<Record<AppLocale, LexiconPair>>;
}

export interface LintSample {
  readonly id: string;
  readonly lang: LintLang;
  readonly label: LocalizedText;
  readonly text: string;
}
