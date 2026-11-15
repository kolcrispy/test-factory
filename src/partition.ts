/**
 * Split items into matching and nonmatching arrays, preserving order and references.
 * Calls predicate exactly once per item without mutating the input.
 */
export function partition<T>(
  items: readonly T[],
  predicate: (item: T) => boolean,
): [T[], T[]] {
  const matching: T[] = [];
  const nonmatching: T[] = [];
  for (const item of items) {
    if (predicate(item)) {
      matching.push(item);
    } else {
      nonmatching.push(item);
    }
  }
  return [matching, nonmatching];
}
