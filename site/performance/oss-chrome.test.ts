import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { runInNewContext } from "node:vm";
import { parsePositiveInteger } from "../site-config.ts";
import {
  fetchGithubStarCount,
  formatStarCount,
  OSS_BANNER_INIT_SCRIPT,
  OSS_BANNER_STORAGE_KEY,
  parseGithubRepoSlug,
  resetGithubStarCacheForTests,
} from "../features/shell/github-stars.ts";

function installStorageFixture(t: TestContext, blocked = false) {
  const store = new Map<string, string>();
  const storage = {
    getItem(key: string) {
      if (blocked) throw new Error("Storage blocked");
      return store.get(key) ?? null;
    },
    setItem(key: string, value: string) {
      if (blocked) throw new Error("Storage blocked");
      store.set(key, value);
    },
    removeItem(key: string) {
      if (blocked) throw new Error("Storage blocked");
      store.delete(key);
    },
    clear() {
      if (blocked) throw new Error("Storage blocked");
      store.clear();
    },
    key: () => null,
    get length() {
      return store.size;
    },
  };
  for (const name of ["localStorage", "sessionStorage"] as const) {
    const original = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, writable: true, value: storage });
    t.after(() => {
      if (original) Object.defineProperty(globalThis, name, original);
      else Reflect.deleteProperty(globalThis, name);
    });
  }
  t.after(() => resetGithubStarCacheForTests());
  resetGithubStarCacheForTests();
  return { store, storage };
}

test("parseGithubRepoSlug resolves GitHub owner/repo and rejects non-GitHub URLs", () => {
  assert.equal(parseGithubRepoSlug("https://github.com/oil-oil/vibe-hub"), "oil-oil/vibe-hub");
  assert.equal(parseGithubRepoSlug("https://github.com/acme/custom-hub/"), "acme/custom-hub");
  assert.equal(parseGithubRepoSlug("https://www.github.com/acme/repo.git"), "acme/repo");
  assert.equal(parseGithubRepoSlug("https://gitlab.com/acme/repo"), null);
  assert.equal(parseGithubRepoSlug("https://github.com/oil-oil"), null);
  assert.equal(parseGithubRepoSlug("https://github.com/oil-oil/vibe-hub/issues"), null);
  assert.equal(parseGithubRepoSlug("not-a-url"), null);
});

test("formatStarCount formats integers compactly without trailing .0", () => {
  assert.equal(formatStarCount(1), "1");
  assert.equal(formatStarCount(42), "42");
  assert.equal(formatStarCount(999), "999");
  assert.equal(formatStarCount(1000), "1k");
  assert.equal(formatStarCount(1240), "1.2k");
  assert.equal(formatStarCount(12890), "12.9k");
  assert.equal(formatStarCount(125400), "125k");
});

test("parsePositiveInteger accepts positive integers and rejects zero or invalid input", () => {
  assert.equal(parsePositiveInteger(undefined), null);
  assert.equal(parsePositiveInteger(""), null);
  assert.equal(parsePositiveInteger("0"), null);
  assert.equal(parsePositiveInteger("-5"), null);
  assert.equal(parsePositiveInteger("12.5"), null);
  assert.equal(parsePositiveInteger(" 428 "), 428);
});

test("fetchGithubStarCount caches fresh responses and falls back cleanly on rate limit", async (t) => {
  const { store } = installStorageFixture(t);
  let now = 1_000_000;
  let calls = 0;

  const okFetcher = (async () => {
    calls += 1;
    return new Response(JSON.stringify({ stargazers_count: 128 }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;

  const first = await fetchGithubStarCount("oil-oil/vibe-hub", {
    fetcher: okFetcher,
    now: () => now,
  });
  assert.equal(first, 128);
  assert.equal(calls, 1);
  assert.ok(store.has("vibehub-github-stars-v1:oil-oil/vibe-hub"));

  // Within TTL: served from cache without calling fetch.
  now += 10 * 60 * 1000;
  const cached = await fetchGithubStarCount("oil-oil/vibe-hub", {
    fetcher: okFetcher,
    now: () => now,
  });
  assert.equal(cached, 128);
  assert.equal(calls, 1);

  // After TTL expires, rate-limit response keeps stale cached value instead of failing.
  now += 25 * 60 * 1000;
  const rateLimitedFetcher = (async () => {
    calls += 1;
    return new Response(JSON.stringify({ message: "API rate limit exceeded" }), { status: 403 });
  }) as typeof fetch;
  const staleFallback = await fetchGithubStarCount("oil-oil/vibe-hub", {
    fetcher: rateLimitedFetcher,
    now: () => now,
  });
  assert.equal(staleFallback, 128);
  assert.equal(calls, 2);
});

test("fetchGithubStarCount degrades to null on uncached network failure and blocked storage", async (t) => {
  installStorageFixture(t, true);
  const failingFetcher = (async () => {
    throw new Error("network down");
  }) as typeof fetch;

  const result = await fetchGithubStarCount("oil-oil/vibe-hub", { fetcher: failingFetcher });
  assert.equal(result, null);
});

test("OSS_BANNER_INIT_SCRIPT marks dismissed banner before paint and tolerates blocked storage", () => {
  for (const [saved, blocked, expected] of [
    ["1", false, "1"],
    ["0", false, undefined],
    [null, false, undefined],
    ["1", true, undefined],
  ] as const) {
    const document = { documentElement: { dataset: {} as Record<string, string> } };
    const localStorage = {
      getItem: (key: string) => {
        if (blocked) throw new Error("blocked");
        assert.equal(key, OSS_BANNER_STORAGE_KEY);
        return saved;
      },
    };
    runInNewContext(OSS_BANNER_INIT_SCRIPT, { document, localStorage });
    assert.equal(document.documentElement.dataset.ossBannerDismissed, expected);
  }
});
