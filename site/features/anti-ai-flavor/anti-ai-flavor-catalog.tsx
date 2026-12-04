import type { MouseEvent } from "react";
import type { AppLocale } from "../../app-types";
import type { CategoryId, FlavorEntry, FlavorPageCopy } from "./anti-ai-flavor-types";
import { FlavorCard } from "./flavor-card";

export function AntiAiFlavorCatalog({
  categories,
  categoryOrder,
  copy,
  entries,
  locale,
  onOpen,
}: {
  categories: Readonly<
    Record<CategoryId, { readonly title: string; readonly description: string }>
  >;
  categoryOrder: readonly CategoryId[];
  copy: FlavorPageCopy;
  entries: readonly FlavorEntry[];
  locale: AppLocale;
  onOpen: (event: MouseEvent<HTMLAnchorElement>, entry: FlavorEntry) => void;
}) {
  return (
    <div className="catalog-page aif-catalog-page">
      <div className="catalog-layout">
        <aside className="catalog-sidebar">
          <nav className="cat-chips" aria-label={copy.title}>
            {categoryOrder.map((category) => (
              <button
                type="button"
                key={category}
                onClick={() =>
                  document
                    .getElementById(`aif-category-${category}`)
                    ?.scrollIntoView({ behavior: "smooth", block: "start" })
                }
              >
                {categories[category].title}
              </button>
            ))}
          </nav>
        </aside>

        <div className="grid-wrap">
          <header className="aif-catalog-heading">
            <p>{copy.eyebrow}</p>
            <h1>{copy.title}</h1>
            <div>{copy.description}</div>
            <small>{copy.boundary}</small>
          </header>

          {categoryOrder.map((category) => {
            const items = entries.filter((entry) => entry.category === category);
            return (
              <section className="cat-section" id={`aif-category-${category}`} key={category}>
                <div className="cat-title aif-cat-title">
                  <div>
                    {categories[category].title}
                    <small>{categories[category].description}</small>
                  </div>
                  <span>
                    {items.length} {copy.items}
                  </span>
                </div>
                <div className="grid">
                  {items.map((entry) => (
                    <FlavorCard key={entry.id} entry={entry} locale={locale} onOpen={onOpen} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
