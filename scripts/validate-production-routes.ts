import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { createServer, type AddressInfo } from "node:net";
import type { ChildProcess } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DETAIL_ENTRY_REVISIONS, LIST_ENTRIES } from "../site/catalog/generated/list-entries.ts";
import { getCanonicalSiteOrigin, getRedirectAliasHost } from "../site/site-config.ts";

const root = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(root, "..");
const repoRequire = createRequire(import.meta.url);
const nextRequire = createRequire(repoRequire.resolve("next/package.json"));
const { loadEnvConfig } = nextRequire("@next/env") as {
  loadEnvConfig: (
    dir: string,
    dev?: boolean,
    log?: { info: (...args: unknown[]) => void; error: (...args: unknown[]) => void },
  ) => unknown;
};
loadEnvConfig(projectRoot, false, { info() {}, error: console.error });
const nextBin = path.join(projectRoot, "node_modules", "next", "dist", "bin", "next");
const distDir = process.env.NEXT_DIST_DIR || ".next";
const prerenderManifest = JSON.parse(
  fs.readFileSync(path.join(projectRoot, distDir, "prerender-manifest.json"), "utf8"),
);
const prerenderedRoutes = new Set(Object.keys(prerenderManifest.routes || {}));
const missingPrerenders = LIST_ENTRIES.flatMap((entry) =>
  ["zh", "en"]
    .map((locale) => `/${locale}/${entry.id}`)
    .filter((route) => !prerenderedRoutes.has(route)),
);
if (missingPrerenders.length) {
  throw new Error(
    `Localized entry routes were not statically generated:\n${missingPrerenders.slice(0, 20).join("\n")}`,
  );
}

const generatedRuntimeFiles = [
  "site/catalog/generated/list-entries.ts",
  "site/catalog/generated/route-ids.ts",
  "public/catalog/details/focus.json",
  "site/styles/generated-pack-manifest.ts",
  "site/styles/tabler-icons-subset.css",
];
const runtimeFileHashes = new Map(
  generatedRuntimeFiles.map((file) => {
    const bytes = fs.readFileSync(path.join(projectRoot, file));
    return [file, createHash("sha256").update(bytes).digest("hex")];
  }),
);

type RouteCase = { path: string; locale: "zh" | "en" };
const messageOf = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

function reservePort(): Promise<number> {
  return new Promise<number>((resolve, reject) => {
    const server = createServer();
    server.unref();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      server.close((error) => {
        if (error) reject(error);
        else if (address && typeof address !== "string") resolve((address as AddressInfo).port);
        else reject(new Error("Could not reserve a TCP port"));
      });
    });
  });
}

function wait(ms: number): Promise<void> {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

async function waitForServer(
  baseUrl: string,
  child: ChildProcess,
  readLogs: () => string,
): Promise<void> {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      throw new Error(`Production server exited early.\n${readLogs()}`);
    }
    try {
      const response = await fetch(baseUrl, { redirect: "manual" });
      if (response.status > 0) return;
    } catch {
      // Server is still starting.
    }
    await wait(120);
  }
  throw new Error(`Production server did not become ready.\n${readLogs()}`);
}

async function verifyRoute(baseUrl: string, { path: route, locale }: RouteCase): Promise<void> {
  const response = await fetch(`${baseUrl}${route}`);
  const html = await response.text();
  if (!response.ok || html.includes("Application error:")) {
    throw new Error(`${route} returned ${response.status}`);
  }
  const expectedLang = locale === "en" ? "en-US" : "zh-CN";
  if (!html.includes(`<html lang="${expectedLang}"`)) {
    throw new Error(`${route} did not render html lang=${expectedLang}`);
  }
}

function count(html: string, pattern: RegExp): number {
  return [...html.matchAll(pattern)].length;
}

