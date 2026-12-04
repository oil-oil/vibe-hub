/**
 * Deterministically shuffles practice question options based on a seed text (such as entry.id).
 *
 * Uses 32-bit FNV-1a hash to calculate an offset. This avoids React SSR/SSG hydration
 * mismatch while ensuring balanced distribution across options (A, B, C) for all terms.
 */
export function shufflePracticeOptions<T>(options: readonly T[], seedText: string): readonly T[] {
  if (options.length <= 1) return options;
  let seed = 2166136261;
  for (let index = 0; index < seedText.length; index += 1) {
    seed ^= seedText.charCodeAt(index);
    seed = Math.imul(seed, 16777619);
  }
  const offset = (seed >>> 0) % options.length;
  return options.map((_, index) => options[(index + offset) % options.length]!);
}
