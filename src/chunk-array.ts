/**
 * Split items in order into new arrays, retaining element references.
 * Throws RangeError unless size is a positive safe integer, even for empty input.
 */
export function chunkArray<T>(items: readonly T[], size: number): T[][] {
  if (!Number.isSafeInteger(size) || size <= 0) {
    throw new RangeError("chunkArray: size must be a positive safe integer");
  }

  const chunks: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }
  return chunks;
}
