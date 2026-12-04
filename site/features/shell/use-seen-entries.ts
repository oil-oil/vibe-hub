"use client";

import { useCallback } from "react";

export function useSeenEntries() {
  return useCallback((id: string): void => {
    try {
      const seen = new Set(JSON.parse(localStorage.getItem("vibe-guide-seen") || "[]"));
      if (seen.has(id)) return;
      seen.add(id);
      localStorage.setItem("vibe-guide-seen", JSON.stringify([...seen]));
    } catch {
      /* localStorage 不可用时静默降级。 */
    }
  }, []);
}
