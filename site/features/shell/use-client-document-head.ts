import { useEffect } from "react";
import { syncClientHead } from "./client-head.ts";
import { buildClientHeadState, type ClientHeadInput } from "./client-head-state.ts";

export function useClientDocumentHead({
  activeMacro,
  current,
  entries,
  locale,
  specialPage,
  translate,
}: Omit<ClientHeadInput, "origin">): void {
  const isEn = locale === "en";
  useEffect(() => {
    document.documentElement.lang = isEn ? "en-US" : "zh-CN";
    syncClientHead(
      buildClientHeadState({
        activeMacro,
        current,
        entries,
        locale,
        origin: window.location.origin,
        specialPage,
        translate,
      }),
    );
  }, [activeMacro, current, entries, isEn, locale, specialPage, translate]);
}
