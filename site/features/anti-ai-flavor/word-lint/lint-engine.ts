import { LINT_RULES } from "./lint-rules.ts";
import type {
  LintCounts,
  LintMatch,
  LintResult,
  LintRule,
  LintRuleSummary,
  LintSegment,
  LintSeverity,
} from "./lint-types.ts";

interface TextRange {
  readonly start: number;
  readonly end: number;
}

const SEVERITY_PRIORITY: Readonly<Record<LintSeverity, number>> = {
  ban: 3,
  frequency: 2,
  warn: 1,
};

const COMPILED_RULES: readonly { readonly rule: LintRule; readonly regex: RegExp }[] =
  LINT_RULES.map((rule) => {
    const rawFlags = rule.flags ?? "gu";
    const flags = rawFlags.includes("g") ? rawFlags : `${rawFlags}g`;
    return {
      rule,
      regex: new RegExp(rule.pattern, flags),
    };
  });

function computeLineStarts(text: string): number[] {
  const starts = [0];
  for (let i = 0; i < text.length; i += 1) {
    if (text.charCodeAt(i) === 10) {
      starts.push(i + 1);
    }
  }
  return starts;
}

function lineForOffset(lineStarts: readonly number[], offset: number): number {
  let lo = 0;
  let hi = lineStarts.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if ((lineStarts[mid] ?? 0) <= offset) {
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return Math.max(1, lo);
}

function maskRangeInPlace(chars: string[], start: number, end: number): void {
  const clampedEnd = Math.min(chars.length, end);
  for (let i = Math.max(0, start); i < clampedEnd; i += 1) {
    if (chars[i] !== "\n" && chars[i] !== "\r") {
      chars[i] = " ";
    }
  }
}

interface MaskResult {
  /** Fenced code blocks, script/style tags, and URLs replaced with spaces (preserving newlines). */
  readonly baseMasked: string;
  /** baseMasked plus inline backtick code spans replaced with spaces. */
  readonly proseMasked: string;
  readonly skippedBlockCount: number;
}

export function maskSkippedText(text: string): MaskResult {
  const baseChars = Array.from(text);
  const fencedRanges: TextRange[] = [];

  let offset = 0;
  let openFenceChar = "";
  let openFenceLen = 0;
  let fenceStart = -1;
  let skippedBlockCount = 0;

  while (offset <= text.length) {
    const nlIndex = text.indexOf("\n", offset);
    const lineEnd = nlIndex === -1 ? text.length : nlIndex + 1;
    const rawLine = text.slice(offset, nlIndex === -1 ? text.length : nlIndex);
    const trimmed = rawLine.trim();

    if (!openFenceChar) {
      const openMatch = /^(`{3,}|~{3,})/.exec(trimmed);
      if (openMatch?.[1]) {
        openFenceChar = openMatch[1][0] ?? "`";
        openFenceLen = openMatch[1].length;
        fenceStart = offset;
      }
    } else {
      const closeRe = new RegExp(`^${openFenceChar}{${openFenceLen},}\\s*$`);
      if (closeRe.test(trimmed)) {
        fencedRanges.push({ start: fenceStart, end: lineEnd });
        skippedBlockCount += 1;
        openFenceChar = "";
        openFenceLen = 0;
        fenceStart = -1;
      }
    }

    if (nlIndex === -1) break;
    offset = lineEnd;
  }

  if (openFenceChar && fenceStart >= 0) {
    fencedRanges.push({ start: fenceStart, end: text.length });
    skippedBlockCount += 1;
  }

  for (const range of fencedRanges) {
    maskRangeInPlace(baseChars, range.start, range.end);
  }

  const afterFence = baseChars.join("");
  const scriptStyleRe = /<(script|style)\b[^>]*>[\s\S]*?<\/\1>/giu;
  let tagMatch: RegExpExecArray | null;
  while ((tagMatch = scriptStyleRe.exec(afterFence)) !== null) {
    maskRangeInPlace(baseChars, tagMatch.index, tagMatch.index + tagMatch[0].length);
  }

  const afterTags = baseChars.join("");
  const urlRe = /https?:\/\/[^\s)>\]"'`]+/giu;
  let urlMatch: RegExpExecArray | null;
  while ((urlMatch = urlRe.exec(afterTags)) !== null) {
    maskRangeInPlace(baseChars, urlMatch.index, urlMatch.index + urlMatch[0].length);
  }

  const baseMasked = baseChars.join("");
  const proseChars = Array.from(baseMasked);
  const inlineCodeRe = /`[^`\n]+`/gu;
  let codeMatch: RegExpExecArray | null;
  while ((codeMatch = inlineCodeRe.exec(baseMasked)) !== null) {
    maskRangeInPlace(proseChars, codeMatch.index, codeMatch.index + codeMatch[0].length);
  }

  return {
    baseMasked,
    proseMasked: proseChars.join(""),
    skippedBlockCount,
  };
}

export function lintCopy(text: string): LintResult {
  if (!text.trim()) {
    return {
      matches: [],
      summaries: [],
      counts: { total: 0, ban: 0, warn: 0, frequency: 0 },
      skippedBlockCount: 0,
    };
  }

  const { baseMasked, proseMasked, skippedBlockCount } = maskSkippedText(text);
  const lineStarts = computeLineStarts(text);
  const matches: LintMatch[] = [];

  for (const { rule, regex } of COMPILED_RULES) {
    const target = rule.inspectInlineCode ? baseMasked : proseMasked;
    regex.lastIndex = 0;
    const ruleHits: { start: number; end: number; matchedText: string; line: number }[] = [];

    let m: RegExpExecArray | null;
    while ((m = regex.exec(target)) !== null) {
      if (m[0].length === 0) {
        regex.lastIndex += 1;
        continue;
      }
      const start = m.index;
      const end = start + m[0].length;
      ruleHits.push({
        start,
        end,
        matchedText: text.slice(start, end),
        line: lineForOffset(lineStarts, start),
      });
    }

    const minReq = rule.minOccurrences ?? 1;
    if (ruleHits.length < minReq) continue;

    for (const hit of ruleHits) {
      matches.push({
        ruleId: rule.id,
        severity: rule.severity,
        lang: rule.lang,
        category: rule.category,
        matchedText: hit.matchedText,
        start: hit.start,
        end: hit.end,
        line: hit.line,
        label: rule.label,
        reason: rule.reason,
        suggestion: rule.suggestion,
        ...(minReq > 1 ? { totalRuleHits: ruleHits.length } : {}),
      });
    }
  }

  matches.sort((a, b) => {
    if (a.start !== b.start) return a.start - b.start;
    if (SEVERITY_PRIORITY[a.severity] !== SEVERITY_PRIORITY[b.severity]) {
      return SEVERITY_PRIORITY[b.severity] - SEVERITY_PRIORITY[a.severity];
    }
    return b.end - a.end;
  });

  const summaryMap = new Map<
    string,
    {
      rule: LintMatch;
      lines: Set<number>;
      snippets: Set<string>;
      count: number;
      firstStart: number;
    }
  >();

  for (const match of matches) {
    const existing = summaryMap.get(match.ruleId);
    if (existing) {
      existing.lines.add(match.line);
      if (existing.snippets.size < 4) existing.snippets.add(match.matchedText);
      existing.count += 1;
    } else {
      summaryMap.set(match.ruleId, {
        rule: match,
        lines: new Set([match.line]),
        snippets: new Set([match.matchedText]),
        count: 1,
        firstStart: match.start,
      });
    }
  }

  const summaries: LintRuleSummary[] = [...summaryMap.values()]
    .sort((a, b) => {
      const pDiff = SEVERITY_PRIORITY[b.rule.severity] - SEVERITY_PRIORITY[a.rule.severity];
      if (pDiff !== 0) return pDiff;
      return a.firstStart - b.firstStart;
    })
    .map(({ rule, lines, snippets, count }) => ({
      ruleId: rule.ruleId,
      severity: rule.severity,
      lang: rule.lang,
      category: rule.category,
      label: rule.label,
      reason: rule.reason,
      suggestion: rule.suggestion,
      count,
      lines: [...lines].sort((x, y) => x - y),
      snippets: [...snippets],
    }));

  const counts: LintCounts = {
    total: matches.length,
    ban: matches.filter((m) => m.severity === "ban").length,
    warn: matches.filter((m) => m.severity === "warn").length,
    frequency: matches.filter((m) => m.severity === "frequency").length,
  };

  return { matches, summaries, counts, skippedBlockCount };
}

/**
 * Resolves overlapping matches by severity priority (ban > frequency > warn)
 * and partitions the original text into exact, non-overlapping segments.
 */
export function buildHighlightSegments(
  text: string,
  matches: readonly LintMatch[],
): readonly LintSegment[] {
  if (!text) return [];
  if (!matches.length) return [{ text, match: null }];

  const ranked = [...matches].sort((a, b) => {
    const pDiff = SEVERITY_PRIORITY[b.severity] - SEVERITY_PRIORITY[a.severity];
    if (pDiff !== 0) return pDiff;
    const lenDiff = b.end - b.start - (a.end - a.start);
    if (lenDiff !== 0) return lenDiff;
    return a.start - b.start;
  });

  const accepted: LintMatch[] = [];
  for (const candidate of ranked) {
    const overlaps = accepted.some(
      (chosen) => candidate.start < chosen.end && candidate.end > chosen.start,
    );
    if (!overlaps) accepted.push(candidate);
  }

  accepted.sort((a, b) => a.start - b.start);

  const segments: LintSegment[] = [];
  let cursor = 0;
  for (const match of accepted) {
    if (match.start > cursor) {
      segments.push({ text: text.slice(cursor, match.start), match: null });
    }
    segments.push({ text: text.slice(match.start, match.end), match });
    cursor = match.end;
  }
  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), match: null });
  }

  return segments;
}
