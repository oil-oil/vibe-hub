import { catalogEntries, CAT_ORDER, MACRO_GROUPS } from "../site/catalog/index.ts";
import { buildPracticeQuestions } from "../site/catalog/practice-builder.ts";

const includedCategories = new Set<string>(CAT_ORDER);
const authoredEntries = catalogEntries.filter(
  (entry) => entry.lessonPractice && includedCategories.has(entry.cat),
);
const questions = buildPracticeQuestions(catalogEntries, CAT_ORDER);

function fail(message: string): never {
  throw new Error(`[validate-practice] ${message}`);
}

function visibleLength(value: string): number {
  return Array.from(value.replace(/`([^`]+)`/g, "$1").replace(/\s+/g, "")).length;
}

if (questions.length !== authoredEntries.length) {
  const builtIds = new Set(questions.map((question) => question.termId));
  const omitted = authoredEntries
    .filter((entry) => !builtIds.has(entry.id))
    .map((entry) => entry.id);
  fail(`authored questions were omitted from the practice pool: ${omitted.join(", ")}`);
}

const questionIds = new Set<string>();
const termIds = new Set<string>();
let correctIsLongest = 0;

for (const question of questions) {
  if (questionIds.has(question.id)) fail(`${question.id}: duplicate question id`);
  if (termIds.has(question.termId)) fail(`${question.termId}: more than one pool question`);
  questionIds.add(question.id);
  termIds.add(question.termId);

  const matchingMacros = MACRO_GROUPS.filter((macro) =>
    (macro.cats as readonly string[]).includes(question.category),
  );
  if (matchingMacros.length !== 1) {
    fail(`${question.termId}: practice category must belong to exactly one macro group`);
  }

  for (const locale of ["zh", "en"] as const) {
    const copy = question[locale];
    if (copy.options.length !== 3) {
      fail(`${question.termId}.${locale}: practice must have exactly three options`);
    }

    const optionIds = new Set(copy.options.map((option) => option.id));
    if (optionIds.size !== copy.options.length) {
      fail(`${question.termId}.${locale}: option ids must be unique`);
    }

    const correctOptions = copy.options.filter((option) => option.correct);
    if (correctOptions.length !== 1) {
      fail(`${question.termId}.${locale}: practice must have exactly one correct option`);
    }

    const normalizedLabels = copy.options.map((option) =>
      option.label.toLocaleLowerCase().replace(/\s+/g, ""),
    );
    if (new Set(normalizedLabels).size !== normalizedLabels.length) {
      fail(`${question.termId}.${locale}: option labels must be distinct`);
    }

    for (const option of copy.options) {
      if (!option.label.trim() || !option.feedback.trim()) {
        fail(`${question.termId}.${locale}.${option.id}: label and feedback are required`);
      }
      const minimumFeedbackLength = locale === "zh" ? 12 : 24;
      if (visibleLength(option.feedback) < minimumFeedbackLength) {
        fail(`${question.termId}.${locale}.${option.id}: feedback is too short to explain why`);
      }
    }

    if (locale === "zh") {
      const correct = correctOptions[0]!;
      const wrong = copy.options.filter((option) => !option.correct);
      const correctLength = visibleLength(correct.label);
      const longestWrong = Math.max(...wrong.map((option) => visibleLength(option.label)));
      if (
        correctLength === Math.max(...copy.options.map((option) => visibleLength(option.label)))
      ) {
        correctIsLongest += 1;
      }
      if (correctLength - longestWrong >= 12 && correctLength > longestWrong * 1.8) {
        fail(
          `${question.termId}.zh: correct option is conspicuously longer (${correctLength} vs ${longestWrong})`,
        );
      }
    }
  }

  const zhById = new Map(question.zh.options.map((option) => [option.id, option]));
  for (const option of question.en.options) {
    const zhOption = zhById.get(option.id);
    if (!zhOption || zhOption.correct !== option.correct) {
      fail(`${question.termId}: Chinese and English option ids or correct answers do not align`);
    }
  }
}

const longestRatio = questions.length ? correctIsLongest / questions.length : 0;
if (longestRatio > 0.8) {
  fail(
    `correct option is the longest in ${(longestRatio * 100).toFixed(1)}% of questions; rebalance option wording`,
  );
}

console.log(
  `Practice questions valid: ${questions.length} questions, ${termIds.size} terms, ${(longestRatio * 100).toFixed(1)}% correct-longest.`,
);
