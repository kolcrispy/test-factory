# test-factory
Repository for testing Crispy Factory

## Requirements
[Bun](https://bun.sh) 1.4 or newer. The utility has no runtime dependencies.

## Install
```sh
bun install
```

## Verification
```sh
bun run test
bun run typecheck
```

## Usage
```ts
import { slugify } from "./src/slugify";

slugify("Hello, World!");   // "hello-world"
slugify("Crème brûlée");    // "creme-brulee"
slugify("  --  ");          // ""
```

### truncateText
Counts Unicode code points, so emoji are never split. The ellipsis counts
toward the limit, and text that already fits comes back unchanged.

```ts
import { truncateText } from "./src/truncate-text";

truncateText("Hello world", 6); // "Hello…"
truncateText("Hello", 10);      // "Hello"
truncateText("Hello", 1);       // "…"
truncateText("Hello", 0);       // ""
truncateText("😀😀😀", 2);       // "😀…"
```

A negative, fractional, `NaN`, or infinite limit throws a `RangeError`.

### clamp
`clamp(value: number, min: number, max: number): number` returns the value
unchanged within inclusive bounds, otherwise the nearest bound. Equal bounds
return that bound. Negative and fractional numbers and infinities are allowed.
Any `NaN` argument or `min > max` throws a `RangeError`.

```ts
import { clamp } from "./src/clamp";

clamp(12, 0, 10) === 10; // true
clamp(-5, 0, 10);        // 0
clamp(0.5, 0, 1);        // 0.5
```

### chunkArray
`chunkArray<T>(items: readonly T[], size: number): T[][]` splits items in order
into chunks of at most `size` elements. The last chunk may be shorter; empty
input returns `[]`. A size larger than the input returns one chunk.

```ts
import { chunkArray } from "./src/chunk-array";

chunkArray([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
chunkArray([1, 2], 5);          // [[1, 2]]
chunkArray([], 2);              // []

const items: readonly string[] = ["a", "b", "c"];
chunkArray(items, 2);           // [["a", "b"], ["c"]]
```

The input is not mutated. Each chunk is a new array, but its elements retain
their original references. `size` must be a positive safe integer; zero,
negative, fractional, `NaN`, infinite, or unsafe integer sizes throw a
`RangeError`, including for empty input.

### sumBy
`sumBy<T>(items: readonly T[], valueOf: (item: T) => number): number` sums
selected values in input order, starting from zero. Empty input returns zero
without calling the selector. Input arrays and item objects are not mutated.
The selector runs exactly once per item; its errors propagate unchanged.
Negative and fractional values, `NaN`, and infinities follow normal JavaScript
numeric addition.

```ts
import { sumBy } from "./src/sum-by";

const items = [{ amount: 4 }, { amount: -1.5 }] as const;
sumBy(items, (item) => item.amount); // 2.5
sumBy([], () => 1);                // 0
```

### partition
`partition<T>(items: readonly T[], predicate: (item: T) => boolean): [T[], T[]]`
returns matching items first, nonmatching items second. Both arrays are new;
item order and references are preserved without mutating the input or objects.
The predicate runs once per item in input order, never for empty input.

```ts
import { partition } from "./src/partition";

partition([1, 2, 3, 4], (item) => item % 2 === 0); // [[2, 4], [1, 3]]
```

### countBy
`countBy<T, K extends PropertyKey>(items: readonly T[], keyOf: (item: T) => K): Map<K, number>`
counts selected keys in first-seen order. String, number and symbol keys are
supported, including `__proto__`. The selector runs once per item in input order,
never for empty input. Arrays and item references are preserved without mutation.

```ts
import { countBy } from "./src/count-by";

const items = [{ kind: "apple" }, { kind: "pear" }, { kind: "apple" }] as const;
[...countBy(items, (item) => item.kind)]; // [["apple", 2], ["pear", 1]]
countBy([], () => "unused");            // Map(0) {}
```

### zipArrays
`zipArrays<A, B>(first: readonly A[], second: readonly B[]): Array<[A, B]>` pairs
elements from `first` and `second` in order up to `Math.min(first.length, second.length)`.
Passing an empty array for either argument returns an empty array. Input arrays
are not mutated, and element references are preserved.

```ts
import { zipArrays } from "./src/zip-arrays";

zipArrays([1, 2, 3], ["a", "b"]); // [[1, "a"], [2, "b"]]
zipArrays([], ["a"]);             // []
```

### compact
`compact<T>(items: readonly (T | null | undefined)[]): T[]` returns a new array
with `null` and `undefined` removed. Order and element references are preserved
without mutating the input. Falsy values such as `0`, `false`, `""`, and `NaN`
are kept.

```ts
import { compact } from "./src/compact";

compact([1, null, 2, undefined, 0]); // [1, 2, 0]
compact([false, "", NaN]);          // [false, "", NaN]
```

### compactMap
`compactMap<T, U>(items: readonly T[], mapFn: (item: T) => U | null | undefined): U[]`
maps each item and returns a new array without `null` or `undefined` mapped
results. Input order and mapped references are preserved, and the input is not
mutated. The mapper runs exactly once per item in input order, never for empty
input. Falsy mapped values such as `0`, `false`, `""`, and `NaN` are kept.

```ts
import { compactMap } from "./src/compact-map";

compactMap([1, 2, 3, 4], (item) => (item % 2 === 0 ? item * 10 : null)); // [20, 40]
compactMap([1], () => false); // [false]
compactMap([], () => "unused"); // []
```

### takeWhile
`takeWhile<T>(items: readonly T[], predicate: (item: T) => boolean): T[]`
returns a new array of leading items for which `predicate` returns true, stopping
at the first item that fails. Evaluation short-circuits at the first false
result, so later items are never tested. Order and element references are
preserved without mutating the input. The predicate runs once per visited item
in input order and is never called again after the first false result.

```ts
import { takeWhile } from "./src/take-while";

takeWhile([1, 2, 3, 4], (item) => item < 3); // [1, 2]
takeWhile([1, 2, 3], () => true);            // [1, 2, 3]
takeWhile([], () => true);                   // []
```

<!-- ci-sync-smoke -->

<!-- advance-main-1 -->

<!-- advance-main-2 -->
