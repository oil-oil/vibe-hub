/** 产品更新数据入口；内容来自人工编辑记录，Git 只提供词条收录日期。 */
import changelogJson from "./generated/changelog.json" with { type: "json" };

export interface ChangelogTerm {
  readonly id: string;
  readonly cn: string;
  readonly name: string;
  readonly cat: string;
  readonly tagline: string;
  readonly enTagline?: string;
}

export type ChangelogIconType = "sparkles" | "book-2" | "bolt" | "check" | "bulb";

export interface ChangelogItem {
  readonly icon: ChangelogIconType;
  readonly text: string;
  readonly textEn: string;
}

export interface ChangelogMilestone {
  readonly version?: string;
  readonly title: string;
  readonly titleEn: string;
  readonly summary?: string;
  readonly summaryEn?: string;
}

export interface ChangelogDay {
  readonly date: string;
  readonly milestone?: ChangelogMilestone;
  readonly items: readonly ChangelogItem[];
  readonly terms: readonly ChangelogTerm[];
}

export interface ChangelogPayload {
  readonly generatedAt: string;
  readonly totalDays: number;
  readonly totalTermsTracked: number;
  readonly totalUpdatesTracked: number;
  readonly days: readonly ChangelogDay[];
}

export const changelogData: ChangelogPayload = changelogJson as unknown as ChangelogPayload;

export function getChangelog(): ChangelogPayload {
  return changelogData;
}
