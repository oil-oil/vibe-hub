import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { CatalogSourceEntry } from "../src/content/model/types.ts";
import { entryPath } from "../site/routes.ts";
import { readTermOrder, runTermRegistry, termIdArgument, termsDirectory } from "./lib/term-cli.ts";
import { termVisualIssues } from "./lib/term-visual-contract.ts";

async function validateTerm(id: string) {
  const termDir = path.join(termsDirectory, id);
  if (!fs.lstatSync(termDir, { throwIfNoEntry: false })?.isDirectory()) {
    throw new Error(`Expected a term directory at src/content/terms/${id}`);
  }
  const indexPath = path.join(termDir, "index.ts");
  if (!fs.lstatSync(indexPath, { throwIfNoEntry: false })?.isFile()) {
    throw new Error(`Expected a term file at src/content/terms/${id}/index.ts`);
  }
  if (readTermOrder().filter((value) => value === id).length !== 1) {
    throw new Error(`src/content/term-order.json must contain exactly one entry for ${id}`);
  }

  const { default: source } = (await import(pathToFileURL(indexPath).href)) as {
    default?: CatalogSourceEntry;
  };
  if (source?.id !== id) {
    throw new Error(`src/content/terms/${id}/index.ts must export a term with id "${id}"`);
  }
  if (!source.demo?.trim()) {
    throw new Error(`${id}: demo is empty. Complete the term draft before running validation.`);
  }

  runTermRegistry({ check: true });
  const [{ getEntry, listEntries, MOCK_SCENES }, { searchCatalog }, { createLessonDetail }] =
    await Promise.all([
      import("../site/catalog/index.ts"),
      import("../site/search.ts"),
      import("../site/catalog/agent-contract.ts"),
    ]);

  const visualIssues = termVisualIssues(source, MOCK_SCENES);
  if (visualIssues.length) throw new Error(visualIssues.join("\n"));

  const siteUrl = "https://example.com";
  for (const locale of ["zh", "en"] as const) {
    const entry = getEntry(id, locale);
    if (!entry) throw new Error(`${locale}: Catalog cannot resolve ${id}`);

    const entries = listEntries({ locale });
    if (entries.filter((item) => item.id === id).length !== 1) {
      throw new Error(`${locale}: Catalog list must contain exactly one entry for ${id}`);
    }
    const results = searchCatalog({ query: entry.name, entries, limit: entries.length });
    if (!results.some((result) => result.entry.id === id)) {
      throw new Error(`${locale}: Catalog search cannot find ${id} by name "${entry.name}"`);
    }
    const lesson = createLessonDetail(id, { siteUrl, locale });
    if (lesson?.id !== id || lesson.url !== `${siteUrl}${entryPath(id, locale)}`) {
      throw new Error(`${locale}: Agent API lesson has a missing or incorrect ID or URL for ${id}`);
    }
  }

  console.log(
    `[validate:term] Verified ${id} in the registry, visual contract, and Chinese and English lists, search, and Agent lessons.`,
  );
}

try {
  await validateTerm(termIdArgument("validate:term", process.argv.slice(2)));
} catch (error) {
  console.error(`[validate:term] ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
