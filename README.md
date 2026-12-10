# Roman Numeral Generator

Converts integer numbers from 1 to 3999 into uppercase Roman numerals.

## Requirements

Node.js 24 or later. No dependencies to install.

## Usage

```js
import romanNumeralGenerator from "./src/romanNumeralGenerator.js";

romanNumeralGenerator(1492); // "MCDXCII"
```

Unsupported inputs throw a `RangeError`. Numeric strings and fractions are rejected rather than converted or rounded.

## Tests

```bash
npm test
```

To rerun tests when files change:

```bash
npm run test:watch
```

Tests cover valid boundaries, subtractive pairs, repeated symbols and invalid inputs.

## Browser example

From the project directory, run:

```bash
npx --yes http-server . -p 8080 -c-1
```

Open http://localhost:8080/examples/browser.html to view the browser test results. This command downloads a development server; the generator itself has no dependencies.

## Approach

The function makes one pass through a descending table of values and symbols, including subtractive pairs. It calculates how many copies of each symbol are needed and stops when the remainder reaches zero.

It checks at most 13 entries, with bounded time and memory use for the supported range. The same ES module is used in Node and the browser.
