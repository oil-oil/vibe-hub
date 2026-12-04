import type { UsageItem } from "../../src/content/model/types.ts";

type UsageEntry = {
  readonly use?: readonly UsageItem[];
  readonly dont?: readonly UsageItem[];
  readonly en?: { readonly use?: readonly UsageItem[]; readonly dont?: readonly UsageItem[] };
};

export function usageMocksForEntry(
  entry: UsageEntry,
  scenes: Readonly<Record<string, string>>,
): Record<string, string> | undefined {
  const mockKeys = new Set<string>(
    [
      ...(entry.use || []),
      ...(entry.dont || []),
      ...(entry.en?.use || []),
      ...(entry.en?.dont || []),
    ]
      .map((item) => item?.m)
      .filter((key): key is string => Boolean(key)),
  );
  const usageMocks = Object.fromEntries(
    [...mockKeys].filter((key) => scenes[key]).map((key) => [key, scenes[key]!] as const),
  );
  return Object.keys(usageMocks).length ? usageMocks : undefined;
}
