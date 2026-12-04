import type { LocalizedEntry, PracticeOption } from "../../src/content/model/types.ts";
import type { PracticeQuestion, PracticeQuestionCopy } from "./practice-model.ts";

type PracticeSourceEntry = Pick<
  LocalizedEntry,
  "cn" | "demo" | "en" | "id" | "lessonPractice" | "name" | "tagline"
> & {
  readonly cat: string;
};

function normalizeOptions(
  termId: string,
  options: readonly PracticeOption[] | undefined,
): readonly PracticeOption[] {
  return (options || []).map((option, index) => ({
    ...option,
    id: option.id || `${termId}-${index + 1}`,
    correct: Boolean(option.correct),
  }));
}

function copyFor(entry: PracticeSourceEntry, locale: "zh" | "en"): PracticeQuestionCopy | null {
  const practice = entry.lessonPractice;
  if (!practice) return null;

  if (locale === "en") {
    const translated = practice.en;
    const options = normalizeOptions(entry.id, translated?.options);
    if (!translated?.title || !options.length) return null;
    return {
      title: translated.title,
      ...(translated.instruction ? { instruction: translated.instruction } : {}),
      options,
      termName: entry.name,
      termSecondaryName: "",
      tagline: entry.en.tagline,
      visualHtml: entry.en.demo || entry.demo,
    };
  }

  const options = normalizeOptions(entry.id, practice.options).map((option) => ({
    ...option,
    feedback: option.feedback.replace(/^对。/, ""),
  }));

  return {
    title: practice.title,
    ...(practice.instruction ? { instruction: practice.instruction } : {}),
    options,
    termName: entry.cn,
    termSecondaryName: entry.cn === entry.name ? "" : entry.name,
    tagline: entry.tagline,
    visualHtml: entry.demo,
  };
}

export function buildPracticeQuestions(
  entries: readonly PracticeSourceEntry[],
  categories: readonly string[],
): readonly PracticeQuestion[] {
  const includedCategories = new Set(categories);

  return entries.flatMap((entry) => {
    if (!entry.lessonPractice || !includedCategories.has(entry.cat)) return [];
    const zh = copyFor(entry, "zh");
    const en = copyFor(entry, "en");
    if (!zh || !en) return [];
    if (zh.options.filter((option) => option.correct).length !== 1) return [];
    if (en.options.filter((option) => option.correct).length !== 1) return [];
    return [
      {
        id: `frontend-${entry.id}`,
        termId: entry.id,
        category: entry.cat,
        zh,
        en,
      },
    ];
  });
}
