import path from "node:path";
import { gzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import {
  CLIENT_BUNDLE_BUDGET_BYTES,
  CLIENT_BUNDLE_PR_GUARDRAIL_BYTES,
  INSPECTED_BUNDLE_ROUTES,
  inspectBundleRoutes,
} from "./lib/client-bundle.ts";

const projectRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = process.env.NEXT_DIST_DIR || ".next";
const isReleaseMode =
  process.argv.includes("--release") || process.env.VIBEHUB_RELEASE_CHECK === "1";

/*
 * These are intentionally long, distinctive fragments from three distant
 * scenes in the mock scene registry. A client closure only fails when all three
 * fragments occur in that same route's JavaScript set; a single shared word
 * or one usage mock cannot trigger this check.
 */
const mockSceneFingerprints = [
  {
    name: "btn-modal",
    needle: '<div class="mk-scene "><div class="mk-skel"><i class="mk-line" style="width:80%"',
  },
  {
    name: "form-mix",
    needle:
      '<div class="mk-win"><div class="mk-row"><span style="width:34px;color:var(--text-3)">姓名</span><span class="mk-input" style="min-width:80px">林小hu',
  },
  {
    name: "table-tree",
    needle:
      '<div class="mk-win"><div class="mk-row" style="border-bottom:1px solid var(--border-light);padding-bottom:4px"><span style="flex:1.4;color:var(--text-3)">名称</span><span style="flex:1;color:var(--text-3)">大小</span>',
  },
] as const;

const results = inspectBundleRoutes(
  projectRoot,
  distDir,
  INSPECTED_BUNDLE_ROUTES,
  (source) => gzipSync(Buffer.from(source)).byteLength,
);
const registryLeaks = results
  .map(({ route, source }) => ({
    route,
    matched: mockSceneFingerprints
      .filter(({ needle }) => source.includes(needle))
      .map(({ name }) => name),
  }))
  .filter(({ matched }) => matched.length === mockSceneFingerprints.length);
if (registryLeaks.length) {
  throw new Error(
    `Client bundle Registry leak: one client closure contains all ${mockSceneFingerprints.length} mock-scenes fingerprints:\n${registryLeaks
      .map(({ route, matched }) => `${route}: ${matched.join(", ")}`)
      .join("\n")}`,
  );
}

console.log(
  `Client bundle Registry check passed: no checked route contains all ${mockSceneFingerprints.length} mock-scenes fingerprints in one client closure.`,
);

const failures = results.filter(({ bytes }) => bytes > CLIENT_BUNDLE_BUDGET_BYTES);
if (failures.length) {
  const summary = failures
    .map(({ route, bytes }) => `${route}: ${(bytes / 1000).toFixed(1)} kB`)
    .join("\n");
  if (isReleaseMode) {
    throw new Error(
      `Client bundle budget exceeded the approved ${(CLIENT_BUNDLE_BUDGET_BYTES / 1000).toFixed(0)} kB baseline:\n${summary}`,
    );
  }
  const prMaxBytes = CLIENT_BUNDLE_BUDGET_BYTES + CLIENT_BUNDLE_PR_GUARDRAIL_BYTES;
  const severeFailures = results.filter(({ bytes }) => bytes > prMaxBytes);
  if (severeFailures.length) {
    throw new Error(
      `Client bundle exceeded the PR guardrail (${(prMaxBytes / 1000).toFixed(0)} kB = baseline + ${(CLIENT_BUNDLE_PR_GUARDRAIL_BYTES / 1000).toFixed(0)} kB):\n${severeFailures
        .map(({ route, bytes }) => `${route}: ${(bytes / 1000).toFixed(1)} kB`)
        .join("\n")}`,
    );
  }
  console.warn(
    `Client bundle PR warning: route(s) exceeded the ${(CLIENT_BUNDLE_BUDGET_BYTES / 1000).toFixed(0)} kB release baseline (within +${(CLIENT_BUNDLE_PR_GUARDRAIL_BYTES / 1000).toFixed(0)} kB PR guardrail; enforced strictly in --release mode):\n${summary}`,
  );
} else {
  const largest = results.reduce((current, result) =>
    result.bytes > current.bytes ? result : current,
  );
  const reduction = CLIENT_BUNDLE_BUDGET_BYTES - largest.bytes;
  console.log(
    `Client bundle budget passed (${isReleaseMode ? "release" : "pr"} mode): largest checked route ${(largest.bytes / 1000).toFixed(1)} kB gzip, ${reduction} bytes below the approved baseline.`,
  );
}
