import { describe, expect, test } from "bun:test";

import { uniqueValues } from "../src/unique-values";

describe("uniqueValues", () => {
  test("returns unique values in first-seen order", () => {
    expect(uniqueValues([3, 1, 3, 2, 1])).toEqual([3, 1, 2]);
    expect(uniqueValues(["pear", "apple", "pear", "plum", "apple"])).toEqual([
      "pear",
      "apple",
      "plum",
    ]);
  });

  test("uses SameValueZero comparisons and keeps the first zero", () => {
    const withNaN = uniqueValues([NaN, 1, NaN]);
    expect(withNaN).toHaveLength(2);
    expect(Number.isNaN(withNaN[0])).toBe(true);
    expect(withNaN[1]).toBe(1);

    const positiveFirst = uniqueValues([0, -0, 0]);
    expect(positiveFirst).toHaveLength(1);
    expect(Object.is(positiveFirst[0], 0)).toBe(true);

    const negativeFirst = uniqueValues([-0, 0, -0]);
    expect(negativeFirst).toHaveLength(1);
    expect(Object.is(negativeFirst[0], -0)).toBe(true);
  });

  test("compares objects by reference", () => {
    const first = { id: 1 };
    const second = { id: 2 };
    const distinct = { id: 1 };

    const result = uniqueValues([first, second, first, distinct]);

    expect(result).toEqual([first, second, distinct]);
    expect(result[0]).toBe(first);
    expect(result[1]).toBe(second);
    expect(result[2]).toBe(distinct);
  });

  test("returns a new empty array for empty input", () => {
    const empty: readonly number[] = Object.freeze([]);
    const result = uniqueValues(empty);

    expect(result).toEqual([]);
    expect(result).not.toBe(empty);
  });

  test("does not mutate frozen input and returns an independent result", () => {
    const first = Object.freeze({ id: 1 });
    const second = Object.freeze({ id: 2 });
    const items: readonly { id: number }[] = Object.freeze([first, second, first]);

    const result = uniqueValues(items);

    expect(result).toEqual([first, second]);
    expect(items).toEqual([first, second, first]);
    expect(items[0]).toBe(first);
    expect(items[1]).toBe(second);
    expect(items[2]).toBe(first);

    result.push({ id: 3 });
    expect(items).toHaveLength(3);
  });

  test("preserves the input element type", () => {
    const items = ["a", "b", "a"] as const;
    const result: ("a" | "b")[] = uniqueValues(items);

    expect(result).toEqual(["a", "b"]);
    // @ts-expect-error Result elements must match the input element type.
    const invalid: number[] = uniqueValues(items);
    void invalid;
  });
});
