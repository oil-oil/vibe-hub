import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DETAIL_ENTRY_REVISIONS, LIST_ENTRIES } from "../site/catalog/generated/list-entries.ts";
import { renderMock } from "../site/catalog/mocks.ts";

const root = path.dirname(fileURLToPath(import.meta.url));
const focusRevision = DETAIL_ENTRY_REVISIONS.focus;
const aggregatePayload = JSON.parse(
  fs.readFileSync(path.join(root, "../public/catalog/details.json"), "utf8"),
);
const detailPayload = JSON.parse(
  fs.readFileSync(path.join(root, "../public/catalog/details/focus.json"), "utf8"),
);
const incompatiblePayload = {
  ...detailPayload,
  __formatVersion: detailPayload.__formatVersion + 1,
  __entryId: "link",
};
const originalFetch = globalThis.fetch;
type PayloadEntry = Record<string, unknown> & {
  use?: readonly { m?: string }[];
  dont?: readonly { m?: string }[];
  usageMocks?: Record<string, string>;
};
const requests: { url: string; cache: RequestCache | undefined }[] = [];
let focusAttempt = 0;

assert.ok(
  LIST_ENTRIES.every((entry) => !("usageMocks" in entry)),
  "usage mini-mocks must stay out of the list payload",
);

let usageMockReferenceCount = 0;
for (const [id, value] of Object.entries(aggregatePayload as Record<string, unknown>)) {
  const entry = value as PayloadEntry;
  if (id.startsWith("__") || !entry || typeof entry !== "object") continue;
  for (const item of [...(entry.use || []), ...(entry.dont || [])]) {
    if (!item?.m) continue;
    usageMockReferenceCount += 1;
    assert.ok(
      entry.usageMocks?.[item.m],
      `${id}.${item.m} must be included in its entry detail payload`,
    );
  }
}

assert.ok(usageMockReferenceCount > 0, "detail payloads must contain usage mini-mock references");
assert.match(
  renderMock(
    "html-reading",
    false,
    "",
    "zh",
    (aggregatePayload as Record<string, PayloadEntry>).html?.usageMocks?.["html-reading"] ?? "",
  ),
  /class="mk(?:\s|")/,
  "a client-only renderer must render an entry-local usage mini-mock",
);

globalThis.fetch = async (url: URL | RequestInfo, options?: RequestInit): Promise<Response> => {
  requests.push({ url: String(url), cache: options?.cache });
  if (String(url).includes("/focus.json")) {
    focusAttempt += 1;
    if (focusAttempt === 1) throw new Error("simulated transient failure");
    return new Response(
      JSON.stringify({ ...detailPayload, __revision: "new-deployment-revision" }),
      { status: 200 },
    );
  }
  return new Response(JSON.stringify(incompatiblePayload), { status: 200 });
};

