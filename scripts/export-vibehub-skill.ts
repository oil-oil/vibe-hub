#!/usr/bin/env node

import { existsSync } from "node:fs";
import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_SKILL = path.join(ROOT, "skills", "vibehub");
const SOURCE_REPO = path.join(ROOT, "open-source", "vibehub-skill");
const MARKER = ".vibehub-skill-repo";

function readTarget(argv: readonly string[]): string {
  const index = argv.indexOf("--target");
  if (index < 0) return path.resolve(ROOT, "../vibehub-skill");
  if (!argv[index + 1]) throw new Error("--target requires a directory");
  const target = argv[index + 1];
  if (!target) throw new Error("--target requires a directory");
  return path.resolve(target);
}

const target = readTarget(process.argv.slice(2));
const targetSkill = path.join(target, "skills", "vibehub");

if (existsSync(target)) {
  const entries = await readdir(target);
  if (entries.length && !existsSync(path.join(target, MARKER))) {
    throw new Error(`Refusing to update an unmarked directory: ${target}`);
  }
}

await mkdir(target, { recursive: true });
await cp(SOURCE_REPO, target, { recursive: true, force: true });
await rm(targetSkill, { recursive: true, force: true });
await mkdir(path.dirname(targetSkill), { recursive: true });
await cp(SOURCE_SKILL, targetSkill, { recursive: true, force: true });

process.stdout.write(
  `${JSON.stringify(
    {
      ok: true,
      source: SOURCE_SKILL,
      target,
      skill: targetSkill,
    },
    null,
    2,
  )}\n`,
);
