import { describe, expect, test } from "bun:test";

import { countBy } from "../src/count-by";

describe("countBy", () => {
  test("returns an empty Map without calling keyOf", () => {
    const items: readonly number[] = Object.freeze([]);
    const counts = countBy(items, () => {
      throw new Error("empty input must not invoke keyOf");
    });
    expect(counts).toBeInstanceOf(Map);
    expect(counts.size).toBe(0);
  });

  test("counts selected keys in first-seen order", () => {
    const counts = countBy(["pear", "apple", "pear", "plum", "apple", "pear"], (item) => item);
    expect([...counts]).toEqual([["pear", 3], ["apple", 2], ["plum", 1]]);
  });

  test("keeps string, number and symbol keys distinct and handles __proto__ safely", () => {
    const first = Symbol("same");
    const second = Symbol("same");
    const keys = ["__proto__", 2, "2", first, second, 1, "__proto__", first, 2] as const;
    const counts = countBy(keys, (key) => key);
    expect([...counts]).toEqual([
      ["__proto__", 2], [2, 2], ["2", 1], [first, 2], [second, 1], [1, 1],
    ]);
    expect(counts.get(first)).toBe(2);
    expect(counts.get(second)).toBe(1);
  });

  test("visits each original item exactly once in order without mutation", () => {
    const first = Object.freeze({ kind: "a", value: 1 });
    const second = Object.freeze({ kind: "b", value: 2 });
    const items = Object.freeze([first, second, first]);
    const visited: (typeof items)[number][] = [];
    const counts = countBy(items, (item) => {
      visited.push(item);
      return item.kind;
    });
    expect(visited).toHaveLength(3);
    expect(visited[0]).toBe(first);
    expect(visited[1]).toBe(second);
    expect(visited[2]).toBe(first);
    expect([...counts]).toEqual([["a", 2], ["b", 1]]);
    expect(items).toEqual([{ kind: "a", value: 1 }, { kind: "b", value: 2 }, { kind: "a", value: 1 }]);
    expect(items[0]).toBe(first);
    expect(items[1]).toBe(second);
    expect(items[2]).toBe(first);
  });

  test("infers item and key types from readonly input", () => {
    const items = [{ kind: "open" }, { kind: "closed" }, { kind: "open" }] as const;
    const counts = countBy(items, (item) => item.kind);
    const typed: Map<"open" | "closed", number> = counts;
    expect([...typed]).toEqual([["open", 2], ["closed", 1]]);
    // @ts-expect-error Inferred keys must not widen to arbitrary strings.
    counts.get("other");
    // @ts-expect-error Counts must be numbers.
    const invalid: Map<"open" | "closed", string> = counts;
    void invalid;
  });
});
