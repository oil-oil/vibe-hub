"use client";

import { useEffect } from "react";
import type { RefObject } from "react";
import type { AppLocale } from "../../app-types.ts";

interface UseDetailReadabilityOptions {
  readonly entryId: string | null;
  readonly locale: AppLocale;
  readonly rootRef: RefObject<HTMLDivElement | null>;
}

const DEMO_SELECTOR = ".dh-demo, .usage-box, .anat-stage, .variant-demo, .scene-shot";
const TRANSITION_SETTLE_MS = 520;

export function useDetailReadability({
  entryId,
  locale,
  rootRef,
}: UseDetailReadabilityOptions): void {
  useEffect(() => {
    if (!entryId) return;
    const detail = rootRef.current?.querySelector(".detail");
    if (!detail) return;

    let cancelled = false;
    let idleId = 0;
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const scan = () => {
      if (cancelled) return;
      const leaves = [...detail.querySelectorAll(DEMO_SELECTOR)].flatMap((root) =>
        [...root.querySelectorAll<HTMLElement>("*")].filter(
          (element) =>
            element.childElementCount === 0 &&
            Boolean(element.textContent?.trim()) &&
            !element.classList.contains("readability-microcopy"),
        ),
      );
      const undersized = leaves.filter((element) => {
        const size = Number.parseFloat(window.getComputedStyle(element).fontSize);
        return Number.isFinite(size) && size < 11;
      });
      window.requestAnimationFrame(() => {
        if (cancelled) return;
        undersized.forEach((element) => element.classList.add("readability-microcopy"));
      });
    };
    const transitionTimer = window.setTimeout(() => {
      if (idleWindow.requestIdleCallback) {
        idleId = idleWindow.requestIdleCallback(scan, { timeout: 1200 });
      } else {
        scan();
      }
    }, TRANSITION_SETTLE_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(transitionTimer);
      if (idleId) idleWindow.cancelIdleCallback?.(idleId);
    };
  }, [entryId, locale, rootRef]);
}
