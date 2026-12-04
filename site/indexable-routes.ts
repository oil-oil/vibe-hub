import { MACRO_GROUPS } from "./catalog/config.ts";
import { listEntries } from "./catalog/index.ts";
import {
  antiAiFlavorPath,
  entryPath,
  listPathForMacro,
  practicePath,
  skillPath,
} from "./routes.ts";

type IndexableRouteGroup = [zhPath: string] | [zhPath: string, enPath: string];

/** The sitemap and IndexNow share these routes in publication order. */
export function listIndexableRouteGroups(): IndexableRouteGroup[] {
  const groups: IndexableRouteGroup[] = [
    ["/", "/en"],
    [skillPath("zh"), skillPath("en")],
    [practicePath("zh"), practicePath("en")],
    [antiAiFlavorPath("zh"), antiAiFlavorPath("en")],
  ];

  for (const group of MACRO_GROUPS.filter((item) => item.id !== MACRO_GROUPS[0].id)) {
    groups.push([listPathForMacro(group.id, "zh"), listPathForMacro(group.id, "en")]);
  }
  for (const entry of listEntries({ locale: "zh" })) {
    groups.push([entryPath(entry.id, "zh"), entryPath(entry.id, "en")]);
  }

  return groups;
}
