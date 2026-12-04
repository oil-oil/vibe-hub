/** 生成产品更新：文案只来自人工编辑记录，Git 仅用于确认新词的收录日期。 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { fileURLToPath } from "node:url";
import { catalogEntries } from "../site/catalog/index.ts";
import { changelogReleases } from "../site/catalog/changelog-releases.ts";
import type { ChangelogDay, ChangelogPayload, ChangelogTerm } from "../site/catalog/changelog.ts";
export type {
  ChangelogTerm,
  ChangelogIconType,
  ChangelogItem,
  ChangelogMilestone,
  ChangelogDay,
  ChangelogPayload,
} from "../site/catalog/changelog.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputPath = path.join(root, "site/catalog/generated/changelog.json");

/** 无 Git 或浅克隆时只恢复已记录的日期，绝不回用旧标题、更新文案或词条副本。 */
export function termDatesFromPrebuilt(payload: unknown): Map<string, string> {
  const dates = new Map<string, string>();
  if (!payload || typeof payload !== "object" || !("days" in payload)) return dates;
  if (!Array.isArray(payload.days)) return dates;
  for (const day of payload.days) {
    if (!day || typeof day.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day.date)) continue;
    if (!Array.isArray(day.terms)) continue;
    for (const term of day.terms) {
      if (typeof term?.id !== "string") continue;
      const previous = dates.get(term.id);
      if (!previous || day.date < previous) dates.set(term.id, day.date);
    }
  }
  return dates;
}

export function buildChangelog(
  termDates: ReadonlyMap<string, string>,
  generatedAt = new Date().toISOString(),
  previousPayload?: unknown,
): ChangelogPayload {
  const termsByDate = new Map<string, ChangelogTerm[]>();
  for (const entry of catalogEntries) {
    const date = termDates.get(entry.id);
    if (!date) continue;
    const terms = termsByDate.get(date) || [];
    terms.push({
      id: entry.id,
      cn: entry.cn,
      name: entry.name,
      cat: entry.cat,
      tagline: entry.tagline,
      enTagline: entry.en?.tagline,
    });
    termsByDate.set(date, terms);
  }

  const dates = new Set([...Object.keys(changelogReleases), ...termsByDate.keys()]);
  const days: ChangelogDay[] = [...dates]
    .sort()
    .reverse()
    .map((date) => {
      const release = changelogReleases[date];
      const terms = termsByDate.get(date) || [];
      if (!release) return { date, items: [], terms };
      const { items, ...milestone } = release;
      return {
        date,
        milestone,
        items,
        terms,
      };
    });
  const payload: ChangelogPayload = {
    generatedAt,
    totalDays: days.length,
    totalTermsTracked: days.reduce((total, day) => total + day.terms.length, 0),
    totalUpdatesTracked: days.reduce((total, day) => total + day.items.length, 0),
    days,
  };
  // 内容未变时保留原生成时间，让重复构建产生相同文件；旧文案仍不参与内容生成。
  if (
    previousPayload &&
    typeof previousPayload === "object" &&
    "generatedAt" in previousPayload &&
    typeof previousPayload.generatedAt === "string"
  ) {
    const unchanged = { ...payload, generatedAt: previousPayload.generatedAt };
    if (isDeepStrictEqual(previousPayload, unchanged)) return unchanged;
  }
  return payload;
}

export function generateChangelog(): ChangelogPayload {
  let termDates = new Map<string, string>();
  let previousPayload: unknown;
  if (fs.existsSync(outputPath)) {
    try {
      previousPayload = JSON.parse(fs.readFileSync(outputPath, "utf8"));
      termDates = termDatesFromPrebuilt(previousPayload);
    } catch {
      console.warn("[generate-changelog] 无法读取已有收录日期，将尝试从 Git 恢复。");
    }
  }

  try {
    // 不读取提交标题；维护性提交没有进入公开更新文案的路径。
    const log = execFileSync(
      "git",
      [
        "log",
        "--reverse",
        "--date=short",
        "--pretty=format:DATE|%ad",
        "--diff-filter=A",
        "--name-only",
        "--",
        "src/content/terms/*/index.ts",
      ],
      {
        cwd: root,
        encoding: "utf8",
        maxBuffer: 10 * 1024 * 1024,
        stdio: ["ignore", "pipe", "ignore"],
      },
    );
    let date = "";
    for (const line of log.split("\n")) {
      if (line.startsWith("DATE|")) {
        date = line.slice(5);
      } else {
        const id = line.trim().match(/^src\/content\/terms\/([^/]+)\/index\.ts$/)?.[1];
        if (!id || !date) continue;
        const previous = termDates.get(id);
        if (!previous || date < previous) termDates.set(id, date);
      }
    }
  } catch {
    console.log(
      "[generate-changelog] Git 不可用，沿用已生成的收录日期，重新生成审核后的产品文案。",
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  for (const entry of catalogEntries) {
    if (!termDates.has(entry.id)) {
      termDates.set(entry.id, today);
    }
  }

  const payload = buildChangelog(termDates, new Date().toISOString(), previousPayload);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(payload, null, 2), "utf8");
  console.log(
    `[generate-changelog] ${payload.totalDays} 个更新日期，${payload.totalTermsTracked} 个词条，${payload.totalUpdatesTracked} 项产品更新。`,
  );
  return payload;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  generateChangelog();
}
