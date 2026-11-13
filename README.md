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
