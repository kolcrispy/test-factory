import { describe, expect, test } from "bun:test";

import { partition } from "../src/partition";

describe("partition", () => {
  test("returns distinct empty arrays without calling predicate", () => {
    const items: readonly number[] = Object.freeze([]);
    let calls = 0;
    const [matching, nonmatching] = partition(items, () => {
      calls += 1;
      return true;
    });
    expect(matching).toEqual([]);
    expect(nonmatching).toEqual([]);
    expect(matching).not.toBe(nonmatching);
    expect(matching).not.toBe(items);
    expect(nonmatching).not.toBe(items);
    expect(calls).toBe(0);
  });

  test("calls predicate once per item in input order and preserves both orders", () => {
    const visited: number[] = [];
    const result = partition([3, 2, 1, 4, 2, 5], (item) => {
      visited.push(item);
      return item % 2 === 0;
    });
    expect(visited).toEqual([3, 2, 1, 4, 2, 5]);
    expect(result).toEqual([[2, 4, 2], [3, 1, 5]]);
  });

  test("handles all-match and no-match cases with fresh output arrays", () => {
    const items = [1, 2, 3];
    for (const matches of [true, false]) {
      const [matching, nonmatching] = partition(items, () => matches);
      expect([matching, nonmatching]).toEqual(matches ? [items, []] : [[], items]);
      expect(matching).not.toBe(items);
      expect(nonmatching).not.toBe(items);
      expect(matching).not.toBe(nonmatching);
    }
  });

  test("infers generic types from readonly input and returns mutable arrays", () => {
    const items: readonly string[] = Object.freeze(["a", "bb", "c"]);
    const result = partition(items, (item) => item.length === 1);
    const typed: [string[], string[]] = result;
    typed[0].push("d");
    typed[1].push("ee");
    expect(typed).toEqual([["a", "c", "d"], ["bb", "ee"]]);
    expect(items).toEqual(["a", "bb", "c"]);
  });

  test("preserves object references without mutating input or items", () => {
    const first = Object.freeze({ value: 1 });
    const second = Object.freeze({ value: 2 });
    const third = Object.freeze({ value: 3 });
    const fourth = Object.freeze({ value: 4 });
    const items = Object.freeze([first, second, third, fourth]);
    const [matching, nonmatching] = partition(items, (item) => item.value % 2 === 0);
    expect(matching[0]).toBe(second);
    expect(matching[1]).toBe(fourth);
    expect(nonmatching[0]).toBe(first);
    expect(nonmatching[1]).toBe(third);
    matching.pop();
    nonmatching.reverse();
    expect(items).toEqual([{ value: 1 }, { value: 2 }, { value: 3 }, { value: 4 }]);
    expect(matching).toEqual([second]);
    expect(nonmatching).toEqual([third, first]);
  });
});
