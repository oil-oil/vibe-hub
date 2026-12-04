import fs from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PLAIN_IMPORT_RE =
  /^@import[ \t]+(?:"([^"\r\n]+)"|'([^'\r\n]+)'|url\(\s*(?:"([^"\r\n]+)"|'([^'\r\n]+)'|([^)\s"']+))\s*\))[ \t]*$/i;

function toFilePath(entryPath) {
  return entryPath instanceof URL ? fileURLToPath(entryPath) : path.resolve(entryPath);
}

function isLocalImportTarget(specifier) {
  if (!specifier) return false;
  return !/^(?:https?:|data:|\/\/)/i.test(specifier);
}

function resolveImportPath(currentFile, specifier) {
  return path.resolve(path.dirname(currentFile), specifier);
}

function skipComment(source, start) {
  const close = source.indexOf("*/", start + 2);
  return close === -1 ? source.length : close + 2;
}

function skipString(source, start) {
  const quote = source[start];
  let cursor = start + 1;
  while (cursor < source.length) {
    const ch = source[cursor];
    if (ch === "\\") {
      cursor += 2;
      continue;
    }
    if (ch === quote) return cursor + 1;
    cursor += 1;
  }
  return source.length;
}

function extractImportTarget(statement) {
  let cursor = "@import".length;
  while (cursor < statement.length) {
    const ch = statement[cursor];
    if (/\s/.test(ch ?? "")) {
      cursor += 1;
      continue;
    }
    if (ch === "/" && statement[cursor + 1] === "*") {
      cursor = skipComment(statement, cursor);
      continue;
    }
    if (ch === '"' || ch === "'") {
      const end = skipString(statement, cursor);
      return statement.slice(cursor + 1, end - 1);
    }
    if (statement.slice(cursor, cursor + 4).toLowerCase() === "url(") {
      let inner = cursor + 4;
      while (inner < statement.length && /\s/.test(statement[inner] ?? "")) inner += 1;
      const quote = statement[inner];
      if (quote === '"' || quote === "'") {
        const end = skipString(statement, inner);
        return statement.slice(inner + 1, end - 1);
      }
      const close = statement.indexOf(")", inner);
      return (close === -1 ? statement.slice(inner) : statement.slice(inner, close)).trim();
    }
    return "";
  }
  return "";
}

function findImportEnd(source, start) {
  let cursor = start + "@import".length;
  let parenDepth = 0;

  while (cursor < source.length) {
    const ch = source[cursor];
    if (ch === "/" && source[cursor + 1] === "*") {
      cursor = skipComment(source, cursor);
      continue;
    }
    if (ch === '"' || ch === "'") {
      cursor = skipString(source, cursor);
      continue;
    }
    if (ch === "(") {
      parenDepth += 1;
    } else if (ch === ")" && parenDepth > 0) {
      parenDepth -= 1;
    } else if (parenDepth === 0) {
      if (ch === "{") return -1;
      if (ch === ";") return cursor;
    }
    cursor += 1;
  }
  return -1;
}

function consumeTrailingNewline(source, index) {
  let cursor = index;
  while (cursor < source.length && (source[cursor] === " " || source[cursor] === "\t")) {
    cursor += 1;
  }
  if (source[cursor] === "\r" && source[cursor + 1] === "\n") return cursor + 2;
  if (source[cursor] === "\n") return cursor + 1;
  return index;
}

function collectTopLevelImports(source, filePath) {
  const imports = [];
  let braceDepth = 0;
  let cursor = 0;

  while (cursor < source.length) {
    const ch = source[cursor];
    if (ch === "/" && source[cursor + 1] === "*") {
      cursor = skipComment(source, cursor);
      continue;
    }
    if (ch === '"' || ch === "'") {
      cursor = skipString(source, cursor);
      continue;
    }
    if (ch === "{") {
      braceDepth += 1;
      cursor += 1;
      continue;
    }
    if (ch === "}") {
      if (braceDepth > 0) braceDepth -= 1;
      cursor += 1;
      continue;
    }
    if (braceDepth === 0 && ch === "@") {
      const prev = cursor > 0 ? source[cursor - 1] : "";
      const atBoundary = !prev || !/[a-zA-Z0-9_-]/.test(prev);
      if (atBoundary && /^@import(?![a-zA-Z0-9_-])/i.test(source.slice(cursor, cursor + 8))) {
        const semiIndex = findImportEnd(source, cursor);
        if (semiIndex !== -1) {
          const statement = source.slice(cursor, semiIndex);
          const plainMatch = PLAIN_IMPORT_RE.exec(statement);
          if (plainMatch) {
            const specifier =
              plainMatch[1] ??
              plainMatch[2] ??
              plainMatch[3] ??
              plainMatch[4] ??
              plainMatch[5] ??
              "";
            if (isLocalImportTarget(specifier)) {
              const end = consumeTrailingNewline(source, semiIndex + 1);
              imports.push({ start: cursor, end, specifier });
              cursor = end;
              continue;
            }
          } else {
            const target = extractImportTarget(statement);
            if (isLocalImportTarget(target)) {
              throw new Error(
                `Unsupported local CSS @import syntax in ${filePath}: ${statement.trim()};`,
              );
            }
          }
          cursor = semiIndex + 1;
          continue;
        }
      }
    }
    cursor += 1;
  }

  return imports;
}

function inlineImportsSync(filePath, stack) {
  const resolved = path.resolve(filePath);
  if (stack.has(resolved)) {
    throw new Error(`Circular CSS @import detected: ${[...stack, resolved].join(" -> ")}`);
  }
  const nextStack = new Set(stack);
  nextStack.add(resolved);

  const source = fs.readFileSync(resolved, "utf8");
  const imports = collectTopLevelImports(source, resolved);
  if (imports.length === 0) return source;

  const chunks = [];
  let lastIndex = 0;
  for (const item of imports) {
    chunks.push(source.slice(lastIndex, item.start));
    chunks.push(inlineImportsSync(resolveImportPath(resolved, item.specifier), nextStack));
    lastIndex = item.end;
  }
  chunks.push(source.slice(lastIndex));
  return chunks.join("");
}

async function inlineImportsAsync(filePath, stack) {
  const resolved = path.resolve(filePath);
  if (stack.has(resolved)) {
    throw new Error(`Circular CSS @import detected: ${[...stack, resolved].join(" -> ")}`);
  }
  const nextStack = new Set(stack);
  nextStack.add(resolved);

  const source = await readFile(resolved, "utf8");
  const imports = collectTopLevelImports(source, resolved);
  if (imports.length === 0) return source;

  const chunks = [];
  let lastIndex = 0;
  for (const item of imports) {
    chunks.push(source.slice(lastIndex, item.start));
    chunks.push(await inlineImportsAsync(resolveImportPath(resolved, item.specifier), nextStack));
    lastIndex = item.end;
  }
  chunks.push(source.slice(lastIndex));
  return chunks.join("");
}

export function readCssBundleSync(entryPath) {
  return inlineImportsSync(toFilePath(entryPath), new Set());
}

export function readCssBundle(entryPath) {
  return inlineImportsAsync(toFilePath(entryPath), new Set());
}
