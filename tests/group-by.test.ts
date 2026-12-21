import { describe, expect, test } from "bun:test";

import { groupBy } from "../src/group-by";

describe("groupBy", () => {
  test("returns an empty Map without calling keyOf", () => {
    const items: readonly number[] = Object.freeze([]);
    const groups = groupBy(items, () => {
      throw new Error("empty input must not invoke keyOf");
    });
    expect(groups).toBeInstanceOf(Map);
    expect(groups.size).toBe(0);
  });

  test("groups items in first-seen key order while preserving item order", () => {
    const items = [
      { kind: "pear", id: 1 },
      { kind: "apple", id: 2 },
      { kind: "pear", id: 3 },
      { kind: "plum", id: 4 },
      { kind: "apple", id: 5 },
      { kind: "pear", id: 6 },
    ];
    const groups = groupBy(items, (item) => item.kind);
    expect([...groups]).toEqual([
      ["pear", [{ kind: "pear", id: 1 }, { kind: "pear", id: 3 }, { kind: "pear", id: 6 }]],
      ["apple", [{ kind: "apple", id: 2 }, { kind: "apple", id: 5 }]],
      ["plum", [{ kind: "plum", id: 4 }]],
    ]);
  });

  test("keeps string, number and symbol keys distinct and handles __proto__ safely", () => {
    const first = Symbol("same");
    const second = Symbol("same");
    const entries = [
      { key: "__proto__" as const, id: 1 },
      { key: 2 as const, id: 2 },
      { key: "2" as const, id: 3 },
      { key: first, id: 4 },
      { key: second, id: 5 },
      { key: 1 as const, id: 6 },
      { key: "__proto__" as const, id: 7 },
      { key: first, id: 8 },
      { key: 2 as const, id: 9 },
    ];
    const groups = groupBy(entries, (entry) => entry.key);
    expect([...groups]).toEqual([
      ["__proto__", [entries[0], entries[6]]],
      [2, [entries[1], entries[8]]],
      ["2", [entries[2]]],
      [first, [entries[3], entries[7]]],
      [second, [entries[4]]],
      [1, [entries[5]]],
    ]);
    expect(groups.get("__proto__")).toEqual([entries[0], entries[6]]);
    expect(groups.get(first)).toEqual([entries[3], entries[7]]);
    expect(groups.get(second)).toEqual([entries[4]]);
  });

  test("visits each item once in order, preserves references, and returns mutable group arrays", () => {
    const first = Object.freeze({ kind: "a", value: 1 });
    const second = Object.freeze({ kind: "b", value: 2 });
    const third = Object.freeze({ kind: "a", value: 3 });
    const items = Object.freeze([first, second, third]);
    const visited: (typeof items)[number][] = [];
    const groups = groupBy(items, (item) => {
      visited.push(item);
      return item.kind;
    });
    expect(visited).toHaveLength(3);
    expect(visited[0]).toBe(first);
    expect(visited[1]).toBe(second);
    expect(visited[2]).toBe(third);

    const groupA = groups.get("a");
    const groupB = groups.get("b");
    expect(groupA).toEqual([first, third]);
    expect(groupB).toEqual([second]);
    expect(groupA?.[0]).toBe(first);
    expect(groupA?.[1]).toBe(third);
    expect(groupB?.[0]).toBe(second);

    groupA?.pop();
    expect(groupA).toEqual([first]);
    expect(items).toEqual([{ kind: "a", value: 1 }, { kind: "b", value: 2 }, { kind: "a", value: 3 }]);
    expect(items[0]).toBe(first);
    expect(items[1]).toBe(second);
    expect(items[2]).toBe(third);
  });

  test("propagates keyOf errors unchanged and stops iteration", () => {
    for (const error of [new Error("keyOf failed"), { reason: "failure" }, undefined]) {
      const seen: number[] = [];
      let caught = false;
      try {
        groupBy([1, 2, 3], (value) => {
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

  test("infers item and key types from readonly input", () => {
    const first = { kind: "open", id: 1 } as const;
    const second = { kind: "closed", id: 2 } as const;
    const third = { kind: "open", id: 3 } as const;
    const items = [first, second, third] as const;
    const groups = groupBy(items, (item) => item.kind);
    const typed: Map<"open" | "closed", (typeof items)[number][]> = groups;
    expect([...typed]).toEqual([
      ["open", [first, third]],
      ["closed", [second]],
    ]);
    // @ts-expect-error Inferred keys must not widen to arbitrary strings.
    groups.get("other");
    // @ts-expect-error Grouped values must be arrays of items, not counts.
    const invalid: Map<"open" | "closed", number> = groups;
    void invalid;
  });
});