/** Pure pack selection shared by server routes and the client loader. */
import { CAT_MACRO, MACRO_GROUPS } from "../catalog/config.ts";
import type { LocalizedEntry, MacroId } from "../../src/content/model/types.ts";

export function packsForMacro(macroZh: string): MacroId[] {
  const group = MACRO_GROUPS.find((item) => item.zh === macroZh || item.id === macroZh);
  const macroId = group?.id || "frontend";
  return [macroId];
}

export function packsForEntry(entry: Pick<LocalizedEntry, "cat"> | null | undefined): MacroId[] {
  if (!entry) return ["frontend"];
  return packsForMacro(CAT_MACRO[entry.cat] || "前端");
}

export function packsForEntries(
  entries: readonly Pick<LocalizedEntry, "cat">[] | null | undefined,
): MacroId[] {
  const packs = new Set<MacroId>();
  for (const entry of entries || []) {
    for (const pack of packsForEntry(entry)) packs.add(pack);
  }
  return packs.size ? [...packs] : ["frontend"];
}

export function packsForSpecialPage(specialPage: string | null | undefined): string[] {
  if (specialPage === "skill" || specialPage === "lab") return ["skill"];
  if (specialPage === "anti-ai-flavor") return ["anti-ai-flavor"];
  return [];
}
