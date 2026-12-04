import type { TermComparison } from "../../../src/content/model/types.ts";
import type { AppEntry, AppLocale, EntryNameResolver } from "../../app-types.ts";
import { entryPath } from "../../routes.ts";

interface TermComparisonSectionProps {
  readonly catalogEntries: readonly AppEntry[];
  readonly comparison: TermComparison;
  readonly entryName: EntryNameResolver;
  readonly locale: AppLocale;
}

export function TermComparisonSection({
  catalogEntries,
  comparison,
  entryName,
  locale,
}: TermComparisonSectionProps) {
  const target = comparison.otherId
    ? catalogEntries.find((entry) => entry.id === comparison.otherId)
    : null;
  const headingId = `comparison-${comparison.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const labels =
    locale === "en"
      ? {
          eyebrow: "Quick decision",
          decisionPoint: "Decision point",
          learnAbout: "Learn about",
        }
      : {
          eyebrow: "快速判断",
          decisionPoint: "对比维度",
          learnAbout: "继续了解",
        };

  return (
    <section className="term-comparison" aria-labelledby={headingId}>
      <header className="term-comparison-head">
        <span>{labels.eyebrow}</span>
        <h2 id={headingId}>{comparison.title}</h2>
        <p>{comparison.decision}</p>
      </header>

      <div className="term-comparison-table-wrap">
        <table className="term-comparison-table">
          <thead>
            <tr>
              <th scope="col">{labels.decisionPoint}</th>
              <th scope="col">{comparison.currentLabel}</th>
              <th scope="col">{comparison.otherLabel}</th>
            </tr>
          </thead>
          <tbody>
            {comparison.dimensions.map((dimension) => (
              <tr key={dimension.label}>
                <th scope="row">{dimension.label}</th>
                <td data-label={comparison.currentLabel}>{dimension.current}</td>
                <td data-label={comparison.otherLabel}>{dimension.other}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <aside className="term-comparison-scenario">
        <strong>{comparison.scenario.title}</strong>
        <div>
          <p>{comparison.scenario.text}</p>
          {target && (
            <a
              className="c-ref c-link term-comparison-related"
              href={entryPath(target.id, locale)}
              data-ref={target.id}
            >
              {labels.learnAbout} {entryName(target).main} →
            </a>
          )}
        </div>
      </aside>
    </section>
  );
}
