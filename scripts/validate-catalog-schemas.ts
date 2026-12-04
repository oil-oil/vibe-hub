import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  createAgentManifest,
  createJourneyDetail,
  createLessonDetail,
  searchJourneys,
  searchLessons,
} from "../site/catalog/agent-contract.ts";
import { agentError, agentResponse } from "../app/api/agent/v1/http.ts";
import { CAT_ORDER, MACRO_GROUPS } from "../site/catalog/config.ts";
import { DETAIL_ENTRY_REVISIONS, LIST_ENTRIES } from "../site/catalog/generated/list-entries.ts";
import { catalogEntries } from "../site/catalog/index.ts";
import {
  AgentErrorEnvelopeSchema,
  AgentJourneySchema,
  AgentJourneySearchDataSchema,
  AgentLessonSchema,
  AgentLessonSearchDataSchema,
  AgentManifestSchema,
  CatalogListItemSchema,
  CatalogSourceEntrySchema,
  CatalogSourceEntriesSchema,
  DetailPayloadSchema,
  LocalizedEntrySchema,
  ResolvedCatalogEntrySchema,
  createAgentSuccessEnvelopeSchema,
} from "../src/content/model/schemas.ts";
import { CATEGORY_IDS, MACRO_IDS } from "../src/content/model/types.ts";
import { getEntry, listEntries } from "../site/catalog/index.ts";
import { listJourneys } from "../site/catalog/journeys.ts";
import type { ZodType } from "zod";
import type { Locale } from "../src/content/model/types.ts";

const root = path.dirname(fileURLToPath(import.meta.url));
const detailDir = path.join(root, "../public/catalog/details");
const siteUrl = "https://vibehub.example";
const locales: readonly Locale[] = ["zh", "en"];

function validate<T>(schema: ZodType<T>, value: unknown, label: string): T {
  const result = schema.safeParse(value);
  if (result.success) return result.data;
  const detail = result.error.issues
    .slice(0, 20)
    .map(
      (issue: { path: readonly PropertyKey[]; message: string }) =>
        `${issue.path.join(".") || "<root>"}: ${issue.message}`,
    )
    .join("\n");
  throw new Error(`${label} failed schema validation:\n${detail}`);
}

function assertEqual(actual: unknown, expected: unknown, label: string): void {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(
      `${label} drifted.\nExpected: ${JSON.stringify(expected)}\nActual: ${JSON.stringify(actual)}`,
    );
  }
}

function assertRejected(schema: ZodType<unknown>, value: unknown, label: string): void {
  if (schema.safeParse(value).success) {
    throw new Error(`${label} unexpectedly passed schema validation.`);
  }
}

assertEqual(
  MACRO_GROUPS.map((group) => group.id),
  MACRO_IDS,
  "Catalog macro ids",
);
assertEqual(CAT_ORDER, CATEGORY_IDS, "Catalog category ids");

validate(CatalogSourceEntriesSchema, catalogEntries, "Catalog source entries");

for (const entry of catalogEntries) {
  const expectedKind =
    entry.detailTemplate === "flow" ? "flow" : entry.detailKind ? "concept" : "component";
  const resolved = getEntry(entry.id, "zh");
  if (resolved?.kind !== expectedKind) {
    throw new Error(
      `Resolved entry ${entry.id} has kind ${String(resolved?.kind)}, expected ${expectedKind}.`,
    );
  }
  validate(ResolvedCatalogEntrySchema, resolved, `Resolved entry ${entry.id}`);
  for (const locale of locales) {
    validate(
      LocalizedEntrySchema,
      getEntry(entry.id, locale),
      `Localized entry ${locale}/${entry.id}`,
    );
  }
}

for (const locale of locales) {
  const listedEntries = listEntries({ locale });
  if (listedEntries.length !== catalogEntries.length) {
    throw new Error(`Catalog list ${locale} changed entry count.`);
  }
  for (const entry of listedEntries) {
    if (!entry.kind) throw new Error(`Catalog list ${locale} has an entry missing kind.`);
    validate(LocalizedEntrySchema, entry, `Catalog list entry ${locale}/${entry.id}`);
  }
}

