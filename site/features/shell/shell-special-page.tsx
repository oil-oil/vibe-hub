import { lazy, Suspense } from "react";
import type { AppLocale, SpecialPage } from "../../app-types";
import type { PracticeQuestion } from "../../catalog/practice-model.ts";
import { prefetchPracticeQuestions } from "../practice/practice-resources.ts";
import { prefetchStylePacks } from "./style-resources.ts";
/* Skill and Lab render directly for full-route navigation. */
import SkillPage from "../skill/skill-page.tsx";
import LearningLab from "../lab/learning-lab.tsx";

export const loadAntiAiFlavorPage = () => import("../anti-ai-flavor/anti-ai-flavor-page.tsx");
const AntiAiFlavorPage = lazy(() =>
  loadAntiAiFlavorPage().then((module) => ({ default: module.AntiAiFlavorPage })),
);
const ChangelogPage = lazy(() =>
  import("../changelog/changelog-view.tsx").then((module) => ({ default: module.ChangelogView })),
);
const loadPracticePage = () => import("../practice/practice-page.tsx");
const PracticePage = lazy(loadPracticePage);

export function prefetchPracticePage() {
  prefetchPracticeQuestions();
  void loadPracticePage();
}

export function prefetchAntiAiFlavorPage() {
  prefetchStylePacks(["anti-ai-flavor"]);
  void loadAntiAiFlavorPage().catch(() => {});
}

export function ShellSpecialPage({
  page,
  locale,
  practiceQuestions,
  onBackFromLab,
  onBrowseTerms,
  onCopyPracticePrompt,
  onOpenTerm,
}: {
  readonly page: Exclude<SpecialPage, "favorites">;
  readonly locale: AppLocale;
  readonly practiceQuestions: readonly PracticeQuestion[];
  readonly onBackFromLab: () => void;
  readonly onBrowseTerms: (query?: string) => void;
  readonly onCopyPracticePrompt: () => void;
  readonly onOpenTerm: (termId: string) => void;
}) {
  switch (page) {
    case "anti-ai-flavor":
      return (
        <Suspense fallback={null}>
          <AntiAiFlavorPage locale={locale} />
        </Suspense>
      );
    case "skill":
      return <SkillPage locale={locale} onBack={onBrowseTerms} />;
    case "lab":
      return <LearningLab locale={locale} onBack={onBackFromLab} />;
    case "practice":
      return (
        <Suspense fallback={null}>
          <PracticePage
            locale={locale}
            onCopyPrompt={onCopyPracticePrompt}
            questions={practiceQuestions}
          />
        </Suspense>
      );
    case "changelog":
      return (
        <Suspense fallback={null}>
          <ChangelogPage
            locale={locale}
            onOpenTerm={onOpenTerm}
            onGoHome={() => onBrowseTerms("")}
          />
        </Suspense>
      );
  }
}
