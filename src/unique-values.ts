/**
 * Remove duplicate values while preserving first-seen order.
 * Uses SameValueZero semantics, so NaN matches NaN and +0 matches -0.
 * Returns a new array without mutating the input.
 */
export function uniqueValues<T>(items: readonly T[]): T[] {
  const seen = new Set<T>();
  const result: T[] = [];
  for (const item of items) {
    if (!seen.has(item)) {
      seen.add(item);
      result.push(item);
    }
  }
  return result;
}
