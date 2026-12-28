/**
 * Take leading items while predicate returns true, preserving order and references.
 * Returns a new array without mutating the input. The predicate is called once per
 * visited item and stops being called after the first false result.
 */
export function takeWhile<T>(
  items: readonly T[],
  predicate: (item: T) => boolean,
): T[] {
  const result: T[] = [];
  for (const item of items) {
    if (!predicate(item)) {
      break;
    }
    result.push(item);
  }
  return result;
}
