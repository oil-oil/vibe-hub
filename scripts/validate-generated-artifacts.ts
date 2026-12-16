import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { fileURLToPath } from "node:url";
import { ZodError } from "zod";
import {
  GENERATED_TERM_IDS,
  GENERATED_TERMS,
  TERM_ORDER,
} from "../src/content/generated-registry.ts";
import { buildCatalog } from "../site/catalog/build-catalog.ts";
import {
  DETAIL_ENTRY_REVISIONS,
  DETAIL_PAYLOAD_REVISION,
  LIST_ENTRIES,
} from "../site/catalog/generated/list-entries.ts";
import { ROUTE_ENTRY_IDS } from "../site/catalog/generated/route-ids.ts";
import { catalogEntries, MOCK_SCENES } from "../site/catalog/index.ts";
import { createCatalog } from "../site/catalog/registry.ts";
import { usageMocksForEntry } from "../site/catalog/usage-mocks.ts";
import { defineTerm } from "../src/content/define-term.ts";
import type { CatalogSourceEntry, Locale } from "../src/content/model/types.ts";
import {
  DETAIL_ONLY_KEYS,
  DETAIL_PAYLOAD_FORMAT_VERSION,
  EN_LIST_KEYS,
} from "../src/content/model/payload.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const detailDir = path.join(root, "public/catalog/details");
type SplitEntry = Record<string, unknown> & { id: string; en?: Record<string, unknown> };
type DetailMap = Record<string, Record<string, unknown>>;

function assertEqual(actual: unknown, expected: unknown, label: string): void {
  if (!isDeepStrictEqual(actual, expected)) {
    throw new Error(`${label} does not match the generated artifact contract`);
  }
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function splitEntry(entry: SplitEntry): { list: SplitEntry; detail: Record<string, unknown> } {
  const list = clone(entry);
  const detail: Record<string, unknown> = {};
  // Search ranks the outcome. The full learning goal belongs to the detail payload.
  if (list.learning) {
    detail.learning = list.learning;
    list.searchOutcome = (list.learning as { outcome: string }).outcome;
    delete list.learning;
  }

  for (const key of DETAIL_ONLY_KEYS) {
    if (list[key] === undefined) continue;
    detail[key] = list[key];
    delete list[key];
  }

  if (list.en && typeof list.en === "object") {
    const enList: Record<string, unknown> = {};
    const enDetail: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(list.en)) {
      if (EN_LIST_KEYS.has(key)) enList[key] = value;
      else enDetail[key] = value;
    }
    if (Object.keys(enList).length) list.en = enList;
    else delete list.en;
    if (Object.keys(enDetail).length) detail.en = enDetail;
  }

  return { list, detail };
}

function joinEntry(
  listEntry: SplitEntry | undefined,
  detailEntry: Record<string, unknown>,
): SplitEntry {
  if (!listEntry) throw new Error("Missing list payload entry");
  const list = clone(listEntry);
  delete list.searchOutcome;
  const detail = clone(detailEntry);
  delete detail.usageMocks;
  const localized = { ...(list.en || {}), ...(detail.en || {}) };
  const entry = { ...list, ...detail };
  if (Object.keys(localized).length) entry.en = localized;
  else delete entry.en;
  return entry;
}

const sourceSnapshot = structuredClone(GENERATED_TERMS);
const builtEntries = buildCatalog(GENERATED_TERMS) as unknown as CatalogSourceEntry[];
assertEqual(GENERATED_TERMS, sourceSnapshot, "Generated term entries");
assertEqual(builtEntries, catalogEntries, "Catalog entry point");
const firstBuiltEntry = builtEntries[0];
if (!firstBuiltEntry) throw new Error("Catalog has no entries");
assertEqual(defineTerm(firstBuiltEntry), firstBuiltEntry, "defineTerm output");

try {
  defineTerm({ ...firstBuiltEntry, id: "" });
  throw new Error("defineTerm accepted an empty id");
} catch (error) {
  if (!(error instanceof ZodError) || !error.issues.some((issue) => issue.path[0] === "id")) {
    throw error;
  }
}

if (builtEntries === (GENERATED_TERMS as unknown) || builtEntries[0] === GENERATED_TERMS[0]) {
  throw new Error("buildCatalog must return data independent from its input objects");
}

