"use client";

import { canStartSiteViewTransition, startSiteViewTransition } from "../../view-transition.ts";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { AppEntry, AppLocale } from "../../app-types.ts";
import { getClientEntry } from "../../catalog/client-catalog.ts";
import { MACRO_GROUPS } from "../../catalog/config.ts";
import { prefetchEntryNavigation } from "../detail/detail-resources.tsx";
import type { PracticeQuestion } from "../../catalog/practice-model.ts";
import { shufflePracticeOptions } from "../../catalog/practice-shuffle.ts";
import { entryPath } from "../../routes.ts";
import { PracticeScopePicker, type PracticeScope } from "./practice-scope-picker.tsx";
import PracticeTermDetail from "./practice-term-detail.tsx";

const RECENT_STORAGE_KEY = "vibehub.practice.recent.v1";
const RECENT_LIMIT = 12;
type AnswerRecord = {
  readonly firstCorrect: boolean;
  readonly selectedId: string;
  readonly solved: boolean;
};

const COPY = {
  zh: {
    count: (value: number) => `第 ${value} 题`,
    scopeLabel: "练习方向",
    allScopes: (value: number) => `全部方向（${value}）`,
    detailLabel: "对应术语详情",
    detailLocked: "答对后查看完整术语详情",
    openTermTab: (name: string) => `在新标签页打开${name}`,
    choose: "你会怎么处理？",
    correct: "答对了",
    incorrect: "还不对",
    next: "继续下一题",
  },
  en: {
    count: (value: number) => `Question ${value}`,
    scopeLabel: "Practice area",
    allScopes: (value: number) => `All areas (${value})`,
    detailLabel: "Related term guide",
    detailLocked: "Answer correctly to view the complete term guide",
    openTermTab: (name: string) => `Open ${name} in a new tab`,
    choose: "Choose the best answer",
    correct: "This judgment fits",
    incorrect: "This judgment misses something",
    next: "Next question",
  },
} as const;

