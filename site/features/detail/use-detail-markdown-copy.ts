import { useCallback, useEffect, useRef, useState } from "react";
import type { MutableRefObject, RefObject } from "react";
import type { AppEntry, UiStrings } from "../../app-types";
import { detailPageMarkdown } from "./detail-ui.tsx";

interface DetailMarkdownCopyOptions {
  readonly catalogEntries: readonly AppEntry[];
  readonly detailIdRef: MutableRefObject<string | null>;
  readonly isEn: boolean;
  readonly rootRef: RefObject<HTMLDivElement | null>;
  readonly showToast: (text: string) => void;
  readonly strings: Pick<UiStrings, "copiedMarkdown" | "copyMarkdownFailed">;
}

export function useDetailMarkdownCopy({
  catalogEntries,
  detailIdRef,
  isEn,
  rootRef,
  showToast,
  strings,
}: DetailMarkdownCopyOptions) {
  const [markdownCopied, setMarkdownCopied] = useState(false);
  const markdownCopyTimerRef = useRef<number | null>(null);
  const copyCurrentDetailAsMarkdown = useCallback(async () => {
    const detailBody = rootRef.current?.querySelector(".detail-body") || null;
    const activeEntry = catalogEntries.find((entry) => entry.id === detailIdRef.current);
    const baseLesson = activeEntry?.detailTemplate === "flow" ? activeEntry.flowLesson : null;
    const localizedLesson = isEn
      ? baseLesson?.en || activeEntry?.en?.flowLesson || baseLesson
      : baseLesson;
    const markdown = detailPageMarkdown(detailBody, {
      flowLesson:
        localizedLesson && typeof localizedLesson === "object" && "steps" in localizedLesson
          ? localizedLesson
          : null,
      isEn,
    });
    if (!markdown) return;
    try {
      await navigator.clipboard.writeText(markdown);
      setMarkdownCopied(true);
      showToast(strings.copiedMarkdown);
      if (markdownCopyTimerRef.current) window.clearTimeout(markdownCopyTimerRef.current);
      markdownCopyTimerRef.current = window.setTimeout(() => setMarkdownCopied(false), 1600);
    } catch {
      showToast(strings.copyMarkdownFailed);
    }
  }, [
    catalogEntries,
    detailIdRef,
    isEn,
    rootRef,
    showToast,
    strings.copiedMarkdown,
    strings.copyMarkdownFailed,
  ]);

  useEffect(
    () => () => {
      if (markdownCopyTimerRef.current) window.clearTimeout(markdownCopyTimerRef.current);
    },
    [],
  );

  return { copyCurrentDetailAsMarkdown, markdownCopied };
}
