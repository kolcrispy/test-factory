import { describe, expect, test } from "bun:test";

import { compact } from "../src/compact";

describe("compact", () => {
  test("removes only null and undefined while preserving order", () => {
    const result: number[] = compact([3, null, 1, undefined, 2]);

    expect(result).toEqual([3, 1, 2]);
  });

  test("retains falsy values other than null and undefined", () => {
    const result = compact<unknown>([0, false, "", NaN, null, undefined, "x"]);

    expect(result).toHaveLength(5);
    expect(result[0]).toBe(0);
    expect(result[1]).toBe(false);
    expect(result[2]).toBe("");
    expect(Number.isNaN(result[3])).toBe(true);
    expect(result[4]).toBe("x");
  });

  test("returns a new empty array for empty or all-nullish input", () => {
    const empty: readonly number[] = [];
    const compactedEmpty = compact(empty);

    expect(compactedEmpty).toEqual([]);
    expect(compactedEmpty).not.toBe(empty);
    expect(compact([null, undefined, null])).toEqual([]);
  });

  test("preserves element references without mutating frozen inputs", () => {
    const kept = { id: 1 };
    const items: readonly ({ id: number } | null | undefined)[] = Object.freeze([
      kept,
      null,
      undefined,
    ]);

    const result = compact(items);

    expect(result).toEqual([kept]);
    expect(result[0]).toBe(kept);
    expect(result).not.toBe(items);
    expect(items).toEqual([kept, null, undefined]);

    result.push({ id: 2 });
    expect(items).toHaveLength(3);
  });
});
