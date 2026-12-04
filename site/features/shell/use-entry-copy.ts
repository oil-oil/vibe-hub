import { useCallback } from "react";
import type { AppEntry, AppLocale, EntryNameResolver, TranslateItem } from "../../app-types";
import type { UsageItem } from "../../../src/content/model/types.ts";
import { CAT_LABELS, STR } from "../../i18n.ts";
import { namesMatch } from "../detail/detail-render-helpers.ts";

export function useEntryCopy(locale: AppLocale) {
  const isEn = locale === "en";
  const catLabel = useCallback(
    (cat: string): string => (CAT_LABELS[locale] as Record<string, string>)[cat] || cat,
    [locale],
  );
  const tx = useCallback(
    (c: AppEntry, f: "tagline" | "desc"): string => (isEn && c.en[f]) || c[f],
    [isEn],
  );
  const txItem = useCallback(
    (c: AppEntry, f: "use" | "dont" | "principles" | "scenes", i: number): UsageItem | string =>
      (isEn && c.en[f]?.[i]) || c[f][i] || (f === "scenes" ? "" : { t: "", m: "" }),
    [isEn],
  ) as TranslateItem;
  const entryName = useCallback<EntryNameResolver>(
    (c) => {
      if (isEn) return { main: c.name, sub: "" };
      return { main: c.cn, sub: namesMatch(c.cn, c.name) ? "" : c.name };
    },
    [isEn],
  );
  return {
    aliasesLabel: isEn ? undefined : STR.zh.aliases,
    catLabel,
    distinctionsLabel: isEn ? undefined : STR.zh.distinctions,
    entryName,
    isEn,
    tx,
    txItem,
  };
}
