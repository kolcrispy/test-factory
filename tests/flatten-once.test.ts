import { describe, expect, test } from "bun:test";

import { flattenOnce } from "../src/flatten-once";

describe("flattenOnce", () => {
  test("flattens one level in input order and leaves deeper arrays intact", () => {
    const result = flattenOnce<number | readonly number[]>([
      1,
      [2, 3],
      [4, [5, 6]],
      [],
    ]);

    expect(result).toEqual([1, 2, 3, 4, [5, 6]]);
  });

  test("preserves non-array values, falsy values, and references in order", () => {
    const first = { id: 1 };
    const second = { id: 2 };
    const text = "not-an-array";

    const result = flattenOnce<unknown>([
      0,
      false,
      "",
      null,
      undefined,
      NaN,
      first,
      [second, text],
    ]);

    expect(result).toHaveLength(9);
    expect(Object.is(result[0], 0)).toBe(true);
    expect(result[1]).toBe(false);
    expect(result[2]).toBe("");
    expect(result[3]).toBeNull();
    expect(result[4]).toBeUndefined();
    expect(Number.isNaN(result[5])).toBe(true);
    expect(result[6]).toBe(first);
    expect(result[7]).toBe(second);
    expect(result[8]).toBe(text);
  });

  test("returns a new empty array for empty input and drops empty nested arrays", () => {
    const empty: readonly (readonly number[] | number)[] = Object.freeze([]);
    const result = flattenOnce(empty);

    expect(result).toEqual([]);
    expect(result).not.toBe(empty);
    expect(flattenOnce<number>([[], 1, []])).toEqual([1]);
    expect(flattenOnce<number>([[], []])).toEqual([]);
  });

  test("does not mutate frozen input or nested arrays and returns an independent array", () => {
    const first = Object.freeze({ id: 1 });
    const second = Object.freeze({ id: 2 });
    const nested: readonly { id: number }[] = Object.freeze([first, second]);
    const items: readonly (readonly { id: number }[] | { id: number })[] =
      Object.freeze([nested, first]);

    const result = flattenOnce(items);
    const typed: { id: number }[] = result;

    expect(typed).toEqual([first, second, first]);
    expect(typed[0]).toBe(first);
    expect(typed[1]).toBe(second);
    expect(typed[2]).toBe(first);
    expect(typed).not.toBe(items);
    expect(typed).not.toBe(nested);
    expect(items).toEqual([nested, first]);
    expect(nested).toEqual([first, second]);

    typed.push(second);

    expect(typed).toEqual([first, second, first, second]);
    expect(items).toEqual([nested, first]);
    expect(nested).toEqual([first, second]);
  });
});
