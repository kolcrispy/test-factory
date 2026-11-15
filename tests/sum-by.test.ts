import { describe, expect, test } from "bun:test";

import { sumBy } from "../src/sum-by";

describe("sumBy", () => {
  test("returns positive zero for empty input without calling the selector", () => {
    expect(sumBy([], () => { throw new Error("unexpected selector call"); })).toBe(0);
    expect(sumBy([-0], (value) => value)).toBe(0);
  });

  test("infers object selectors from readonly arrays and preserves input", () => {
    const first = Object.freeze({ name: "first", amount: 4 });
    const second = Object.freeze({ name: "second", amount: 7 });
    const items = Object.freeze([first, second]);
    const result: number = sumBy(items, (item) => item.amount);
    expect(result).toBe(11);
    expect(items).toEqual([{ name: "first", amount: 4 }, { name: "second", amount: 7 }]);
    expect(items[0]).toBe(first);
    expect(items[1]).toBe(second);
  });

  test("supports negative and fractional selected values", () => {
    expect(sumBy([2, -3, 0.5], (value) => value * 2)).toBe(-1);
    expect(sumBy([-2.5, -0.25], (value) => value)).toBe(-2.75);
  });

  test("calls the selector exactly once per item in input order", () => {
    const items = [{ value: 3 }, { value: 1 }, { value: 3 }];
    const seen: typeof items = [];
    expect(sumBy(items, (item) => {
      seen.push(item);
      return item.value;
    })).toBe(7);
    expect(seen).toEqual(items);
    for (let index = 0; index < items.length; index += 1) {
      expect(seen[index]).toBe(items[index]);
    }
  });

  test("adds in input order using normal floating-point arithmetic", () => {
    expect(sumBy([1e16, -1e16, 1], (value) => value)).toBe(1);
    expect(sumBy([1e16, 1, -1e16], (value) => value)).toBe(0);
  });

  test("preserves NaN and infinity behavior without skipping callbacks", () => {
    const seen: number[] = [];
    expect(sumBy([NaN, 1, 2], (value) => {
      seen.push(value);
      return value;
    })).toBeNaN();
    expect(seen).toEqual([NaN, 1, 2]);
    expect(sumBy([Infinity, 2], (value) => value)).toBe(Infinity);
    expect(sumBy([-Infinity, -2], (value) => value)).toBe(-Infinity);
    expect(sumBy([Infinity, -Infinity], (value) => value)).toBeNaN();
  });

  test("propagates callback errors unchanged and stops iteration", () => {
    for (const error of [new Error("selector failed"), { reason: "failure" }, undefined]) {
      const seen: number[] = [];
      let caught = false;
      try {
        sumBy([1, 2, 3], (value) => {
          seen.push(value);
          if (value === 2) throw error;
          return value;
        });
      } catch (actual) {
        caught = true;
        expect(actual).toBe(error);
      }
      expect(caught).toBe(true);
      expect(seen).toEqual([1, 2]);
    }
  });
});
