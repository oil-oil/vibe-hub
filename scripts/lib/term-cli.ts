import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isTermId } from "./term-id.ts";

export const projectRoot = fileURLToPath(new URL("../../", import.meta.url));
export const termOrderPath = path.join(projectRoot, "src", "content", "term-order.json");
export const termsDirectory = path.join(projectRoot, "src", "content", "terms");

export function termIdArgument(command: string, args: readonly string[]): string {
  if (args.length !== 1) throw new Error(`Usage: pnpm run ${command} <term-id>`);
  const id = args[0];
  if (!isTermId(id)) {
    throw new Error(
      "Use one portable kebab-case term ID (lowercase letters, digits, single hyphens, and no Windows device names such as con or aux).",
    );
  }
  return id;
}

export function readTermOrder(source = readFileSync(termOrderPath, "utf8")): string[] {
  let order: unknown;
  try {
    order = JSON.parse(source);
  } catch (error) {
    throw new Error(`src/content/term-order.json contains invalid JSON: ${String(error)}`);
  }
  if (!Array.isArray(order) || order.some((id) => typeof id !== "string")) {
    throw new Error("src/content/term-order.json must be a string array");
  }
  return order;
}

export function runTermRegistry({ check = false }: { check?: boolean } = {}): void {
  const script = path.join(projectRoot, "scripts", "generate-term-registry.ts");
  const result = spawnSync(process.execPath, check ? [script, "--check"] : [script], {
    cwd: projectRoot,
    stdio: "inherit",
  });
  if (result.error) throw result.error;
  if (result.status === 0) return;

  const reason = result.signal ? `signal ${result.signal}` : `exit code ${result.status}`;
  throw new Error(
    check
      ? `Registry check failed (${reason}). Resolve the error above, then run pnpm run generate:registry.`
      : `Registry generation failed (${reason}). Resolve the error above before retrying.`,
  );
}
