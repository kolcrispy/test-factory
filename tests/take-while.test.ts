import { describe, expect, test } from "bun:test";

import { takeWhile } from "../src/take-while";

describe("takeWhile", () => {
  test("returns the leading items that match", () => {
    expect(takeWhile([1, 2, 3, 4, 1], (item) => item < 3)).toEqual([1, 2]);
  });

  test("returns all items when every item matches", () => {
    expect(takeWhile([1, 2, 3], () => true)).toEqual([1, 2, 3]);
  });

  test("returns an empty array when the first item does not match", () => {
    expect(takeWhile([1, 2, 3], () => false)).toEqual([]);
  });

  test("returns a new empty array for empty input without calling predicate", () => {
    const input: readonly number[] = [];
    const calls: number[] = [];

    const result = takeWhile(input, (item) => {
      calls.push(item);
      return true;
    });

    expect(result).toEqual([]);
    expect(result).not.toBe(input);
    expect(calls).toEqual([]);
  });

  test("calls predicate once per visited item in order until the first false", () => {
    const calls: number[] = [];

    const result = takeWhile([1, 2, 3, 4], (item) => {
      calls.push(item);
      return item < 3;
    });

    expect(result).toEqual([1, 2]);
    expect(calls).toEqual([1, 2, 3]);
  });

  test("short-circuits after the first false result", () => {
    const laterCalls: number[] = [];

    const result = takeWhile([1, 2, 3, 4, 5], (item) => {
      if (item === 3) {
        return false;
      }
      if (item > 3) {
        laterCalls.push(item);
      }
      return true;
    });

    expect(result).toEqual([1, 2]);
    expect(laterCalls).toEqual([]);
  });

  test("preserves element references without mutating frozen input", () => {
    const first = { id: 1 };
    const second = { id: 2 };
    const third = { id: 3 };
    const items: readonly { id: number }[] = Object.freeze([first, second, third]);

    const result = takeWhile(items, (item) => item.id < 3);

    expect(result).toEqual([first, second]);
    expect(result[0]).toBe(first);
    expect(result[1]).toBe(second);
    expect(result).not.toBe(items);
    expect(items).toEqual([first, second, third]);

    result.push(third);
    expect(items).toHaveLength(3);
  });
});
