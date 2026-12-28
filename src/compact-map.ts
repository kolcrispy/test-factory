/**
 * Map each item and remove null or undefined mapped values.
 * Returns a new array while preserving order and mapped element references.
 * The mapper is called exactly once per item, in input order.
 */
export function compactMap<T, U>(
  items: readonly T[],
  mapFn: (item: T) => U | null | undefined,
): U[] {
  const result: U[] = [];
  for (const item of items) {
    const mapped = mapFn(item);
    if (mapped !== null && mapped !== undefined) {
      result.push(mapped);
    }
  }
  return result;
}
