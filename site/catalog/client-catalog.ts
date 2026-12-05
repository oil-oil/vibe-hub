/**
 * Client-side catalog: list payload is static; detail fields load via fetch.
 * Hydrated details are published through an immutable external-store snapshot.
 */
import { DETAIL_ENTRY_REVISIONS, LIST_ENTRIES } from "./generated/list-entries.ts";
import { DETAIL_PAYLOAD_FORMAT_VERSION } from "../../src/content/model/payload.ts";
import type { CatalogDetail, CatalogListItem } from "../../src/content/model/types.ts";

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Lightweight runtime envelope guard for build-validated static detail JSON.
 * Full Zod schema validation runs at build/CI time (`validate:schemas` + `validate:artifacts`);
 * avoiding a runtime Zod import eliminates a ~91 kB serial waterfall on the first card click.
 */
function parseClientDetailPayload(payload: unknown, expectedId: string): CatalogDetail | null {
  if (!isPlainRecord(payload)) return null;
  if (payload.__formatVersion !== DETAIL_PAYLOAD_FORMAT_VERSION) return null;
  if (typeof payload.__revision !== "string" || payload.__revision.trim().length === 0) return null;
  if (payload.__entryId !== expectedId) return null;
  const entry = payload.entry;
  if (!isPlainRecord(entry) || Object.keys(entry).length === 0) return null;
  if (entry.en !== undefined && !isPlainRecord(entry.en)) return null;
  if (entry.usageMocks !== undefined && !isPlainRecord(entry.usageMocks)) return null;
  return entry as CatalogDetail;
}

export type ClientCatalogEntry = Readonly<
  Omit<CatalogListItem & CatalogDetail, "en"> & {
    readonly en: NonNullable<CatalogListItem["en"]> & NonNullable<CatalogDetail["en"]>;
  }
>;

export interface ClientCatalogSnapshot {
  readonly entries: readonly ClientCatalogEntry[];
}

type ClientCatalogListener = () => void;
type ClientCatalogSeed = Readonly<{ id: string }> & Partial<ClientCatalogEntry>;

function freezeEntry(entry: ClientCatalogEntry): ClientCatalogEntry {
  return Object.freeze(entry);
}

const initialEntries = Object.freeze(
  LIST_ENTRIES.map((entry) =>
    freezeEntry({
      ...entry,
      en: Object.freeze({ ...entry.en }),
    } as ClientCatalogEntry),
  ),
);
const initialSnapshot: ClientCatalogSnapshot = Object.freeze({
  entries: initialEntries,
});

/**
 * Readonly compatibility export for static list consumers.
 * Hydrated detail updates are available only through the store snapshot.
 */
export const CLIENT_ENTRIES: readonly ClientCatalogEntry[] = initialEntries;

let snapshot = initialSnapshot;
const entriesById = new Map(initialEntries.map((entry) => [entry.id, entry]));
const initialEntriesById = new Map(initialEntries.map((entry) => [entry.id, entry]));
const listeners = new Set<ClientCatalogListener>();
const entryListeners = new Map<string, Set<ClientCatalogListener>>();
const detailFetchPromises = new Map<string, Promise<CatalogDetail>>();
const detailFetchAttempts = new Map<string, number>();
const hydratedEntryIds = new Set<string>();

