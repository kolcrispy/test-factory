import { describe, expect, test } from "bun:test";

import { zipArrays } from "../src/zip-arrays";

describe("zipArrays", () => {
  test("returns an empty array when either or both inputs are empty", () => {
    expect(zipArrays([], [])).toEqual([]);
    expect(zipArrays([], [1, 2, 3])).toEqual([]);
    expect(zipArrays(["a", "b"], [])).toEqual([]);
  });

  test("pairs elements in order when arrays have equal length", () => {
    expect(zipArrays([1, 2, 3], ["a", "b", "c"])).toEqual([
      [1, "a"],
      [2, "b"],
      [3, "c"],
    ]);
  });

  test("truncates to the shorter array length when lengths differ", () => {
    expect(zipArrays([1, 2, 3, 4], ["a", "b"])).toEqual([
      [1, "a"],
      [2, "b"],
    ]);
    expect(zipArrays(["a"], [1, 2, 3])).toEqual([["a", 1]]);
  });

  test("preserves undefined and null element values", () => {
    expect(zipArrays([undefined, null], [1, undefined, 3])).toEqual([
      [undefined, 1],
      [null, undefined],
    ]);
  });

  test("does not mutate readonly or frozen inputs", () => {
    const first: readonly number[] = Object.freeze([1, 2, 3]);
    const second: readonly string[] = Object.freeze(["x", "y"]);

    const zipped: Array<[number, string]> = zipArrays(first, second);

    expect(zipped).toEqual([
      [1, "x"],
      [2, "y"],
    ]);
    expect(first).toEqual([1, 2, 3]);
    expect(second).toEqual(["x", "y"]);
  });

  test("preserves original element references and returns fresh result arrays", () => {
    const firstObj = { id: 1 };
    const secondObj = { name: "alpha" };
    const first = [firstObj, { id: 2 }];
    const second = [secondObj];

    const zipped = zipArrays(first, second);

    expect(zipped).toHaveLength(1);
    expect(zipped[0]![0]).toBe(firstObj);
    expect(zipped[0]![1]).toBe(secondObj);

    zipped[0]![0].id = 99;
    expect(firstObj.id).toBe(99);

    zipped.push([{ id: 3 }, { name: "beta" }]);
    expect(first).toHaveLength(2);
    expect(second).toHaveLength(1);
  });
});