async function verifySingletonMetadata(baseUrl: string, route: string): Promise<void> {
  const response = await fetch(`${baseUrl}${route}`);
  const html = await response.text();
  const checks: readonly [RegExp, string][] = [
    [/<title>/g, "title"],
    [/<meta name="description"/g, "description"],
    [/<link rel="canonical"/g, "canonical"],
    [/<link rel="alternate" hrefLang="zh-CN"/g, "hreflang zh-CN"],
    [/<link rel="alternate" hrefLang="en-US"/g, "hreflang en-US"],
    [/<link rel="alternate" hrefLang="x-default"/g, "hreflang x-default"],
    [/<meta property="og:title"/g, "og:title"],
    [/<meta property="og:description"/g, "og:description"],
    [/<meta property="og:url"/g, "og:url"],
    [/<meta name="twitter:title"/g, "twitter:title"],
    [/<meta name="twitter:description"/g, "twitter:description"],
    [/<script id="vibehub-page-jsonld" type="application\/ld\+json">/g, "page JSON-LD"],
  ];
  const duplicates = checks
    .filter(([pattern]) => count(html, pattern) !== 1)
    .map(([, label]) => label);
  const canonicalHrefs = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(
    (match) => match[1],
  );
  const canonicalPath = canonicalHrefs[0] ? new URL(canonicalHrefs[0], baseUrl).pathname : null;
  if (duplicates.length || canonicalPath !== route) {
    throw new Error(
      `${route} did not have one copy of: ${duplicates.join(", ") || "valid canonical"}`,
    );
  }
}

async function verifyStructuredData(
  baseUrl: string,
  route: string,
  expectedTypes: readonly string[],
): Promise<void> {
  const response = await fetch(`${baseUrl}${route}`);
  const html = await response.text();
  const match = html.match(
    /<script id="vibehub-page-jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/,
  );
  if (!match) throw new Error(`${route} did not render page JSON-LD`);
  const source = match[1];
  if (!source) throw new Error(`${route} rendered empty page JSON-LD`);
  const data: Record<string, unknown> = JSON.parse(source) as unknown as Record<string, unknown>;
  const nodes = Array.isArray(data["@graph"]) ? data["@graph"] : [data];
  const types = nodes
    .flatMap((node) => {
      const typedNode = node as Record<string, unknown>;
      const value = typedNode["@type"];
      return Array.isArray(value) ? value : [value];
    })
    .filter((type): type is string => typeof type === "string");
  const missing = expectedTypes.filter((type) => !types.includes(type));
  if (missing.length) {
    throw new Error(`${route} JSON-LD is missing: ${missing.join(", ")}`);
  }
}

async function verifyLocalizedNotFound(baseUrl: string, route: string): Promise<void> {
  const response = await fetch(`${baseUrl}${route}`);
  const html = await response.text();
  const robotsCount = count(html, /<meta name="robots" content="noindex"\/>/g);
  const canonicalHrefs = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map(
    (match) => match[1],
  );
  const hasExpectedCanonical =
    canonicalHrefs.length === 1 && new URL(canonicalHrefs[0] ?? "", baseUrl).pathname === route;
  if (
    response.status !== 404 ||
    !html.includes('<html lang="en-US"') ||
    !html.includes("We couldn’t find this page") ||
    !html.includes('href="/en"') ||
    !html.includes('href="/en/button"') ||
    robotsCount !== 1 ||
    !hasExpectedCanonical
  ) {
    throw new Error(`${route} did not return locale-correct, unique noindex 404 HTML`);
  }
}

async function verifyNoindexRoute(baseUrl: string, route: string): Promise<void> {
  const response = await fetch(`${baseUrl}${route}`);
  const html = await response.text();
  if (!response.ok || !/<meta name="robots" content="noindex, follow"\/?>/.test(html)) {
    throw new Error(`${route} did not return noindex, follow metadata`);
  }
}

const port = await reservePort();
const baseUrl = `http://127.0.0.1:${port}`;
const testIndexNowKey = process.env.INDEXNOW_KEY?.trim() || "vibehub-ci-test-indexnow-key";
/* 桌面封装（Electron）里 process.execPath 以 GUI 模式启动会立即退出，必须按 Node 运行子进程。 */
const childEnv: NodeJS.ProcessEnv = {
  ...process.env,
  INDEXNOW_KEY: testIndexNowKey,
  ...("electron" in process.versions ? { ELECTRON_RUN_AS_NODE: "1" } : {}),
};
const child = spawn(process.execPath, [nextBin, "start", "--port", String(port)], {
  cwd: projectRoot,
  env: childEnv,
  stdio: ["ignore", "pipe", "pipe"],
});

