import { describe, expect, test } from "bun:test";

import { uniqueBy } from "../src/unique-by";

describe("uniqueBy", () => {
  test("returns a fresh empty array without calling keyOf", () => {
    const items: readonly number[] = Object.freeze([]);
    let calls = 0;
    const result = uniqueBy(items, () => {
      calls += 1;
      throw new Error("empty input must not invoke keyOf");
    });
    expect(result).toEqual([]);
    expect(result).not.toBe(items);
    expect(calls).toBe(0);
  });

  test("keeps the first occurrence of each key in input order", () => {
    const items = ["pear", "apple", "pear", "plum", "apple", "pear"];
    const result = uniqueBy(items, (item) => item);
    expect(result).toEqual(["pear", "apple", "plum"]);
    expect(result).not.toBe(items);
    expect(items).toEqual(["pear", "apple", "pear", "plum", "apple", "pear"]);
  });

  test("calls keyOf exactly once per item in input order", () => {
    const items = [{ id: 2 }, { id: 1 }, { id: 2 }, { id: 3 }, { id: 1 }];
    const visited: typeof items = [];
    const result = uniqueBy(items, (item) => {
      visited.push(item);
      return item.id;
    });
    expect(visited).toHaveLength(items.length);
    for (let index = 0; index < items.length; index += 1) {
      expect(visited[index]).toBe(items[index]);
    }
    expect(result).toEqual([{ id: 2 }, { id: 1 }, { id: 3 }]);
    expect(result[0]).toBe(items[0]);
    expect(result[1]).toBe(items[1]);
    expect(result[2]).toBe(items[3]);
  });

  test("uses Map/Set SameValueZero semantics for primitive keys", () => {
    const firstSymbol = Symbol("same");
    const secondSymbol = Symbol("same");
    const values = ["2", 2, 2, "2", NaN, NaN, -0, 0, firstSymbol, secondSymbol, firstSymbol, "__proto__", "__proto__", null, null, undefined, undefined];
    const result = uniqueBy(values, (value) => value);
    expect(result).toEqual(["2", 2, NaN, -0, firstSymbol, secondSymbol, "__proto__", null, undefined]);
    expect(Object.is(result[3], -0)).toBe(true);
  });

  test("compares object keys by reference using Map/Set semantics", () => {
    const firstKey = { id: 1 };
    const secondKey = { id: 1 };
    const first = Object.freeze({ key: firstKey, value: "first" });
    const second = Object.freeze({ key: secondKey, value: "second" });
    const duplicate = Object.freeze({ key: firstKey, value: "duplicate" });
    const items = Object.freeze([first, second, duplicate]);
    const result = uniqueBy(items, (item) => item.key);
    expect(result).toEqual([first, second]);
    expect(result[0]).toBe(first);
    expect(result[1]).toBe(second);
  });

  test("preserves item references without mutating input or items", () => {
    const first = Object.freeze({ kind: "a", value: 1 });
    const second = Object.freeze({ kind: "b", value: 2 });
    const third = Object.freeze({ kind: "a", value: 3 });
    const items = Object.freeze([first, second, third]);
    const result = uniqueBy(items, (item) => item.kind);
    expect(result).toEqual([first, second]);
    expect(result[0]).toBe(first);
    expect(result[1]).toBe(second);
    result.pop();
    expect(result).toEqual([first]);
    expect(items).toEqual([first, second, third]);
  });

  test("propagates callback errors unchanged and stops iteration", () => {
    const error = new Error("selector failed");
    const visited: number[] = [];
    expect(() => uniqueBy([1, 2, 3], (value) => {
      visited.push(value);
      if (value === 2) throw error;
      return value;
    })).toThrow(error);
    expect(visited).toEqual([1, 2]);
  });

  test("infers item types from readonly input and returns a mutable array", () => {
    const items: readonly { id: string; value: number }[] = Object.freeze([
      { id: "a", value: 1 },
      { id: "b", value: 2 },
      { id: "a", value: 3 },
    ]);
    const result = uniqueBy(items, (item) => item.id);
    const typed: { id: string; value: number }[] = result;
    typed.push({ id: "c", value: 4 });
    expect(typed).toEqual([
      { id: "a", value: 1 },
      { id: "b", value: 2 },
      { id: "c", value: 4 },
    ]);
    expect(items).toEqual([
      { id: "a", value: 1 },
      { id: "b", value: 2 },
      { id: "a", value: 3 },
    ]);
  });
});
