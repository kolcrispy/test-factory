/**
 * Keep the first item for each key, preserving input order and item references.
 * Calls keyOf exactly once per item without mutating the input.
 */
export function uniqueBy<T, K>(
  items: readonly T[],
  keyOf: (item: T) => K,
): T[] {
  const seen = new Set<K>();
  const unique: T[] = [];
  for (const item of items) {
    const key = keyOf(item);
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(item);
    }
  }
  return unique;
}