let logs = "";
const collectLogs = (chunk: Buffer): void => {
  logs = `${logs}${chunk}`.slice(-12_000);
};
child.stdout.on("data", collectLogs);
child.stderr.on("data", collectLogs);

async function runWithConcurrency<T>(
  items: readonly T[],
  concurrency: number,
  workerFn: (item: T) => Promise<void>,
): Promise<void> {
  let cursor = 0;
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (cursor < items.length) {
      const item = items[cursor];
      cursor += 1;
      if (item === undefined) break;
      await workerFn(item);
    }
  });
  await Promise.all(workers);
}

try {
  await waitForServer(baseUrl, child, () => logs);

  await runWithConcurrency(LIST_ENTRIES, 16, async (entry) => {
    const revision = DETAIL_ENTRY_REVISIONS[entry.id];
    const detailResponse = await fetch(
      `${baseUrl}/catalog/details/${encodeURIComponent(entry.id)}.json?v=${encodeURIComponent(revision)}`,
    );
    const detailPayload = await detailResponse.json();
    if (
      !detailResponse.ok ||
      detailPayload.__formatVersion !== 2 ||
      detailPayload.__entryId !== entry.id ||
      !detailPayload.entry
    ) {
      throw new Error(`Generated detail payload does not match ${entry.id}`);
    }
  });

  const routes: RouteCase[] = [
    { path: "/", locale: "zh" },
    { path: "/vibehub-skill", locale: "zh" },
    { path: "/vibehub-skill/lab", locale: "zh" },
    { path: "/favorites", locale: "zh" },
    { path: "/topics/ai", locale: "zh" },
    { path: "/en", locale: "en" },
    { path: "/en/topics/ai", locale: "en" },
    { path: "/en/vibehub-skill", locale: "en" },
    { path: "/en/vibehub-skill/lab", locale: "en" },
    { path: "/en/favorites", locale: "en" },
    ...LIST_ENTRIES.flatMap((entry): RouteCase[] => [
      { path: `/${entry.id}`, locale: "zh" },
      { path: `/en/${entry.id}`, locale: "en" },
    ]),
  ];
  const failures: string[] = [];
  await runWithConcurrency(routes, 8, async (route) => {
    try {
      await verifyRoute(baseUrl, route);
    } catch (error) {
      failures.push(messageOf(error));
    }
  });

  for (const route of ["/focus", "/drag", "/en/focus", "/en/vibehub-skill"]) {
    try {
      await verifySingletonMetadata(baseUrl, route);
    } catch (error) {
      failures.push(messageOf(error));
    }
  }

  const structuredDataCases: readonly [string, readonly string[]][] = [
    ["/en", ["WebSite", "Organization", "DefinedTermSet", "CollectionPage"]],
    ["/en/focus", ["BreadcrumbList", "DefinedTerm", "LearningResource"]],
    ["/en/vibehub-skill", ["SoftwareApplication"]],
    ["/en/vibehub-skill/lab", ["WebPage"]],
  ];
  for (const [route, expectedTypes] of structuredDataCases) {
    try {
      await verifyStructuredData(baseUrl, route, expectedTypes);
    } catch (error) {
      failures.push(messageOf(error));
    }
  }

  for (const route of ["/en/missing", "/en/not-a-real-detail"]) {
    try {
      await verifyLocalizedNotFound(baseUrl, route);
    } catch (error) {
      failures.push(messageOf(error));
    }
  }

  for (const route of ["/favorites", "/en/favorites"]) {
    try {
      await verifyNoindexRoute(baseUrl, route);
    } catch (error) {
      failures.push(messageOf(error));
    }
  }

  const redirectCases: readonly [string, string][] = [
    ["/zh/button", "/button"],
    ["/c/button", "/button"],
    ["/en/c/button", "/en/button"],
    ["/?tab=ai", "/topics/ai"],
    ["/en?tab=ai", "/en/topics/ai"],
    ["/topics/ai-tools", "/topics/ai"],
    ["/en/topics/ai-tools", "/en/topics/ai"],
    ["/?tab=ai-tools", "/topics/ai"],
    ["/en?tab=ai-tools", "/en/topics/ai"],
  ];
  for (const [source, expectedPath] of redirectCases) {
    const response = await fetch(`${baseUrl}${source}`, { redirect: "manual" });
    const location = response.headers.get("location");
    if (![307, 308].includes(response.status) || !location?.endsWith(expectedPath)) {
      failures.push(`${source} did not redirect to ${expectedPath}`);
    }
  }

  const canonicalOrigin = getCanonicalSiteOrigin();
  const canonicalUrl = new URL(canonicalOrigin);
  const aliasHostname = getRedirectAliasHost(canonicalUrl.hostname);
  const aliasHostHeader = canonicalUrl.port
    ? `${aliasHostname}:${canonicalUrl.port}`
    : aliasHostname;

  const canonicalHostResponse = await fetch(`${baseUrl}/smoke-test?source=www`, {
    /* Undici does not forward a custom Host header, so exercise the proxy header used in production. */
    headers: { "x-forwarded-host": aliasHostHeader },
    redirect: "manual",
  });
  if (
    canonicalHostResponse.status !== 308 ||
    canonicalHostResponse.headers.get("location") !== `${canonicalOrigin}/smoke-test?source=www`
  ) {
    failures.push(`${aliasHostHeader} did not permanently redirect to ${canonicalOrigin}`);
  }

  const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`);
  const sitemapXml = await sitemapResponse.text();
  if (
    !sitemapResponse.ok ||
    !sitemapXml.includes(`hreflang="zh-CN" href="${canonicalOrigin}/prompt"`) ||
    !sitemapXml.includes(`hreflang="en-US" href="${canonicalOrigin}/en/prompt"`) ||
    !sitemapXml.includes(`hreflang="x-default" href="${canonicalOrigin}/en/prompt"`) ||
    !sitemapXml.includes(`hreflang="x-default" href="${canonicalOrigin}/en"`)
  ) {
    failures.push(
      "sitemap did not expose localized zh-CN, en-US, and English x-default URL alternates",
    );
  }

  const robotsResponse = await fetch(`${baseUrl}/robots.txt`);
  const robotsTxt = await robotsResponse.text();
  if (
    !robotsResponse.ok ||
    !robotsTxt.includes("OAI-SearchBot") ||
    !robotsTxt.includes("PerplexityBot") ||
    !robotsTxt.includes("ClaudeBot") ||
    !robotsTxt.includes("Disallow: /api/") ||
    !robotsTxt.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`)
  ) {
    failures.push("robots.txt did not expose explicit AI crawler rules and canonical sitemap");
  }

  const llmsResponse = await fetch(`${baseUrl}/llms.txt`);
  const llmsTxt = await llmsResponse.text();
  if (
    !llmsResponse.ok ||
    !llmsTxt.includes(`${canonicalOrigin}/vibehub-skill`) ||
    !llmsTxt.includes(`${canonicalOrigin}/practice`) ||
    !llmsTxt.includes(`${canonicalOrigin}/en/checkbox`)
  ) {
    failures.push("llms.txt did not return the bilingual glossary, practice, and skill index");
  }

  const llmsFullResponse = await fetch(`${baseUrl}/llms-full.txt`);
  const llmsFullTxt = await llmsFullResponse.text();
  if (
    !llmsFullResponse.ok ||
    llmsFullTxt.length < 200_000 ||
    !llmsFullTxt.includes("Copyable AI Agent Prompt (EN)")
  ) {
    failures.push("llms-full.txt did not return the full bilingual prompt corpus");
  }

  const indexNowResponse = await fetch(`${baseUrl}/indexnow-key.txt`);
  const indexNowTxt = (await indexNowResponse.text()).trim();
  if (
    !indexNowResponse.ok ||
    !/^[a-zA-Z0-9-]{8,128}$/.test(indexNowTxt) ||
    indexNowTxt !== testIndexNowKey
  ) {
    failures.push("indexnow-key.txt did not return the configured 200 verification token");
  }

  for (const promptCheckRoute of ["/checkbox", "/en/checkbox", "/system-prompt", "/frontend"]) {
    const promptPageResponse = await fetch(`${baseUrl}${promptCheckRoute}`);
    const promptPageHtml = await promptPageResponse.text();
    if (!promptPageResponse.ok || !promptPageHtml.includes('class="agent-prompt-card')) {
      failures.push(
        `${promptCheckRoute} did not render the above-the-fold agent-prompt-card in SSR HTML`,
      );
    }
  }

  const localeNegotiationCases: readonly {
    label: string;
    headers: HeadersInit;
    expectedPath: string;
  }[] = [
    {
      label: "English browser",
      headers: { "accept-language": "en-US,en;q=0.9" },
      expectedPath: "/en",
    },
    {
      label: "unsupported browser language",
      headers: { "accept-language": "ja-JP,ja;q=0.9" },
      expectedPath: "/en",
    },
    {
      label: "saved English preference",
      headers: {
        "accept-language": "zh-CN,zh;q=0.9",
        cookie: "vibehub-locale=en",
      },
      expectedPath: "/en",
    },
  ];
  for (const { expectedPath, headers, label } of localeNegotiationCases) {
    const response = await fetch(baseUrl, { headers, redirect: "manual" });
    const location = response.headers.get("location");
    if (
      ![307, 308].includes(response.status) ||
      new URL(location ?? "", baseUrl).pathname !== expectedPath ||
      response.headers.get("cache-control") !== "private, no-store" ||
      !response.headers.get("vary")?.includes("Accept-Language")
    ) {
      failures.push(`${label} did not safely redirect to ${expectedPath}`);
    }
  }

  const savedChineseResponse = await fetch(baseUrl, {
    headers: {
      "accept-language": "en-US,en;q=0.9",
      cookie: "vibehub-locale=zh",
    },
    redirect: "manual",
  });
  if (
    savedChineseResponse.status !== 200 ||
    !(await savedChineseResponse.text()).includes('<html lang="zh-CN"')
  ) {
    failures.push("saved Chinese preference did not override the browser language");
  }

  const explicitLocaleCases: readonly [string, string, string][] = [
    ["/button", "en-US,en;q=0.9", "zh-CN"],
    ["/en/button", "zh-CN,zh;q=0.9", "en-US"],
  ];
  for (const [route, acceptLanguage, expectedLang] of explicitLocaleCases) {
    const response = await fetch(`${baseUrl}${route}`, {
      headers: { "accept-language": acceptLanguage },
      redirect: "manual",
    });
    const html = await response.text();
    if (response.status !== 200 || !html.includes(`<html lang="${expectedLang}"`)) {
      failures.push(`${route} did not keep its explicit locale`);
    }
  }

  for (const route of ["/button?embed=1", "/en/button?embed=1"]) {
    const response = await fetch(`${baseUrl}${route}`);
    if (response.headers.get("x-robots-tag") !== "noindex, follow") {
      failures.push(`${route} did not return the embed noindex header`);
    }
  }

  const selectiveStyleCases: readonly [string, readonly string[]][] = [
    ["/button", []],
    ["/topics/ai", ["ai"]],
    ["/topics/design", ["design"]],
  ];
  for (const [route, expectedPacks] of selectiveStyleCases) {
    const response = await fetch(`${baseUrl}${route}`);
    const html = await response.text();
    const loadedPacks = [...html.matchAll(/\/styles\/packs\/([a-z-]+)\.css/g)].map(
      (match) => match[1],
    );
    if (JSON.stringify([...new Set(loadedPacks)]) !== JSON.stringify(expectedPacks)) {
      failures.push(
        `${route} loaded style packs ${loadedPacks.join(", ") || "(none)"}; expected ${expectedPacks.join(", ") || "(none)"}`,
      );
    }
  }

  for (const [file, beforeHash] of runtimeFileHashes) {
    const bytes = fs.readFileSync(path.join(projectRoot, file));
    const afterHash = createHash("sha256").update(bytes).digest("hex");
    if (afterHash !== beforeHash) {
      failures.push(`next start rewrote generated runtime file: ${file}`);
    }
  }

  if (failures.length) {
    throw new Error(`Production route validation failed:\n${failures.join("\n")}\n${logs}`);
  }

  console.log(
    `Production routes valid: ${LIST_ENTRIES.length * 2} statically generated localized entry pages, both homes, favorites, Skill pages, labs, embeds, and legacy redirects.`,
  );
} finally {
  if (child.exitCode === null) child.kill("SIGTERM");
}
