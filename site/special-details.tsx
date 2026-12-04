import { lazy, Suspense, type ReactNode } from "react";
import type { EntryNameResolver } from "./app-types";
import ConceptVisual from "./concept-visuals";
import LessonExtras from "./lesson-extras";
import { entryPath } from "./routes";

const AgentSkillGuide = lazy(() => import("./agent-skill-guide"));
import type {
  AgentSkillGuideModule,
  BoundaryNoteModule,
  ConceptEntry,
  ConceptVisualModule,
  LearningPathModule,
  PlainExplanationModule,
  ResolvedCatalogEntry,
} from "../src/content/model/types.ts";

type Locale = "zh" | "en";
type RichTextRenderer = (text: string, locale: Locale) => string;

function SectionTitle({ children }: { children: ReactNode }) {
  return <div className="section-title">{children}</div>;
}

function RichText({
  text,
  richText,
  locale,
}: {
  text: string;
  richText: RichTextRenderer;
  locale: Locale;
}) {
  return <span dangerouslySetInnerHTML={{ __html: richText(text, locale) }} />;
}

function ConceptVisualSection({ module, locale }: { module: ConceptVisualModule; locale: Locale }) {
  return (
    <section className="special-section concept-visual-section">
      <SectionTitle>{module.title}</SectionTitle>
      <ConceptVisual kind={module.visualKind} locale={locale} example={module.example} />
    </section>
  );
}

function PlainExplanation({
  module,
  richText,
  locale,
}: {
  module: PlainExplanationModule;
  richText: RichTextRenderer;
  locale: Locale;
}) {
  if (!module?.items?.length) return null;

  return (
    <section className="special-section plain-explanation-section">
      <SectionTitle>{module.title}</SectionTitle>
      <div className="plain-explanation-copy">
        {module.items.map((item, index) => (
          <p key={`${item.title}-${index}`}>
            <strong>
              {item.title}
              {locale === "en" ? ": " : "："}
            </strong>
            <RichText text={item.text} richText={richText} locale={locale} />
          </p>
        ))}
      </div>
    </section>
  );
}

function BoundaryNote({
  module,
  richText,
  locale,
}: {
  module: BoundaryNoteModule;
  richText: RichTextRenderer;
  locale: Locale;
}) {
  if (!module) return null;

  return (
    <aside className="boundary-note" aria-label={module.title}>
      <strong>{module.title}</strong>
      <p>
        <RichText text={module.text} richText={richText} locale={locale} />
      </p>
    </aside>
  );
}

function LearningPath({
  module,
  components,
  entryName,
  locale,
}: {
  module: LearningPathModule;
  components: readonly ResolvedCatalogEntry[];
  entryName: EntryNameResolver;
  locale: Locale;
}) {
  const entries = module.ids
    .map((id) => components.find((entry) => entry.id === id))
    .filter((candidate): candidate is ResolvedCatalogEntry => Boolean(candidate));
  return (
    <section className="special-section learning-section">
      <SectionTitle>{module.title}</SectionTitle>
      <div className="learning-links">
        {entries.map((entry, index) => {
          const name = entryName(entry);
          return (
            <a
              className="c-ref c-link"
              href={entryPath(entry.id, locale)}
              data-ref={entry.id}
              key={entry.id}
            >
              <span>{index + 1}</span>
              <strong>{name.main}</strong>
              {name.sub && <small>{name.sub}</small>}
              <b>→</b>
            </a>
          );
        })}
      </div>
    </section>
  );
}

export default function SpecialDetails({
  entry,
  components,
  entryName,
  richText,
  locale,
  showLessonPractice = true,
}: {
  entry: ConceptEntry;
  components: readonly ResolvedCatalogEntry[];
  entryName: EntryNameResolver;
  richText: RichTextRenderer;
  locale: Locale;
  showLessonPractice?: boolean;
}) {
  if (!entry?.modules?.length) return null;

  const modules = locale === "en" && entry.en?.modules?.length ? entry.en.modules : entry.modules;
  const visual = modules.find(
    (module): module is ConceptVisualModule => module.type === "concept-visual",
  );
  const explanation = modules.find(
    (module): module is PlainExplanationModule => module.type === "plain-explanation",
  );
  const skillGuide = modules.find(
    (module): module is AgentSkillGuideModule => module.type === "agent-skill-guide",
  );
  const boundary = modules.find(
    (module): module is BoundaryNoteModule => module.type === "boundary-note",
  );
  const learningPath = modules.find(
    (module): module is LearningPathModule => module.type === "learning-path",
  );

  return (
    <div className={`special-detail special-detail-${entry.detailKind}`}>
      {visual && <ConceptVisualSection module={visual} locale={locale} />}
      {explanation && <PlainExplanation module={explanation} richText={richText} locale={locale} />}
      {skillGuide && (
        <Suspense fallback={null}>
          <AgentSkillGuide module={skillGuide} locale={locale} />
        </Suspense>
      )}
      {boundary && <BoundaryNote module={boundary} richText={richText} locale={locale} />}
      <LessonExtras entry={entry} isEn={locale === "en"} showPractice={showLessonPractice} />
      {learningPath && (
        <LearningPath
          module={learningPath}
          components={components}
          entryName={entryName}
          locale={locale}
        />
      )}
    </div>
  );
}