try {
  const clientCatalog = (await import(
    `../site/catalog/client-catalog.ts?retry-validation=${Date.now()}`
  )) as typeof import("../site/catalog/client-catalog.ts");
  const {
    CLIENT_ENTRIES,
    ensureClientEntryDetail,
    getServerSnapshot,
    getSnapshot,
    seedClientEntryDetail,
    subscribe,
  } = clientCatalog;

  const sourceButton = LIST_ENTRIES.find((entry) => entry.id === "button");
  const sourceFocus = LIST_ENTRIES.find((entry) => entry.id === "focus");
  assert.ok(sourceButton && sourceFocus, "validation entries must exist");
  const sourceButtonBefore = structuredClone(sourceButton);
  const sourceFocusBefore = structuredClone(sourceFocus);
  const initialSnapshot = getSnapshot();
  const initialEntries = initialSnapshot.entries;
  const initialButton = initialEntries.find((entry) => entry.id === "button");
  const initialFocus = initialEntries.find((entry) => entry.id === "focus");
  assert.ok(initialButton && initialFocus, "initial client entries must exist");
  assert.strictEqual(
    getServerSnapshot(),
    initialSnapshot,
    "the server snapshot must be a stable initial reference",
  );

  let publishedSnapshots = 0;
  const unsubscribe = subscribe(() => {
    publishedSnapshots += 1;
  });
  const serverSeed = Object.freeze({
    id: "button",
    scenes: Object.freeze(["server-rendered detail"]),
  });
  const seededButton = seedClientEntryDetail(serverSeed);
  const seededSnapshot = getSnapshot();
  assert.ok(seededButton, "a known server entry must seed successfully");
  assert.notStrictEqual(seededSnapshot, initialSnapshot, "seeding must publish a new snapshot");
  assert.notStrictEqual(
    seededSnapshot.entries,
    initialEntries,
    "seeding must publish a new entries array",
  );
  assert.notStrictEqual(seededButton, initialButton, "seeding must publish a new entry object");
  assert.strictEqual(
    seededSnapshot.entries.find((entry) => entry.id === "focus"),
    initialFocus,
    "seeding one entry must retain untouched entry references",
  );
  assert.deepEqual(
    CLIENT_ENTRIES.find((entry) => entry.id === "button"),
    initialButton,
    "the static compatibility list must not receive seeded details",
  );
  assert.deepEqual(
    sourceButton,
    sourceButtonBefore,
    "seeding must not mutate the generated source entry",
  );
  await ensureClientEntryDetail("button");
  assert.equal(
    requests.length,
    0,
    "a statically rendered detail must reuse its server entry without fetching JSON",
  );
  assert.strictEqual(
    getSnapshot(),
    seededSnapshot,
    "ensuring an already-seeded entry must not republish",
  );

  const failedSnapshot = getSnapshot();
  const failedLoads = await Promise.allSettled([
    ensureClientEntryDetail("focus"),
    ensureClientEntryDetail("focus"),
  ]);
  assert.ok(
    failedLoads.every(
      (result) =>
        result.status === "rejected" &&
        result.reason instanceof Error &&
        /simulated transient failure/.test(result.reason.message),
    ),
    "deduped callers must receive the same transient failure",
  );
  assert.equal(focusAttempt, 1, "concurrent detail loads must share one request");
  assert.strictEqual(
    getSnapshot(),
    failedSnapshot,
    "a failed request must not publish or mutate catalog state",
  );

  const [hydratedFocusA, hydratedFocusB] = await Promise.all([
    ensureClientEntryDetail("focus"),
    ensureClientEntryDetail("focus"),
  ]);
  const hydratedSnapshot = getSnapshot();

  assert.equal(focusAttempt, 2, "detail fetch should retry after a transient failure");
  assert.strictEqual(
    hydratedFocusA,
    hydratedFocusB,
    "deduped successful callers must resolve to the same published entry",
  );
  assert.notStrictEqual(
    hydratedSnapshot,
    failedSnapshot,
    "successful hydration must publish a new snapshot",
  );
  assert.notStrictEqual(
    hydratedSnapshot.entries,
    failedSnapshot.entries,
    "successful hydration must publish a new entries array",
  );
  assert.notStrictEqual(
    hydratedFocusA,
    initialFocus,
    "successful hydration must publish a new entry object",
  );
  assert.equal(
    publishedSnapshots,
    2,
    "one seed and one successful hydration must each publish exactly once",
  );
  assert.ok(
    requests
      .slice(0, 2)
      .every(
        ({ url }) =>
          url.includes("/catalog/details/focus.json") && url.includes(`v=${focusRevision}`),
      ),
    "every detail request should carry the matching payload revision",
  );
  assert.deepEqual(
    requests.map(({ cache }) => cache),
    ["force-cache", "reload"],
    "retry should bypass a stale browser cache",
  );
  assert.ok(
    hydratedSnapshot.entries.find((entry) => entry.id === "focus")?.scenes?.length,
    "retry should hydrate the Focus detail fields",
  );
  assert.equal(
    CLIENT_ENTRIES.find((entry) => entry.id === "focus")?.scenes,
    undefined,
    "hydration must not mutate the static compatibility list",
  );
  const beforeIncompatiblePayload = getSnapshot();
  await assert.rejects(
    ensureClientEntryDetail("link"),
    /Incompatible catalog detail payload/,
    "a different payload format must fail instead of corrupting client state",
  );
  assert.strictEqual(
    getSnapshot(),
    beforeIncompatiblePayload,
    "an incompatible payload must not publish catalog state",
  );
  assert.equal(
    requests.filter(({ url }) => url.includes("/focus.json")).length,
    2,
    "loading Focus must not request any other entry payload",
  );
  assert.deepEqual(sourceButton, sourceButtonBefore, "generated Button data must remain unchanged");
  assert.deepEqual(sourceFocus, sourceFocusBefore, "generated Focus data must remain unchanged");
  unsubscribe();

  console.log(
    `Immutable client catalog snapshots, request dedupe/retry, rolling-deployment compatibility, format validation, and ${usageMockReferenceCount} entry-local usage mini-mock references passed.`,
  );
} finally {
  globalThis.fetch = originalFetch;
}
