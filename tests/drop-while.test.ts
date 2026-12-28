import { describe, expect, test } from "bun:test";

import { dropWhile } from "../src/drop-while";

describe("dropWhile", () => {
  test("drops leading items that match, including matching items after the first non-match", () => {
    expect(dropWhile([1, 2, 3, 4, 1], (item) => item < 3)).toEqual([3, 4, 1]);
  });

  test("returns all items when the first item does not match", () => {
    expect(dropWhile([3, 1, 2], (item) => item < 3)).toEqual([3, 1, 2]);
  });

  test("returns a new empty array when every item matches", () => {
    const input: readonly number[] = Object.freeze([1, 2, 3]);

    const result = dropWhile(input, () => true);

    expect(result).toEqual([]);
    expect(result).not.toBe(input);
  });

  test("returns a new empty array for empty input without calling predicate", () => {
    const input: readonly number[] = [];
    const calls: number[] = [];

    const result = dropWhile(input, (item) => {
      calls.push(item);
      return true;
    });

    expect(result).toEqual([]);
    expect(result).not.toBe(input);
    expect(calls).toEqual([]);
  });

  test("calls predicate once per visited item in order and stops after the first false", () => {
    const calls: number[] = [];

    const result = dropWhile([1, 2, 3, 4, 5], (item) => {
      calls.push(item);
      return item < 3;
    });

    expect(result).toEqual([3, 4, 5]);
    expect(calls).toEqual([1, 2, 3]);
  });

  test("preserves element references without mutating frozen input", () => {
    const first = { id: 1 };
    const second = { id: 2 };
    const third = { id: 3 };
    const items: readonly { id: number }[] = Object.freeze([first, second, third]);

    const result = dropWhile(items, (item) => item.id < 2);

    expect(result).toEqual([second, third]);
    expect(result[0]).toBe(second);
    expect(result[1]).toBe(third);
    expect(result).not.toBe(items);
    expect(items).toEqual([first, second, third]);

    result.push(first);
    expect(items).toHaveLength(3);
  });
});
