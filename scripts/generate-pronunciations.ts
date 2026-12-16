import { existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { LIST_ENTRIES } from "../site/catalog/generated/list-entries.ts";

const projectRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outputDir = path.join(projectRoot, "public", "audio", "pronunciations");
const forceRegeneration = process.argv.includes("--force");
const allowMissingTts = process.argv.includes("--allow-missing-tts");

const spokenOverrides: Readonly<Record<string, string>> = {
  "pvd-coating": "P V D Coating",
  "color-rule-60-30-10": "Sixty thirty ten color rule",
  "monochromatic-accent": "Monochromatic plus accent",
  "ab-test": "A B test",
  api: "A P I",
  "api-key": "A P I key",
  "auto-complete": "auto complete",
  "back-top": "back top",
  "border-radius": "border radius",
  cdn: "C D N",
  "color-picker": "color picker",
  css: "C S S",
  cta: "C T A",
  "date-picker": "date picker",
  dns: "D N S",
  dom: "D O M",
  faq: "F A Q",
  "harness-engineering": "harness engineering",
  html: "H T M L",
  http: "H T T P",
  https: "H T T P S",
  "human-in-the-loop": "human in the loop",
  "input-number": "input number",
  json: "jay son",
  mvp: "M V P",
  wxml: "W X M L",
  wxss: "W X S S",
  rpx: "R P X",
  prd: "P R D",
  "canonical-url": "canonical U R L",
  "response-speed": "T T F T and T P S",
  "serif-sans": "serif and sans",
  "shadcn-ui": "shad C N U I",
  "skip-link": "skip link",
  "social-proof": "social proof",
  sql: "S Q L",
  postgresql: "Postgres Q L",
  "style-saas": "sass marketing site",
  "style-y2k": "Y two K",
  "time-picker": "time picker",
  "token-cost": "token usage and cost",
  "tree-select": "tree select",
  url: "U R L",
  "user-voice": "user voice",
  "robots-txt": "robots dot text",
  "xml-sitemap": "X M L sitemap",
};

function run(command: string, args: readonly string[]): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    const child = spawn(command, args, { stdio: ["ignore", "ignore", "pipe"] });
    let stderr = "";
    child.stderr.setEncoding("utf8");
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} failed:\n${stderr}`));
    });
  });
}

function powershellLiteral(value: string): string {
  return `'${value.replace(/'/g, "''")}'`;
}

type TtsBackend = {
  extension: ".aiff" | ".wav";
  synthesize: (sourcePath: string, spokenText: string) => Promise<void>;
};

function hasBinary(command: string, args: readonly string[]): boolean {
  const result = spawnSync(command, args, { stdio: "ignore" });
  return result.error == null && result.status === 0;
}

function detectTtsBackend(): TtsBackend | null {
  if (process.platform === "darwin") {
    if (!hasBinary("say", ["-v", "?"])) return null;
    return {
      extension: ".aiff",
      synthesize: (sourcePath, spokenText) =>
        run("say", ["-v", "Samantha", "-r", "180", spokenText, "-o", sourcePath]),
    };
  }
  if (process.platform === "win32") {
    if (!hasBinary("powershell.exe", ["-NoProfile", "-Command", "$PSVersionTable.PSVersion"])) {
      return null;
    }
    return {
      extension: ".wav",
      synthesize: (sourcePath, spokenText) => {
        const command = [
          "Add-Type -AssemblyName System.Speech",
          "$voice = New-Object System.Speech.Synthesis.SpeechSynthesizer",
          "$voice.Rate = 0",
          `$voice.SetOutputToWaveFile(${powershellLiteral(sourcePath)})`,
          `$voice.Speak(${powershellLiteral(spokenText)})`,
          "$voice.Dispose()",
        ].join("; ");
        return run("powershell.exe", ["-NoProfile", "-Command", command]);
      },
    };
  }
  for (const espeakBin of ["espeak-ng", "espeak"] as const) {
    if (hasBinary(espeakBin, ["--version"])) {
      return {
        extension: ".wav",
        synthesize: (sourcePath, spokenText) =>
          run(espeakBin, ["-v", "en", "-s", "160", "-w", sourcePath, spokenText]),
      };
    }
  }
  return null;
}

function expectedTtsRequirement(): string {
  if (process.platform === "darwin") return "macOS `say`";
  if (process.platform === "win32") return "Windows `powershell.exe` (System.Speech)";
  return "`espeak-ng` or `espeak`";
}

mkdirSync(outputDir, { recursive: true });
const pendingEntries = LIST_ENTRIES.filter((entry) => {
  const outputPath = path.join(outputDir, `${entry.id}.mp3`);
  return forceRegeneration || !existsSync(outputPath);
});
const skippedCount = LIST_ENTRIES.length - pendingEntries.length;

if (pendingEntries.length === 0) {
  console.log(
    `[generate-pronunciations] generated 0, skipped ${skippedCount} of ${LIST_ENTRIES.length} English term clips${forceRegeneration ? " (forced)" : ""}.`,
  );
  process.exit(0);
}

const ttsBackend = detectTtsBackend();
const hasFfmpeg = hasBinary("ffmpeg", ["-version"]);
if (!ttsBackend || !hasFfmpeg) {
  const missingTools = [
    !ttsBackend ? expectedTtsRequirement() : null,
    !hasFfmpeg ? "`ffmpeg`" : null,
  ].filter((item): item is string => item !== null);
  const summary = `missing ${missingTools.join(" and ")}; ${pendingEntries.length} clip(s) require synthesis (already present: ${skippedCount}/${LIST_ENTRIES.length})`;
  if (allowMissingTts) {
    console.warn(
      `[generate-pronunciations] WARNING: ${summary}. Skipped due to --allow-missing-tts.`,
    );
    process.exit(0);
  }
  console.error(
    `[generate-pronunciations] Error: ${summary}. Install the required tools or pass --allow-missing-tts to skip missing clips.`,
  );
  process.exit(1);
}

const activeTts = ttsBackend;
const workDir = mkdtempSync(path.join(tmpdir(), "vibehub-pronunciations-"));
let generatedCount = 0;

try {
  let nextIndex = 0;
  async function worker() {
    while (nextIndex < pendingEntries.length) {
      const entry = pendingEntries[nextIndex];
      if (!entry) return;
      nextIndex += 1;
      const spokenText = spokenOverrides[entry.id] || entry.name;
      const sourcePath = path.join(workDir, `${entry.id}${activeTts.extension}`);
      const outputPath = path.join(outputDir, `${entry.id}.mp3`);

      await activeTts.synthesize(sourcePath, spokenText);
      await run("ffmpeg", [
        "-loglevel",
        "error",
        "-y",
        "-i",
        sourcePath,
        "-map_metadata",
        "-1",
        "-codec:a",
        "libmp3lame",
        "-b:a",
        "48k",
        "-ar",
        "24000",
        "-ac",
        "1",
        outputPath,
      ]);
      generatedCount += 1;
    }
  }
  await Promise.all(Array.from({ length: 6 }, () => worker()));
} finally {
  rmSync(workDir, { recursive: true, force: true });
}

console.log(
  `[generate-pronunciations] generated ${generatedCount}, skipped ${skippedCount} of ${LIST_ENTRIES.length} English term clips${forceRegeneration ? " (forced)" : ""}.`,
);
