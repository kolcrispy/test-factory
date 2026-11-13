import { describe, expect, test } from "bun:test";

import { truncateText } from "../src/truncate-text";

describe("truncateText", () => {
  test("returns text unchanged when it fits within the limit", () => {
    expect(truncateText("Hello", 5)).toBe("Hello");
    expect(truncateText("Hello", 10)).toBe("Hello");
    expect(truncateText("Hello world", 11)).toBe("Hello world");
  });

  test("truncates and appends the ellipsis, counting it toward the limit", () => {
    expect(truncateText("Hello world", 6)).toBe("Hello\u2026");
    expect(truncateText("Hello world", 6)).toHaveLength(6);
    expect(truncateText("Hello world", 2)).toBe("H\u2026");
  });

  test("returns empty input unchanged for any valid limit", () => {
    expect(truncateText("", 0)).toBe("");
    expect(truncateText("", 5)).toBe("");
  });

  test("returns an empty string for a limit of zero", () => {
    expect(truncateText("Hello", 0)).toBe("");
    expect(truncateText("😀", 0)).toBe("");
  });

  test("returns just the ellipsis for a limit of one", () => {
    expect(truncateText("Hello", 1)).toBe("\u2026");
    expect(truncateText("😀😀", 1)).toBe("\u2026");
  });

  test("counts Unicode code points and never splits surrogate pairs", () => {
    expect(truncateText("😀😀😀", 2)).toBe("😀\u2026");
    expect(truncateText("😀😀😀", 3)).toBe("😀😀😀");
    expect(truncateText("a😀b", 2)).toBe("a\u2026");
    expect(truncateText("Hi 😀", 4)).toBe("Hi 😀");
    expect(truncateText("Hi 😀", 3)).toBe("Hi\u2026");
  });

  test("rejects negative, fractional, NaN, and infinite limits", () => {
    expect(() => truncateText("Hello", -1)).toThrow(RangeError);
    expect(() => truncateText("Hello", 1.5)).toThrow(RangeError);
    expect(() => truncateText("Hello", Number.NaN)).toThrow(RangeError);
    expect(() => truncateText("Hello", Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => truncateText("Hello", Number.NEGATIVE_INFINITY)).toThrow(RangeError);
  });
});
