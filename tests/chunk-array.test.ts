import { describe, expect, test } from "bun:test";

import { chunkArray } from "../src/chunk-array";

describe("chunkArray", () => {
  test("returns no chunks for empty input", () => {
    expect(chunkArray([], 1)).toEqual([]);
    expect(chunkArray([], Number.MAX_SAFE_INTEGER)).toEqual([]);
  });

  test("splits exact chunks in order", () => {
    expect(chunkArray([1, 2, 3, 4], 2)).toEqual([[1, 2], [3, 4]]);
  });

  test("keeps a shorter final chunk", () => {
    expect(chunkArray([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  test("supports size one", () => {
    expect(chunkArray(["a", "b", "c"], 1)).toEqual([["a"], ["b"], ["c"]]);
  });

  test("returns one fresh chunk for an oversized size", () => {
    const items = [1, 2, 3];
    for (const size of [4, Number.MAX_SAFE_INTEGER]) {
      const chunks = chunkArray(items, size);
      expect(chunks).toEqual([[1, 2, 3]]);
      expect(chunks[0]).not.toBe(items);
    }
  });

  test("rejects invalid sizes even for empty input", () => {
    const invalidSizes = [
      0, -0, -1, 0.5, 1.5, Number.NaN,
      Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY,
      Number.MAX_SAFE_INTEGER + 1, Number.MIN_SAFE_INTEGER - 1,
    ];
    for (const size of invalidSizes) {
      expect(() => chunkArray([1, 2], size)).toThrow(RangeError);
      expect(() => chunkArray([], size)).toThrow(RangeError);
    }
  });

  test("accepts readonly input and returns mutable typed chunks", () => {
    const items: readonly string[] = Object.freeze(["a", "b", "c"]);
    const chunks: string[][] = chunkArray(items, 2);
    expect(chunks).toEqual([["a", "b"], ["c"]]);
    chunks[0]!.push("d");
    expect(chunks).toEqual([["a", "b", "d"], ["c"]]);
    expect(items).toEqual(["a", "b", "c"]);
  });

  test("preserves input and isolates chunk arrays", () => {
    const items = [1, 2, 3, 4];
    const chunks = chunkArray(items, 2);
    expect(items).toEqual([1, 2, 3, 4]);
    expect(chunks[0]).not.toBe(items);
    expect(chunks[1]).not.toBe(items);
    expect(chunks[0]).not.toBe(chunks[1]);
    chunks[0]![0] = 9;
    chunks[1]!.push(5);
    expect(items).toEqual([1, 2, 3, 4]);
    expect(chunks).toEqual([[9, 2], [3, 4, 5]]);
  });

  test("retains object references in every chunk", () => {
    const first = { value: 1 };
    const second = { value: 2 };
    const third = { value: 3 };
    const chunks = chunkArray([first, second, third], 2);
    expect(chunks[0]![0]).toBe(first);
    expect(chunks[0]![1]).toBe(second);
    expect(chunks[1]![0]).toBe(third);
    chunks[1]![0]!.value = 4;
    expect(third.value).toBe(4);
  });
});
