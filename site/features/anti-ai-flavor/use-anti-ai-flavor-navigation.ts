"use client";

import { startSiteViewTransition } from "../../view-transition.ts";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { canVT, scrollTopInstant } from "../shell/navigation-helpers";
import type { FlavorEntry } from "./anti-ai-flavor-types";

export function useAntiAiFlavorNavigation(entries: readonly FlavorEntry[]) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const savedViewRef = useRef<{ id: string | null; top: number }>({ id: null, top: 0 });
  const navTokenRef = useRef(0);

  useEffect(() => {
    const syncHash = () => {
      const id = window.location.hash.replace(/^#aif-/, "");
      setSelectedId(entries.some((entry) => entry.id === id) ? id : null);
    };
    syncHash();
    window.addEventListener("popstate", syncHash);
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.removeEventListener("popstate", syncHash);
      window.removeEventListener("hashchange", syncHash);
    };
  }, [entries]);

  function openEntry(event: MouseEvent<HTMLAnchorElement>, entry: FlavorEntry) {
    event.preventDefault();
    const card = event.currentTarget.closest<HTMLElement>(".aif-term-card");
    if (!card) return;
    const token = ++navTokenRef.current;

    savedViewRef.current = { id: entry.id, top: card.getBoundingClientRect().top };
    const historyState =
      window.history.state && typeof window.history.state === "object"
        ? (window.history.state as Record<string, unknown>)
        : {};
    window.history.replaceState(
      { ...historyState, aifCatalogPath: window.location.pathname },
      "",
      `${window.location.pathname}${window.location.search}`,
    );
    window.history.pushState({ ...historyState, aifDetailId: entry.id }, "", `#aif-${entry.id}`);
    if (!canVT()) {
      setSelectedId(entry.id);
      scrollTopInstant();
      return;
    }

    document.documentElement.dataset.dir = "open";
    card.classList.add("is-opening");
    card.style.viewTransitionName = "morph";
    const transition = startSiteViewTransition(() => {
      card.style.viewTransitionName = "";
      flushSync(() => setSelectedId(entry.id));
      scrollTopInstant();
      const hero = document.getElementById("detail-hero");
      if (hero) hero.style.viewTransitionName = "morph";
      const body = document.querySelector<HTMLElement>(".aif-detail .detail-body");
      if (body) body.style.viewTransitionName = "detail-body-enter";
    });
    transition.finished.finally(() => {
      card.classList.remove("is-opening");
      if (navTokenRef.current !== token) return;
      const hero = document.getElementById("detail-hero");
      if (hero) hero.style.viewTransitionName = "";
      const body = document.querySelector<HTMLElement>(".aif-detail .detail-body");
      if (body) body.style.viewTransitionName = "";
      document.documentElement.dataset.dir = "";
    });
  }

  function closeEntry(selected: FlavorEntry | null) {
    if (!selected) return;
    const token = ++navTokenRef.current;
    const sourceId = selected.id;
    const saved = savedViewRef.current;
    const restoreCatalog = () => {
      flushSync(() => setSelectedId(null));
      const card = document.querySelector<HTMLElement>(`.aif-term-card[data-id="${sourceId}"]`);
      if (card && saved.id === sourceId) {
        const documentTop = card.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: Math.max(0, documentTop - saved.top),
          behavior: "instant",
        });
      } else {
        scrollTopInstant();
      }
      return card;
    };
    const syncHistory = () => {
      if (saved.id === sourceId && window.location.hash === `#aif-${sourceId}`) {
        window.history.back();
      } else {
        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${window.location.search}`,
        );
      }
    };

    if (!canVT()) {
      restoreCatalog();
      syncHistory();
      return;
    }

    const hero = document.getElementById("detail-hero");
    if (hero) {
      hero.style.viewTransitionName = "morph";
      void hero.offsetWidth;
    }
    const transition = startSiteViewTransition(() => {
      const card = restoreCatalog();
      if (card) card.style.viewTransitionName = "morph";
    });
    transition.finished.finally(() => {
      const card = document.querySelector<HTMLElement>(`.aif-term-card[data-id="${sourceId}"]`);
      if (card) card.style.viewTransitionName = "";
      if (navTokenRef.current === token) {
        document.documentElement.dataset.dir = "";
      }
      syncHistory();
    });
  }

  function navigateEntry(entry: FlavorEntry, direction: "prev" | "next") {
    const token = ++navTokenRef.current;
    savedViewRef.current = { id: entry.id, top: savedViewRef.current.top };
    window.history.replaceState(
      { ...(window.history.state || {}), aifDetailId: entry.id },
      "",
      `#aif-${entry.id}`,
    );

    if (!canVT()) {
      setSelectedId(entry.id);
      scrollTopInstant();
      return;
    }

    document.documentElement.dataset.dir = direction;
    const body = document.querySelector<HTMLElement>(".aif-detail .detail-body");
    if (body) body.style.viewTransitionName = "detail-body";
    const transition = startSiteViewTransition(() => {
      flushSync(() => setSelectedId(entry.id));
      scrollTopInstant();
      const nextBody = document.querySelector<HTMLElement>(".aif-detail .detail-body");
      if (nextBody) nextBody.style.viewTransitionName = "detail-body";
    });
    transition.finished.finally(() => {
      if (navTokenRef.current !== token) return;
      const nextBody = document.querySelector<HTMLElement>(".aif-detail .detail-body");
      if (nextBody) nextBody.style.viewTransitionName = "";
      document.documentElement.dataset.dir = "";
    });
  }

  return { selectedId, openEntry, closeEntry, navigateEntry };
}
