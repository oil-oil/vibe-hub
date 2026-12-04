import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {
  projectRoot,
  readTermOrder,
  runTermRegistry,
  termIdArgument,
  termOrderPath,
  termsDirectory,
} from "./lib/term-cli.ts";

const registryPath = path.join(projectRoot, "src", "content", "generated-registry.ts");
const lockPath = path.join(projectRoot, "src", "content", ".term-new.lock");

function acquireScaffoldLock(): number {
  try {
    return fs.openSync(lockPath, "wx");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "EEXIST") {
      throw new Error(
        "Another term scaffold is in progress. If it was interrupted, verify it has exited before removing src/content/.term-new.lock.",
      );
    }
    throw error;
  }
}

function createTerm(id: string): void {
  const originalOrderSource = fs.readFileSync(termOrderPath, "utf8");
  const originalRegistrySource = fs.readFileSync(registryPath, "utf8");
  const order = readTermOrder(originalOrderSource);
  if (order.includes(id)) throw new Error(`Term ID already exists in term-order.json: ${id}`);

  const termDir = path.join(termsDirectory, id);
  const indexPath = path.join(termDir, "index.ts");
  if (fs.lstatSync(termDir, { throwIfNoEntry: false })) {
    throw new Error(`Term path already exists: src/content/terms/${id}`);
  }

  const template = `import { defineTerm } from "../../define-term.ts";

export default defineTerm({
  id: ${JSON.stringify(id)},
  name: ${JSON.stringify(id)},
  cn: "待填写术语名",
  cat: "开发工具",
  tagline: "待填写一句话定义",
  desc: "待填写一个具体场景和真正影响判断的边界。",
  demo: "",
  quote: "待填写用户会直接对 AI Agent 说的话。",
  en: {
    quote: "TODO: Add a natural user request.",
    tagline: "TODO: Add a one-sentence definition.",
    desc: "TODO: Add a concrete scenario and a meaningful boundary.",
  },
});
`;

  const temporaryOrderPath = `${termOrderPath}.${randomUUID()}.tmp`;
  let createdDirectory = false;
  let createdIndex = false;
  let orderUpdated = false;

  try {
    fs.mkdirSync(termDir);
    createdDirectory = true;
    const indexFile = fs.openSync(indexPath, "wx");
    createdIndex = true;
    try {
      fs.writeFileSync(indexFile, template);
    } finally {
      fs.closeSync(indexFile);
    }
    fs.writeFileSync(temporaryOrderPath, `${JSON.stringify([...order, id], null, 2)}\n`, {
      flag: "wx",
    });
    fs.renameSync(temporaryOrderPath, termOrderPath);
    orderUpdated = true;
    runTermRegistry();
  } catch (error) {
    try {
      fs.rmSync(temporaryOrderPath, { force: true });
      if (orderUpdated) {
        fs.writeFileSync(termOrderPath, originalOrderSource);
        fs.writeFileSync(registryPath, originalRegistrySource);
      }
      if (createdIndex) fs.rmSync(indexPath, { force: true });
      if (createdDirectory) fs.rmdirSync(termDir);
    } catch (rollbackError) {
      throw new Error(`${String(error)}. Scaffold rollback failed: ${String(rollbackError)}`);
    }
    throw error;
  }
}

try {
  const id = termIdArgument("term:new", process.argv.slice(2));
  const lock = acquireScaffoldLock();
  try {
    createTerm(id);
  } finally {
    fs.closeSync(lock);
    fs.unlinkSync(lockPath);
  }
  console.log(
    `[term:new] Created src/content/terms/${id}/index.ts, updated term-order.json, and regenerated the Registry. Complete the draft, then run pnpm run validate:term ${id}.`,
  );
} catch (error) {
  console.error(`[term:new] ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
