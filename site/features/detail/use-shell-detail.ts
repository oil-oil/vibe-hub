import { useCallback, useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import type { AppEntry, AppLocale, SiteAppProps, UiStrings } from "../../app-types";
import {
  ensureClientEntryDetail,
  isClientEntryHydrated,
  seedClientEntryDetail,
  type ClientCatalogEntry,
} from "../../catalog/client-catalog.ts";
import { useClientEntry } from "../../catalog/use-client-catalog.ts";
import type { useEntryCopy } from "../shell/use-entry-copy.ts";
import { isEntryChunksReadySync, prefetchEntryNavigation } from "./detail-resources.tsx";
import { FULL_PAGE_SCENE_CATEGORIES } from "./detail-render-helpers.ts";
import { useDetailMarkdownCopy } from "./use-detail-markdown-copy.ts";
import { useDetailReadability } from "./use-detail-readability.ts";
import { useDetailStickyTopbar } from "./use-detail-sticky-topbar.ts";

export function useShellDetail({
  catalogEntries,
  copy,
  detailId,
  detailIdRef,
  detailLoadErrorId,
  detailOrigin,
  detailReadyTick,
  detailReturnId,
  embedded,
  favoriteIds,
  initialEntry,
  initialId,
  initialLocale,
  locale,
  onRetryDetail,
  rootRef,
  showToast,
  strings,
  toggleFavorite,
}: {
  readonly catalogEntries: readonly AppEntry[];
  readonly copy: ReturnType<typeof useEntryCopy>;
  readonly detailId: string | null;
  readonly detailIdRef: RefObject<string | null>;
  readonly detailLoadErrorId: string | null;
  readonly detailOrigin: "favorites" | null;
  readonly detailReadyTick: number;
  readonly detailReturnId: string | null;
  readonly embedded: boolean;
  readonly favoriteIds: ReadonlySet<string>;
  readonly initialEntry: SiteAppProps["initialEntry"];
  readonly initialId: SiteAppProps["initialId"];
  readonly initialLocale: string;
  readonly locale: AppLocale;
  readonly onRetryDetail: () => void;
  readonly rootRef: RefObject<HTMLDivElement | null>;
  readonly showToast: (text: string) => void;
  readonly strings: UiStrings;
  readonly toggleFavorite: (id: string) => void;
}) {
  const { aliasesLabel, distinctionsLabel, entryName, isEn, tx, txItem } = copy;
  const detailTopbarRef = useRef<HTMLDivElement | null>(null);
  const { copyCurrentDetailAsMarkdown, markdownCopied } = useDetailMarkdownCopy({
    catalogEntries,
    detailIdRef,
    isEn,
    rootRef,
    showToast,
    strings,
  });
  const subscribedDetailEntry = useClientEntry(detailId) as AppEntry | null;
  const idx = detailId ? catalogEntries.findIndex((c) => c.id === detailId) : -1;
  const serverEntry = initialEntry?.id === initialId ? (initialEntry as AppEntry) : null;
  useLayoutEffect(() => {
    if (!serverEntry) return;
    if (initialLocale === "zh") {
      seedClientEntryDetail(serverEntry as ClientCatalogEntry);
      return;
    }
    ensureClientEntryDetail(serverEntry.id).catch(() => {});
  }, [initialLocale, serverEntry]);
  const current = useMemo(() => {
    if (idx < 0) return null;
    if (serverEntry?.id === detailId && locale === initialLocale) return serverEntry;
    return subscribedDetailEntry ?? catalogEntries[idx];
  }, [catalogEntries, idx, detailId, initialLocale, locale, serverEntry, subscribedDetailEntry]);
  const detailReady = useMemo(() => {
    void detailReadyTick;
    if (!current) return false;
    if (serverEntry?.id === current.id && locale === initialLocale) return true;
    return isClientEntryHydrated(current.id) && isEntryChunksReadySync(current);
  }, [current, detailReadyTick, initialLocale, locale, serverEntry]);
  const detailLoadError = Boolean(current && detailLoadErrorId === current.id && !detailReady);
  const currentDistinctions = useMemo(
    () => (isEn ? current?.en?.distinctions || [] : current?.distinctions || []),
    [current, isEn],
  );
  const currentAliases = useMemo(
    () => (current?.aliases || []).filter((alias) => !isEn || !/[\u3400-\u9fff]/u.test(alias)),
    [current, isEn],
  );
  const currentQuote = current ? (isEn ? current.en?.quote : current.quote) : null;

  useDetailStickyTopbar(detailTopbarRef, Boolean(current) && !embedded);

  useDetailReadability({
    entryId: current?.id || null,
    locale,
    rootRef,
  });

  /* 详情页在同一分类内连续浏览。 */
  const detailSequence = useMemo(
    () =>
      current
        ? detailOrigin === "favorites"
          ? catalogEntries.filter((entry) => favoriteIds.has(entry.id))
          : catalogEntries.filter((entry) => entry.cat === current.cat)
        : [],
    [catalogEntries, current, detailOrigin, favoriteIds],
  );
  const detailIndex = current ? detailSequence.findIndex((c) => c.id === current.id) : -1;
  const prev =
    detailSequence.length > 1 && detailIndex > 0
      ? detailSequence[detailIndex - 1]
      : detailSequence.length > 1 && detailIndex === 0
        ? detailSequence.at(-1)
        : null;
  const next =
    detailSequence.length > 1 && detailIndex >= 0 && detailIndex < detailSequence.length - 1
      ? detailSequence[detailIndex + 1]
      : detailSequence.length > 1 && detailIndex === detailSequence.length - 1
        ? detailSequence[0]
        : null;
  const prerequisiteEntries = useMemo<AppEntry[]>(
    () =>
      current
        ? (current.prerequisites || []).flatMap((id) => {
            const entry = catalogEntries.find((candidate) => candidate.id === id);
            return entry ? [entry as AppEntry] : [];
          })
        : [],
    [catalogEntries, current],
  );
  const useBrowserSceneFrame = Boolean(current && FULL_PAGE_SCENE_CATEGORIES.has(current.cat));
  const detailReturnEntry =
    detailReturnId && detailReturnId !== current?.id
      ? catalogEntries.find((c) => c.id === detailReturnId)
      : null;
  const handleDetailCopyPrompt = useCallback(() => {
    showToast(strings.copiedPrompt);
  }, [strings.copiedPrompt, showToast]);
  const handleCurrentFavoriteToggle = useCallback(() => {
    if (current) toggleFavorite(current.id);
  }, [current, toggleFavorite]);
  const detailProps = current
    ? {
        aliasesLabel,
        catalogEntries,
        copyCurrentDetailAsMarkdown,
        current,
        currentAliases,
        currentDistinctions,
        currentQuote,
        detailLoadError,
        detailReady,
        detailReturnEntry,
        detailTopbarRef,
        distinctionsLabel,
        embedded,
        entryName,
        favorite: favoriteIds.has(current.id),
        favoriteLabel: favoriteIds.has(current.id) ? strings.favoriteRemove : strings.favoriteAdd,
        isEn,
        locale,
        markdownCopied,
        next,
        onCopyPrompt: handleDetailCopyPrompt,
        onPrefetchEntry: prefetchEntryNavigation,
        onRetryDetail,
        onToggleFavorite: handleCurrentFavoriteToggle,
        prerequisiteEntries,
        prev,
        returnToFavorites: detailOrigin === "favorites",
        strings,
        translate: tx,
        translateItem: txItem,
        useBrowserSceneFrame,
      }
    : null;
  return { current, currentIndex: idx, detailProps, detailSequence };
}
