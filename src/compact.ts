/**
 * Remove null and undefined values while preserving order and element references.
 * Returns a new array without mutating the input. Falsy values other than null
 * and undefined, such as 0, false, "", and NaN, are retained.
 */
export function compact<T>(
  items: readonly (T | null | undefined)[],
): T[] {
  const result: T[] = [];
  for (const item of items) {
    if (item !== null && item !== undefined) {
      result.push(item);
    }
  }
  return result;
}
