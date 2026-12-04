"use client";

import { useMemo } from "react";
import type { AppLocale } from "../../app-types";
import { CATEGORY_COPY, EN_ENTRIES, PAGE_COPY, RELATED_LABELS, ZH_ENTRIES } from "./content";
import { AntiAiFlavorCatalog } from "./anti-ai-flavor-catalog";
import type { CategoryId } from "./anti-ai-flavor-types";
import { EntryDetail } from "./entry-detail";
import { useAntiAiFlavorNavigation } from "./use-anti-ai-flavor-navigation";

export function AntiAiFlavorView({ locale }: { readonly locale: AppLocale }) {
  const copy = PAGE_COPY[locale];
  const categories = CATEGORY_COPY[locale];
  const categoryOrder = useMemo<readonly CategoryId[]>(
    () => (locale === "en" ? ["en", "ui", "ux"] : ["zh", "ui", "ux"]),
    [locale],
  );
  const entries = useMemo(
    () =>
      (locale === "en" ? EN_ENTRIES : ZH_ENTRIES).filter((entry) =>
        categoryOrder.includes(entry.category),
      ),
    [categoryOrder, locale],
  );
  const { selectedId, closeEntry, navigateEntry, openEntry } = useAntiAiFlavorNavigation(entries);

  const selected = useMemo(
    () => entries.find((entry) => entry.id === selectedId) || null,
    [entries, selectedId],
  );
  const selectedIndex = selected ? entries.findIndex((entry) => entry.id === selected.id) : -1;
  const prev = selectedIndex > 0 ? (entries[selectedIndex - 1] ?? null) : null;
  const next =
    selectedIndex >= 0 && selectedIndex < entries.length - 1
      ? (entries[selectedIndex + 1] ?? null)
      : null;

  if (selected) {
    return (
      <EntryDetail
        copy={copy}
        entry={selected}
        locale={locale}
        next={next}
        onBack={() => closeEntry(selected)}
        onNavigate={navigateEntry}
        prev={prev}
        relatedLabels={RELATED_LABELS[locale]}
      />
    );
  }

  return (
    <AntiAiFlavorCatalog
      categories={categories}
      categoryOrder={categoryOrder}
      copy={copy}
      entries={entries}
      locale={locale}
      onOpen={openEntry}
    />
  );
}
