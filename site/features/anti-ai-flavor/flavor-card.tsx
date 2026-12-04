import type { MouseEvent } from "react";
import type { AppLocale } from "../../app-types";
import type { FlavorEntry } from "./anti-ai-flavor-types";
import { EntryPreview } from "./entry-preview";

export function FlavorCard({
  entry,
  locale,
  onOpen,
}: {
  entry: FlavorEntry;
  locale: AppLocale;
  onOpen: (event: MouseEvent<HTMLAnchorElement>, entry: FlavorEntry) => void;
}) {
  return (
    <article className="card aif-term-card" data-id={entry.id}>
      <a href={`#aif-${entry.id}`} onClick={(event) => onOpen(event, entry)}>
        <div className="card-head">
          <div className="card-title-group">
            <h3>{entry.title}</h3>
          </div>
        </div>
        <div className="card-tagline card-quote">{entry.request}</div>
        <div className="card-demo">
          <EntryPreview entry={entry} locale={locale} />
        </div>
      </a>
    </article>
  );
}
