import { describe, expect, test } from "bun:test";

import { compactMap } from "../src/compact-map";

describe("compactMap", () => {
  test("maps values and removes only null and undefined results in order", () => {
    const result: number[] = compactMap([1, 2, 3, 4], (item) =>
      item % 2 === 0 ? item * 10 : item === 1 ? null : undefined,
    );

    expect(result).toEqual([20, 40]);
  });

  test("retains falsy mapped values other than null and undefined", () => {
    const result: unknown[] = compactMap([1, 2, 3, 4, 5], (item) => {
      if (item === 1) return 0;
      if (item === 2) return false;
      if (item === 3) return "";
      if (item === 4) return NaN;
      return null;
    });

    expect(result).toHaveLength(4);
    expect(result[0]).toBe(0);
    expect(result[1]).toBe(false);
    expect(result[2]).toBe("");
    expect(Number.isNaN(result[3])).toBe(true);
  });

  test("returns a new empty array for empty input without calling the mapper", () => {
    const empty: readonly number[] = [];
    let calls = 0;
    const result = compactMap(empty, () => {
      calls += 1;
      return "value";
    });

    expect(result).toEqual([]);
    expect(result).not.toBe(empty);
    expect(calls).toBe(0);
  });

  test("calls the mapper once per item in input order", () => {
    const items = [3, 1, 2];
    const seen: number[] = [];

    compactMap(items, (item) => {
      seen.push(item);
      return item;
    });

    expect(seen).toEqual([3, 1, 2]);
  });

  test("preserves mapped references without mutating frozen inputs", () => {
    const kept = { id: 1 };
    const items: readonly number[] = Object.freeze([1, 2, 3]);

    const result = compactMap(items, (item) =>
      item === 2 ? null : { id: item * 10 },
    );

    expect(result).toEqual([{ id: 10 }, { id: 30 }]);
    expect(result[0]).not.toBe(kept);
    expect(items).toEqual([1, 2, 3]);

    const referenceItems: readonly number[] = Object.freeze([1]);
    const referenceResult = compactMap(referenceItems, () => kept);
    expect(referenceResult[0]).toBe(kept);
    expect(referenceResult).not.toBe(referenceItems);
  });

  test("propagates mapper errors unchanged", () => {
    const error = new Error("mapper failed");

    expect(() =>
      compactMap([1, 2], (item) => {
        if (item === 2) throw error;
        return item;
      }),
    ).toThrow(error);
  });
});
