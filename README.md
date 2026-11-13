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
