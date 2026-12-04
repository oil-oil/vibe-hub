import crypto from "node:crypto";

export type CatalogBaseline = {
  count: number;
  idDigest: string;
  zhDigest: string;
  categoryCounts: Record<string, number>;
};

export function digestCatalogValue(value: unknown): string {
  return crypto.createHash("sha256").update(JSON.stringify(value)).digest("hex");
}

export function withoutEnglish(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(withoutEnglish);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value)
      .filter(([key]) => key !== "en" && !key.endsWith("_en"))
      .map(([key, item]) => [key, withoutEnglish(item)]),
  );
}

export function computeCatalogBaseline(
  catalogEntries: readonly { id: string; cat: string }[],
  catOrder: readonly string[],
): CatalogBaseline {
  const ids = catalogEntries.map((entry) => entry.id);
  const categoryCounts = Object.fromEntries(
    catOrder.map((category) => [
      category,
      catalogEntries.filter((entry) => entry.cat === category).length,
    ]),
  );

  return {
    count: catalogEntries.length,
    idDigest: digestCatalogValue(ids),
    zhDigest: digestCatalogValue(catalogEntries.map(withoutEnglish)),
    categoryCounts,
  };
}

function formatObjectKey(key: string): string {
  return /^[\p{ID_Start}$_][\p{ID_Continue}$_]*$/u.test(key) ? key : JSON.stringify(key);
}

export function formatExpectedBlock(baseline: CatalogBaseline): string {
  const categoryLines = Object.entries(baseline.categoryCounts).map(
    ([category, count]) => `    ${formatObjectKey(category)}: ${count},`,
  );

  return [
    "const EXPECTED = {",
    `  count: ${baseline.count},`,
    `  idDigest: ${JSON.stringify(baseline.idDigest)},`,
    `  zhDigest: ${JSON.stringify(baseline.zhDigest)},`,
    "  categoryCounts: {",
    ...categoryLines,
    "  },",
    "};",
  ].join("\n");
}
