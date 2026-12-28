import { describe, expect, test } from "bun:test"; describe("ci fail smoke", () => { test("fails intentionally", () => { expect(1 + 1).toBe(3); }); });