export function subscribe(listener: ClientCatalogListener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/**
 * Subscribe only to hydration updates for a single entry ID so hydrating a
 * detail page never forces the catalog list to re-render or re-filter.
 */
export function subscribeClientEntry(
  id: string | null,
  listener: ClientCatalogListener,
): () => void {
  if (!id) return () => {};
  let bucket = entryListeners.get(id);
  if (!bucket) {
    bucket = new Set<ClientCatalogListener>();
    entryListeners.set(id, bucket);
  }
  bucket.add(listener);
  return () => {
    const currentBucket = entryListeners.get(id);
    if (!currentBucket) return;
    currentBucket.delete(listener);
    if (currentBucket.size === 0) entryListeners.delete(id);
  };
}

export function getServerClientEntry(id: string | null): ClientCatalogEntry | null {
  if (!id) return null;
  return initialEntriesById.get(id) ?? null;
}

export function isClientEntryHydrated(id: string | null | undefined): boolean {
  return Boolean(id && hydratedEntryIds.has(id));
}

export function getSnapshot(): ClientCatalogSnapshot {
  return snapshot;
}

export function getServerSnapshot(): ClientCatalogSnapshot {
  return initialSnapshot;
}

function publishEntry(
  id: string,
  patch: CatalogDetail | ClientCatalogSeed,
): ClientCatalogEntry | null {
  const index = snapshot.entries.findIndex((entry) => entry.id === id);
  if (index < 0) return null;

  const previousEntry = snapshot.entries[index];
  if (!previousEntry) return null;
  const { en, ...rest } = patch;
  const nextEntry = freezeEntry({
    ...previousEntry,
    ...rest,
    en: en ? Object.freeze({ ...previousEntry.en, ...en }) : previousEntry.en,
  } as ClientCatalogEntry);
  const nextEntries = [...snapshot.entries];
  nextEntries[index] = nextEntry;
  snapshot = Object.freeze({
    entries: Object.freeze(nextEntries),
  });
  entriesById.set(id, nextEntry);
  listeners.forEach((listener) => listener());
  entryListeners.get(id)?.forEach((listener) => listener());
  return nextEntry;
}

function fetchEntryDetailPayload(id: string): Promise<CatalogDetail> {
  const revision = (DETAIL_ENTRY_REVISIONS as Readonly<Record<string, string>>)[id];
  if (!revision) return Promise.reject(new Error(`Unknown catalog entry: ${id}`));

  const pendingRequest = detailFetchPromises.get(id);
  if (pendingRequest) return pendingRequest;

  const attempt = detailFetchAttempts.get(id) || 0;
  const url = `/catalog/details/${encodeURIComponent(id)}.json?v=${encodeURIComponent(revision)}`;
  const cache = attempt > 0 ? "reload" : "force-cache";
  detailFetchAttempts.set(id, attempt + 1);
  const request = fetch(url, {
    credentials: "same-origin",
    cache,
  })
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`Failed to load catalog details (${response.status})`);
      }
      const payload: unknown = await response.json();
      const entry = parseClientDetailPayload(payload, id);
      if (!entry) {
        throw new Error(`Incompatible catalog detail payload (${id})`);
      }
      /* A new deployment may answer an older bundle's cache-busted URL.
       * Compatible format versions intentionally roll forward across revisions. */
      return entry;
    })
    .catch((error: unknown) => {
      /* A transient request or deployment-edge failure must be retryable. */
      detailFetchPromises.delete(id);
      throw error;
    });
  detailFetchPromises.set(id, request);
  return request;
}

/** Prefetch one entry's detail JSON without blocking navigation. */
export function prefetchEntryDetail(id: string): Promise<void> {
  return fetchEntryDetailPayload(id).then(
    () => {},
    () => {},
  );
}

export async function ensureClientEntryDetail(id: string): Promise<ClientCatalogEntry | null> {
  const entry = getClientEntry(id);
  if (!entry) return null;
  if (hydratedEntryIds.has(id)) return entry;

  const patch = await fetchEntryDetailPayload(id);
  if (hydratedEntryIds.has(id)) return getClientEntry(id);
  const nextEntry = publishEntry(id, patch);
  if (nextEntry) hydratedEntryIds.add(id);
  return nextEntry;
}

export function getClientEntry(id: string): ClientCatalogEntry | null {
  return entriesById.get(id) ?? null;
}

export function hasClientEntry(id: string): boolean {
  return entriesById.has(id);
}

/** Reuse detail data already serialized into a statically rendered entry page. */
export function seedClientEntryDetail(
  serverEntry: ClientCatalogSeed | null | undefined,
): ClientCatalogEntry | null {
  if (!serverEntry || !getClientEntry(serverEntry.id)) return null;
  const nextEntry = publishEntry(serverEntry.id, serverEntry);
  if (nextEntry) hydratedEntryIds.add(nextEntry.id);
  return nextEntry;
}