function readRecentIds(): readonly string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(RECENT_STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function rememberRecentId(id: string): void {
  try {
    const next = [id, ...readRecentIds().filter((recentId) => recentId !== id)].slice(
      0,
      RECENT_LIMIT,
    );
    localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Practice remains fully usable when browser storage is unavailable.
  }
}

function randomItem<T>(items: readonly T[]): T | undefined {
  return items[Math.floor(Math.random() * items.length)];
}

function pickStartingQuestion(
  questions: readonly PracticeQuestion[],
): PracticeQuestion | undefined {
  const recent = new Set(readRecentIds());
  return (
    randomItem(questions.filter((question) => !recent.has(question.id))) || randomItem(questions)
  );
}

function pickNextQuestion(
  questions: readonly PracticeQuestion[],
  current: PracticeQuestion,
): PracticeQuestion {
  const recent = new Set(readRecentIds());
  const candidates = questions.filter(
    (question) =>
      question.id !== current.id &&
      question.category !== current.category &&
      !recent.has(question.id),
  );
  const fresh = questions.filter(
    (question) => question.id !== current.id && !recent.has(question.id),
  );
  const differentCategory = questions.filter(
    (question) => question.id !== current.id && question.category !== current.category,
  );
  return (
    randomItem(candidates) ||
    randomItem(fresh) ||
    randomItem(differentCategory) ||
    randomItem(questions.filter((question) => question.id !== current.id)) ||
    current
  );
}

export default function PracticePage({
  locale,
  onCopyPrompt,
  questions,
}: {
  readonly locale: AppLocale;
  readonly onCopyPrompt: () => void;
  readonly questions: readonly PracticeQuestion[];
}) {
  const copy = COPY[locale];
  const [activeScope, setActiveScope] = useState<PracticeScope>("all");
  const [currentId, setCurrentId] = useState(questions[0]?.id || "");
  const [questionNumber, setQuestionNumber] = useState(1);
  const [answer, setAnswer] = useState<AnswerRecord | null>(null);
  const [ready, setReady] = useState(false);
  const initialized = useRef(false);
  const scopeOptions = useMemo(
    () =>
      MACRO_GROUPS.map((macro) => ({
        ...macro,
        questions: questions.filter((question) =>
          (macro.cats as readonly string[]).includes(question.category),
        ),
      })).filter((macro) => macro.questions.length > 0),
    [questions],
  );
  const filteredQuestions = useMemo(
    () =>
      activeScope === "all"
        ? questions
        : scopeOptions.find((macro) => macro.id === activeScope)?.questions || [],
    [activeScope, questions, scopeOptions],
  );
  const scopeChoices = useMemo(
    () => [
      { id: "all" as const, label: copy.allScopes(questions.length) },
      ...scopeOptions.map((macro) => ({
        id: macro.id,
        label: `${locale === "en" ? macro.en : macro.zh} (${macro.questions.length})`,
      })),
    ],
    [copy, locale, questions.length, scopeOptions],
  );
  const current =
    filteredQuestions.find((question) => question.id === currentId) || filteredQuestions[0];
  const currentCopy = current?.[locale];
  const displayOptions = useMemo(
    () => shufflePracticeOptions(currentCopy?.options || [], `${currentId}:${questionNumber}`),
    [currentCopy?.options, currentId, questionNumber],
  );

  useLayoutEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    const first = pickStartingQuestion(questions);
    if (first) {
      rememberRecentId(first.id);
      setCurrentId(first.id);
    }
    setReady(true);
  }, [questions]);

  useEffect(() => {
    if (!ready || !current) return;
    const entry = getClientEntry(current.termId);
    if (entry) prefetchEntryNavigation(entry as AppEntry);
  }, [current, ready]);

  function choose(optionId: string, correct: boolean) {
    setAnswer((previous) => ({
      firstCorrect: previous?.firstCorrect ?? correct,
      selectedId: optionId,
      solved: previous?.solved || correct,
    }));
  }

  function nextQuestion() {
    if (!current) return;
    const next = pickNextQuestion(filteredQuestions, current);
    const commit = () => {
      rememberRecentId(next.id);
      setCurrentId(next.id);
      setQuestionNumber((value) => value + 1);
      setAnswer(null);
    };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const layout = document.querySelector<HTMLElement>(".practice-question-layout");
    if (!canStartSiteViewTransition() || !layout) {
      commit();
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }
    layout.style.viewTransitionName = "practice-question";
    document.documentElement.dataset.practiceFx = "next";
    const transition = startSiteViewTransition(() => flushSync(commit));
    transition.finished.finally(() => {
      layout.style.viewTransitionName = "";
      delete document.documentElement.dataset.practiceFx;
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function changeScope(nextScope: PracticeScope) {
    if (nextScope === activeScope) return;
    const nextQuestions =
      nextScope === "all"
        ? questions
        : scopeOptions.find((macro) => macro.id === nextScope)?.questions || [];
    const next = pickStartingQuestion(nextQuestions);
    if (!next) return;
    rememberRecentId(next.id);
    setActiveScope(nextScope);
    setCurrentId(next.id);
    setQuestionNumber(1);
    setAnswer(null);
  }

  if (!current || !currentCopy) return null;

  return (
    <div
      className={`practice-page practice-question practice-term-${current.termId}${ready ? " is-ready" : ""}`}
    >
      <div className="practice-question-layout">
        <section className="practice-answer-panel" aria-labelledby="practice-question-title">
          <h1 id="practice-question-title">{currentCopy.title}</h1>
          {currentCopy.instruction && <p>{currentCopy.instruction}</p>}
          <fieldset className="practice-options">
            <legend className="sr-only">{copy.choose}</legend>
            {displayOptions.map((option, index) => {
              const selected = answer?.selectedId === option.id;
              const state = selected ? (option.correct ? " is-correct" : " is-incorrect") : "";
              return (
                <button
                  className={`practice-option${state}`}
                  type="button"
                  key={option.id}
                  disabled={Boolean(answer?.solved)}
                  aria-pressed={selected}
                  onClick={() => choose(option.id || `${index}`, Boolean(option.correct))}
                >
                  <span>{String.fromCharCode(65 + index)}</span>
                  <b>{option.label}</b>
                  {selected && (
                    <i
                      className={`ti ${option.correct ? "ti-check" : "ti-x"}`}
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </fieldset>

          {answer && (
            <div
              key={answer.selectedId}
              className={`practice-feedback${answer.solved ? " is-correct" : " is-incorrect"}`}
              role="status"
              aria-live="polite"
            >
              <strong>{answer.solved ? copy.correct : copy.incorrect}</strong>
              <p>
                {currentCopy.options.find((option) => option.id === answer.selectedId)?.feedback}
              </p>
            </div>
          )}

          {answer?.solved && (
            <button className="practice-primary-action" type="button" onClick={nextQuestion}>
              {copy.next}
              <i className="ti ti-arrow-right" aria-hidden="true" />
            </button>
          )}
        </section>

        <section className="practice-detail-column" aria-label={copy.detailLabel}>
          <header className="practice-run-head">
            <div className="practice-loop-copy">
              <span>{copy.count(questionNumber)}</span>
            </div>
            <PracticeScopePicker
              label={copy.scopeLabel}
              onChange={changeScope}
              options={scopeChoices}
              value={activeScope}
            />
          </header>
          <div className={`practice-term-panel${answer?.solved ? " is-revealed" : " is-locked"}`}>
            {answer?.solved ? (
              <>
                <a
                  className="practice-term-open"
                  href={entryPath(current.termId, locale)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={copy.openTermTab(currentCopy.termName)}
                >
                  <span>{currentCopy.termName}</span>
                  <i className="ti ti-arrow-up-right" aria-hidden="true" />
                </a>
                <PracticeTermDetail
                  key={current.id}
                  locale={locale}
                  onCopyPrompt={onCopyPrompt}
                  termId={current.termId}
                />
              </>
            ) : (
              <div className="practice-detail-lock">
                <i className="ti ti-eye-off" aria-hidden="true" />
                <span>{copy.detailLocked}</span>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