const practiceEntry = catalogEntries.find(
  (entry) =>
    "lessonPractice" in entry &&
    Boolean((entry as { lessonPractice?: { en?: unknown } }).lessonPractice?.en),
);
if (!practiceEntry) {
  throw new Error("English lesson practice validation fixture is missing.");
}
assertRejected(
  CatalogSourceEntrySchema,
  {
    ...practiceEntry,
    lessonPractice: {
      ...(practiceEntry as { lessonPractice: { en: object } }).lessonPractice,
      en: {
        ...(practiceEntry as { lessonPractice: { en: object } }).lessonPractice.en,
        options: "not-an-array",
      },
    },
  },
  "Malformed English lesson practice",
);

for (const entry of LIST_ENTRIES) {
  validate(CatalogListItemSchema, entry, `Catalog list item ${entry.id}`);
}

const detailFiles = fs
  .readdirSync(detailDir)
  .filter((filename) => filename.endsWith(".json"))
  .sort();

assertEqual(
  detailFiles.map((filename) => filename.slice(0, -5)).sort(),
  Object.keys(DETAIL_ENTRY_REVISIONS).sort(),
  "Catalog detail payload ids",
);

for (const filename of detailFiles) {
  const id = filename.slice(0, -5);
  const payload = JSON.parse(fs.readFileSync(path.join(detailDir, filename), "utf8"));
  const parsed = validate(DetailPayloadSchema, payload, `Catalog detail payload ${id}`);
  if (parsed.__entryId !== id) {
    throw new Error(`Catalog detail payload ${id} declared entry id ${parsed.__entryId}.`);
  }
  if (parsed.__revision !== (DETAIL_ENTRY_REVISIONS as Readonly<Record<string, string>>)[id]) {
    throw new Error(`Catalog detail payload ${id} has a stale revision.`);
  }
}

assertRejected(
  DetailPayloadSchema,
  {
    __formatVersion: 2,
    __revision: "fixture",
    __entryId: "fixture",
    entry: { typo: true },
  },
  "Unknown-only catalog detail patch",
);
assertRejected(
  DetailPayloadSchema,
  {
    __formatVersion: 2,
    __revision: "fixture",
    __entryId: "fixture",
    entry: { usageMocks: 42 },
  },
  "Malformed usage mock map",
);

for (const locale of locales) {
  validate(AgentManifestSchema, createAgentManifest(siteUrl, locale), `Agent manifest ${locale}`);

  const lessonResults = searchLessons({
    siteUrl,
    locale,
    limit: 20,
  });
  validate(
    AgentLessonSearchDataSchema,
    {
      locale,
      query: "",
      category: null,
      count: lessonResults.length,
      results: lessonResults,
    },
    `Agent lesson search ${locale}`,
  );

  const journeyResults = searchJourneys({ locale, limit: 20 });
  validate(
    AgentJourneySearchDataSchema,
    {
      locale,
      query: "",
      count: journeyResults.length,
      results: journeyResults,
    },
    `Agent journey search ${locale}`,
  );

  for (const entry of listEntries({ locale })) {
    validate(
      AgentLessonSchema,
      createLessonDetail(entry.id, { siteUrl, locale }),
      `Agent lesson ${locale}/${entry.id}`,
    );
  }

  for (const journey of listJourneys(locale)) {
    validate(
      AgentJourneySchema,
      createJourneyDetail(journey.id, { siteUrl, locale }),
      `Agent journey ${locale}/${journey.id}`,
    );
  }
}

const manifestEnvelope = agentResponse(createAgentManifest(siteUrl));
validate(
  createAgentSuccessEnvelopeSchema(AgentManifestSchema),
  await manifestEnvelope.json(),
  "Agent success envelope",
);

const errorEnvelope = agentError("schema_validation", "Schema validation fixture.");
validate(AgentErrorEnvelopeSchema, await errorEnvelope.json(), "Agent error envelope");

console.log(
  `Catalog schemas valid: ${catalogEntries.length} entries, ${detailFiles.length} detail payloads, ${listJourneys().length} Journeys.`,
);
