import { describe, expect, test } from "bun:test";

import { clamp } from "../src/clamp";

describe("clamp", () => {
  test("returns interior and inclusive boundary values unchanged", () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(0, 0, 10)).toBe(0);
    expect(clamp(10, 0, 10)).toBe(10);
    expect(clamp(-0, -1, 1)).toBe(-0);
  });

  test("clamps values below and above the bounds", () => {
    expect(clamp(-2, 0, 10)).toBe(0);
    expect(clamp(12, 0, 10)).toBe(10);
  });

  test("returns an equal bound for values on either side or at it", () => {
    expect(clamp(2, 3, 3)).toBe(3);
    expect(clamp(3, 3, 3)).toBe(3);
    expect(clamp(4, 3, 3)).toBe(3);
  });

  test("handles negative numbers and fractional bounds", () => {
    expect(clamp(-5, -10, -2)).toBe(-5);
    expect(clamp(-12, -10, -2)).toBe(-10);
    expect(clamp(-1, -10, -2)).toBe(-2);
    expect(clamp(0.25, -0.5, 0.75)).toBe(0.25);
    expect(clamp(-0.75, -0.5, 0.75)).toBe(-0.5);
    expect(clamp(1.25, -0.5, 0.75)).toBe(0.75);
  });

  test("rejects reversed finite and infinite bounds", () => {
    expect(() => clamp(5, 10, 0)).toThrow(RangeError);
    expect(() => clamp(0, Infinity, -Infinity)).toThrow(RangeError);
  });

  test("rejects NaN in each argument before validating bound order", () => {
    expect(() => clamp(NaN, 0, 10)).toThrow(RangeError);
    expect(() => clamp(5, NaN, 10)).toThrow(RangeError);
    expect(() => clamp(5, 0, NaN)).toThrow(RangeError);
    expect(() => clamp(NaN, 10, 0)).toThrow(RangeError);
  });

  test("clamps infinite values to finite bounds", () => {
    expect(clamp(-Infinity, 0, 10)).toBe(0);
    expect(clamp(Infinity, 0, 10)).toBe(10);
  });

  test("allows unbounded and one-sided infinite ranges", () => {
    expect(clamp(5, -Infinity, Infinity)).toBe(5);
    expect(clamp(-Infinity, -Infinity, Infinity)).toBe(-Infinity);
    expect(clamp(Infinity, -Infinity, Infinity)).toBe(Infinity);
    expect(clamp(12, -Infinity, 10)).toBe(10);
    expect(clamp(-2, 0, Infinity)).toBe(0);
  });

  test("allows equal infinite bounds", () => {
    expect(clamp(5, Infinity, Infinity)).toBe(Infinity);
    expect(clamp(Infinity, Infinity, Infinity)).toBe(Infinity);
    expect(clamp(-Infinity, Infinity, Infinity)).toBe(Infinity);
    expect(clamp(5, -Infinity, -Infinity)).toBe(-Infinity);
    expect(clamp(-Infinity, -Infinity, -Infinity)).toBe(-Infinity);
    expect(clamp(Infinity, -Infinity, -Infinity)).toBe(-Infinity);
  });
});
