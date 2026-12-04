import type { AppLocale } from "../../app-types";
import type { FlavorEntry, FlavorPageCopy } from "./anti-ai-flavor-types";
import { EntryPreview } from "./entry-preview";

export function DetailVisual({
  copy,
  entry,
  locale,
}: {
  copy: FlavorPageCopy;
  entry: FlavorEntry;
  locale: AppLocale;
}) {
  const isWriting = entry.category === "zh" || entry.category === "en";

  return (
    <section
      className={`aif-detail-visual${
        entry.preview === "fragmented-bullets" ? " aif-detail-visual-fragmented-bullets" : ""
      }`}
    >
      <h2>{isWriting ? copy.writingVisual : copy.interfaceVisual}</h2>
      {isWriting ? (
        <div className="aif-chat-sequence">
          <div className="aif-chat-message is-ai is-before">
            <span>{copy.before}</span>
            <p>{entry.quote}</p>
          </div>
          <div className="aif-chat-message is-user">
            <span>{copy.feedback}</span>
            <p>{entry.request}</p>
          </div>
          <div className="aif-chat-message is-ai is-after">
            <span>{copy.after}</span>
            <p>{entry.better}</p>
          </div>
        </div>
      ) : (
        <div className="aif-interface-comparison">
          <figure>
            <figcaption>{copy.before}</figcaption>
            <EntryPreview entry={entry} locale={locale} detail />
          </figure>
          <figure>
            <figcaption>{copy.after}</figcaption>
            <EntryPreview entry={entry} locale={locale} detail variant="good" />
          </figure>
        </div>
      )}
    </section>
  );
}
