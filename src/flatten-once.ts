/**
 * Flatten one level of nested arrays while preserving order and element references.
 * Returns a new array without mutating the input or its nested arrays.
 */
export function flattenOnce<T>(
  items: readonly (readonly T[] | T)[],
): T[] {
  const result: T[] = [];
  for (const item of items) {
    if (Array.isArray(item)) {
      for (const nestedItem of item as readonly T[]) {
        result.push(nestedItem);
      }
    } else {
      result.push(item as T);
    }
  }
  return result;
}
