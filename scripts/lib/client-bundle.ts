import fs from "node:fs";
import path from "node:path";

export const INSPECTED_BUNDLE_ROUTES = [
  "/[locale]/page",
  "/[locale]/[id]/page",
  "/[locale]/topics/[macro]/page",
  "/[locale]/vibehub-skill/page",
  "/[locale]/vibehub-skill/lab/page",
] as const;

/* The approved 413-entry catalog and GEO endpoints add bilingual records.
 * Interactive detail diagrams remain split into async chunks.
 * 每新增一批词条按实测上调基线并更新上面的词条数量，不要用无依据的大幅放宽掩盖增长。 */
export const CLIENT_BUNDLE_BUDGET_BYTES = 593_000;
export const CLIENT_BUNDLE_PR_GUARDRAIL_BYTES = 25_000;

export type InspectedBundleRoute = (typeof INSPECTED_BUNDLE_ROUTES)[number];

export type RouteBundle = {
  route: InspectedBundleRoute;
  bytes: number;
  source: string;
};

export function inspectBundleRoutes(
  projectRoot: string,
  distDir: string,
  routes: readonly InspectedBundleRoute[],
  measureBytes: (content: string) => number,
): RouteBundle[] {
  const manifestPath = path.join(projectRoot, distDir, "app-build-manifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as {
    pages: Record<string, readonly string[]>;
  };

  return routes.map((route) => {
    const files = manifest.pages[route];
    if (!files) throw new Error(`Missing route in app build manifest: ${route}`);
    const jsFiles = [...new Set(files)]
      .filter((file) => file.endsWith(".js"))
      .map((file) => path.join(projectRoot, distDir, file));
    const contents = jsFiles.map((file) => fs.readFileSync(file, "utf8"));
    return {
      route,
      bytes: contents.reduce((total, source) => total + measureBytes(source), 0),
      source: contents.join("\n"),
    };
  });
}
