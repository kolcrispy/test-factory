/**
 * Sum selected values in input order, starting from zero, without mutating items.
 * Preserves JavaScript numeric addition and propagates selector errors unchanged.
 */
export function sumBy<T>(items: readonly T[], valueOf: (item: T) => number): number {
  let total = 0;
  for (const item of items) {
    total += valueOf(item);
  }
  return total;
}
