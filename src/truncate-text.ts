const ELLIPSIS = "\u2026";

/**
 * Shorten text to at most `maxLength` Unicode code points, appending a single
 * ellipsis that counts toward the limit. Text that already fits is returned
 * unchanged.
 */
export function truncateText(text: string, maxLength: number): string {
  if (!Number.isInteger(maxLength) || maxLength < 0) {
    throw new RangeError(
      `truncateText: maxLength must be a non-negative integer, received ${String(maxLength)}`,
    );
  }

  // The UTF-16 length is an upper bound on the code-point count, so text this
  // short cannot need truncation and needs no allocation.
  if (text.length <= maxLength) {
    return text;
  }

  const codePoints = Array.from(text);
  if (codePoints.length <= maxLength) {
    return text;
  }

  if (maxLength === 0) {
    return "";
  }

  return codePoints.slice(0, maxLength - 1).join("") + ELLIPSIS;
}
