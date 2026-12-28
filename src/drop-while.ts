/**
 * Drop leading items while predicate returns true, preserving order and references.
 * Returns a new array without mutating the input. The predicate is called once per
 * visited item and stops being called after the first false result.
 */
export function dropWhile<T>(
  items: readonly T[],
  predicate: (item: T) => boolean,
): T[] {
  let index = 0;
  while (index < items.length && predicate(items[index])) {
    index += 1;
  }
  return items.slice(index);
}