const firstGeneratedTerm = GENERATED_TERMS[0];
if (!firstGeneratedTerm) throw new Error("Generated registry has no entries");
const duplicateFixture = [...GENERATED_TERMS, structuredClone(firstGeneratedTerm)];
try {
  buildCatalog(duplicateFixture);
  throw new Error("buildCatalog accepted duplicate ids");
} catch (error) {
  if (!(error instanceof Error) || !error.message.includes("Duplicate catalog id")) throw error;
}

assertEqual(
  builtEntries.map((entry) => entry.id),
  ROUTE_ENTRY_IDS,
  "Route id order",
);
assertEqual(TERM_ORDER, ROUTE_ENTRY_IDS, "Canonical term order");
assertEqual(
  GENERATED_TERMS.map((entry) => entry.id),
  GENERATED_TERM_IDS,
  "Generated term directory ids",
);
assertEqual(GENERATED_TERM_IDS, TERM_ORDER, "All ordered terms are migrated");

const expectedListEntries: SplitEntry[] = [];
const detailById: DetailMap = {};
const artifactEntries: SplitEntry[] = [];
for (const sourceEntry of builtEntries) {
  const entry = sourceEntry as unknown as SplitEntry;
  const { list, detail } = splitEntry(entry);
  const usageMocks = usageMocksForEntry(entry, MOCK_SCENES);
  if (usageMocks) detail.usageMocks = usageMocks;
  expectedListEntries.push(list);
  if (Object.keys(detail).length) detailById[entry.id] = detail;

  const payload = JSON.parse(fs.readFileSync(path.join(detailDir, `${entry.id}.json`), "utf8"));
  artifactEntries.push(joinEntry(LIST_ENTRIES[artifactEntries.length], payload.entry));
  const revision = createHash("sha256")
    .update(`v${DETAIL_PAYLOAD_FORMAT_VERSION}:${entry.id}:${JSON.stringify(detail)}`)
    .digest("hex")
    .slice(0, 16);
  assertEqual(payload.entry, detail, `${entry.id} detail payload`);
  assertEqual(payload.__entryId, entry.id, `${entry.id} detail entry id`);
  assertEqual(payload.__formatVersion, DETAIL_PAYLOAD_FORMAT_VERSION, `${entry.id} detail format`);
  assertEqual(payload.__revision, revision, `${entry.id} detail revision`);
  assertEqual(
    (DETAIL_ENTRY_REVISIONS as Readonly<Record<string, string>>)[entry.id],
    revision,
    `${entry.id} revision manifest`,
  );
}

assertEqual(expectedListEntries, LIST_ENTRIES, "List payload");
assertEqual(clone(builtEntries), artifactEntries, "Committed catalog artifact baseline");

const baselineCatalog = createCatalog(artifactEntries);
const rebuiltCatalog = createCatalog(builtEntries);
for (const locale of ["zh", "en"] as const satisfies readonly Locale[]) {
  assertEqual(
    clone(rebuiltCatalog.listEntries({ locale })),
    clone(baselineCatalog.listEntries({ locale })),
    `${locale} catalog`,
  );
}

const expectedDetailIds = Object.keys(detailById).sort();
assertEqual(
  Object.keys(DETAIL_ENTRY_REVISIONS).sort(),
  expectedDetailIds,
  "Detail revision id set",
);
assertEqual(
  fs
    .readdirSync(detailDir)
    .filter((filename) => filename.endsWith(".json"))
    .map((filename) => filename.slice(0, -5))
    .sort(),
  expectedDetailIds,
  "Detail payload file set",
);

const aggregateRevision = createHash("sha256")
  .update(`v${DETAIL_PAYLOAD_FORMAT_VERSION}:${JSON.stringify(detailById)}`)
  .digest("hex")
  .slice(0, 16);
assertEqual(aggregateRevision, DETAIL_PAYLOAD_REVISION, "Aggregate detail revision");
assertEqual(
  JSON.parse(fs.readFileSync(path.join(root, "public/catalog/details.json"), "utf8")),
  {
    __formatVersion: DETAIL_PAYLOAD_FORMAT_VERSION,
    __revision: aggregateRevision,
    ...detailById,
  },
  "Rolling-deployment aggregate payload",
);

console.log(
  `Generated artifacts valid: ${builtEntries.length} source entries, zh/en catalogs, list/detail payloads, revisions, and route order.`,
);
