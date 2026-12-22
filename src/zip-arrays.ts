/**
 * Pair elements from two arrays in order up to the shorter array's length.
 * Returns [] when either input is empty, without mutating inputs or cloning elements.
 */
export function zipArrays<A, B>(
  first: readonly A[],
  second: readonly B[],
): Array<[A, B]> {
  const length = Math.min(first.length, second.length);
  const result: Array<[A, B]> = [];
  for (let index = 0; index < length; index += 1) {
    result.push([first[index], second[index]]);
  }
  return result;
}
