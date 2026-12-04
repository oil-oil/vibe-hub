"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { AppEntry, AppLocale, EntryNameResolver, TranslateItem } from "../../app-types.ts";
import { ensureClientEntryDetail } from "../../catalog/client-catalog.ts";
import type { ClientCatalogEntry } from "../../catalog/client-catalog.ts";
import { useClientCatalog } from "../../catalog/use-client-catalog.ts";
import { STR } from "../../i18n.ts";
import { DetailPage } from "./detail-page.tsx";
import { resolveEntryAgentPrompt } from "./agent-prompt-card.tsx";
import { preloadEntryChunks } from "./detail-resources.tsx";
import { FULL_PAGE_SCENE_CATEGORIES, namesMatch } from "./detail-render-helpers.ts";
import { ensurePacks } from "../shell/style-resources.ts";

const NOOP = () => {};

const LOAD_COPY = {
  zh: {
    loading: "正在载入术语详情",
    error: "术语详情暂时没有载入",
    retry: "重新载入",
  },
  en: {
    loading: "Loading the term guide",
    error: "The term guide could not be loaded",
    retry: "Try again",
  },
} as const;

export function EmbeddedTermDetail({
  className,
  locale,
  onCopyPrompt,
  onReady,
  termId,
}: {
  readonly className?: string;
  readonly locale: AppLocale;
  readonly onCopyPrompt?: () => void;
  readonly onReady?: (termId: string) => void;
  readonly termId: string;
}) {
  const catalogSnapshot = useClientCatalog();
  const catalogEntries = catalogSnapshot.entries as readonly (ClientCatalogEntry & AppEntry)[];
  const [loadedEntry, setLoadedEntry] = useState<(ClientCatalogEntry & AppEntry) | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const detailTopbarRef = useRef<HTMLDivElement | null>(null);
  const isEn = locale === "en";
  const strings = STR[locale];

  useEffect(() => {
    let cancelled = false;
    setLoadedEntry(null);
    setLoadFailed(false);

    async function load() {
      try {
        const entry = await ensureClientEntryDetail(termId);
        if (!entry) throw new Error(`Unknown term: ${termId}`);
        await Promise.all([
          preloadEntryChunks(entry as AppEntry),
          ensurePacks((api) => api.packsForEntry(entry)),
        ]);
        if (!cancelled) setLoadedEntry(entry as ClientCatalogEntry & AppEntry);
      } catch {
        if (!cancelled) setLoadFailed(true);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [retryKey, termId]);

  const current = loadedEntry;
  const entryName = useMemo<EntryNameResolver>(
    () => (entry) => {
      if (isEn) return { main: entry.name, sub: "" };
      return {
        main: entry.cn,
        sub: namesMatch(entry.cn, entry.name) ? "" : entry.name,
      };
    },
    [isEn],
  );
  const translateItem = useMemo(
    () =>
      ((entry: AppEntry, field: "use" | "dont" | "principles" | "scenes", index: number) => {
        const translated = isEn ? entry.en[field]?.[index] : undefined;
        return translated || entry[field]?.[index] || (field === "scenes" ? "" : { t: "", m: "" });
      }) as TranslateItem,
    [isEn],
  );
  const prerequisiteEntries = useMemo(
    () =>
      current
        ? (current.prerequisites || []).flatMap((id) => {
            const entry = catalogEntries.find((candidate) => candidate.id === id);
            return entry ? [entry as AppEntry] : [];
          })
        : [],
    [catalogEntries, current],
  );
  const currentAliases = useMemo(
    () => (current?.aliases || []).filter((alias) => !isEn || !/[\u3400-\u9fff]/u.test(alias)),
    [current, isEn],
  );
  const currentDistinctions = useMemo(
    () => (isEn ? current?.en.distinctions || [] : current?.distinctions || []),
    [current, isEn],
  );
  const copyPrompt = useCallback(() => {
    if (onCopyPrompt) {
      onCopyPrompt();
      return;
    }
    if (!current) return;
    const resolved = resolveEntryAgentPrompt(current, isEn);
    if (resolved?.text) void navigator.clipboard.writeText(resolved.text).catch(() => {});
  }, [current, isEn, onCopyPrompt]);
  const translate = useCallback(
    (entry: AppEntry, field: "tagline" | "desc") => (isEn && entry.en[field]) || entry[field],
    [isEn],
  );

  useEffect(() => {
    if (current?.id === termId) onReady?.(termId);
  }, [current?.id, onReady, termId]);

  if (!current) {
    return (
      <div
        className={`practice-detail-loading embedded-term-loading${className ? ` ${className}` : ""}`}
        role={loadFailed ? "alert" : "status"}
      >
        <i className={`ti ${loadFailed ? "ti-alert-circle" : "ti-loader-2"}`} aria-hidden="true" />
        <span>{loadFailed ? LOAD_COPY[locale].error : LOAD_COPY[locale].loading}</span>
        {loadFailed && (
          <button type="button" onClick={() => setRetryKey((value) => value + 1)}>
            {LOAD_COPY[locale].retry}
          </button>
        )}
      </div>
    );
  }

  const currentQuote = isEn ? current.en.quote || null : current.quote;
  const useBrowserSceneFrame = FULL_PAGE_SCENE_CATEGORIES.has(current.cat);

  return (
    <div className={className}>
      <DetailPage
        aliasesLabel={isEn ? undefined : STR.zh.aliases}
        catalogEntries={catalogEntries}
        copyCurrentDetailAsMarkdown={NOOP}
        current={current}
        currentAliases={currentAliases}
        currentDistinctions={currentDistinctions}
        currentQuote={currentQuote}
        detailReturnEntry={null}
        detailTopbarRef={detailTopbarRef}
        distinctionsLabel={isEn ? undefined : STR.zh.distinctions}
        embedded
        entryName={entryName}
        isEn={isEn}
        locale={locale}
        markdownCopied={false}
        next={null}
        onCopyPrompt={copyPrompt}
        prerequisiteEntries={prerequisiteEntries}
        prev={null}
        showLessonPractice={false}
        strings={strings}
        translate={translate}
        translateItem={translateItem}
        useBrowserSceneFrame={useBrowserSceneFrame}
      />
    </div>
  );
}
