# test-factory
Repository for testing Crispy Factory

## Requirements
[Bun](https://bun.sh) 1.4 or newer. The utility has no runtime dependencies.

## Install
```sh
bun install
```

## Test
```sh
bun test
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
Any `NaN` argument throws a `TypeError`; otherwise `min > max` throws a `RangeError`.

```ts
import { clamp } from "./src/clamp";

clamp(12, 0, 10) === 10; // true
clamp(-5, 0, 10);        // 0
clamp(0.5, 0, 1);        // 0.5
```
