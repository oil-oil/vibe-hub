import { useEffect, type MutableRefObject, type RefObject } from "react";
import type { AppEntry } from "../../app-types";
import type { DetailTransitionDirection } from "./use-detail-navigation.ts";

export function useDetailKeyboard({
  catalogEntriesRef,
  detailIdRef,
  onCloseModal,
  onGoDetail,
}: {
  readonly catalogEntriesRef: MutableRefObject<readonly AppEntry[]>;
  readonly detailIdRef: RefObject<string | null>;
  readonly onCloseModal: () => void;
  readonly onGoDetail: (id: string, direction: DetailTransitionDirection) => void;
}): void {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!(e.target instanceof Element)) return;
      if (e.target.closest("[data-custom-select]")) return;
      if (e.key === "Escape") {
        onCloseModal();
        return;
      }
      if (
        (e.key === "ArrowLeft" || e.key === "ArrowRight") &&
        e.target.closest(".interactive-demo")
      )
        return;
      if (!detailIdRef.current) return;
      if (e.target.matches("input, select, textarea")) return;
      const entries = catalogEntriesRef.current;
      const active = entries.find((c) => c.id === detailIdRef.current);
      if (!active) return;
      const sequence = entries.filter((c) => c.cat === active.cat);
      const sequenceIndex = sequence.findIndex((c) => c.id === active.id);
      if (e.key === "ArrowRight") {
        const target = sequence[(sequenceIndex + 1) % sequence.length];
        if (target) onGoDetail(target.id, "next");
      }
      if (e.key === "ArrowLeft") {
        const target = sequence[(sequenceIndex - 1 + sequence.length) % sequence.length];
        if (target) onGoDetail(target.id, "prev");
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [catalogEntriesRef, detailIdRef, onCloseModal, onGoDetail]);
}
