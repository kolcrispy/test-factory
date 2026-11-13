import { describe, expect, test } from "bun:test";

import { slugify } from "../src/slugify";

describe("slugify", () => {
  test("lowercases words and separates them with hyphens", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  test("trims surrounding whitespace", () => {
    expect(slugify("  Hello World  ")).toBe("hello-world");
  });

  test("collapses repeated separators into one hyphen", () => {
    expect(slugify("Hello ---   World!!!")).toBe("hello-world");
  });

  test("drops leading and trailing hyphens", () => {
    expect(slugify("-- Hello World --")).toBe("hello-world");
  });

  test("folds accented Latin characters to ASCII", () => {
    expect(slugify("Crème brûlée")).toBe("creme-brulee");
  });

  test("keeps digits and separates them from words", () => {
    expect(slugify("Version 2.0 of Bun")).toBe("version-2-0-of-bun");
    expect(slugify("Top 10 2024")).toBe("top-10-2024");
  });

  test("returns an empty string for empty input", () => {
    expect(slugify("")).toBe("");
    expect(slugify("   ")).toBe("");
  });

  test("returns an empty string for punctuation-only input", () => {
    expect(slugify("!!!???...")).toBe("");
  });
});
