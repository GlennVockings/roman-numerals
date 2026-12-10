import { test } from "node:test";
import assert from "node:assert/strict";
import romanNumeralGenerator from "../src/romanNumeralGenerator.js";

const cases = [
  [1, "I"],
  [4, "IV"],
  [333, "CCCXXXIII"],
  [999, "CMXCIX"],
  [1492, "MCDXCII"],
  [3999, "MMMCMXCIX"],
];

for (const [input, expected] of cases) {
  test(`converts ${input} to ${expected}`, () => {
    assert.equal(romanNumeralGenerator(input), expected);
  });
}

test("rejects numbers above 3999", () => {
  assert.throws(() => romanNumeralGenerator(5352), RangeError);
});

test("rejects numbers below 0", () => {
  assert.throws(() => romanNumeralGenerator(-20), RangeError);
});

test("rejects 0", () => {
  assert.throws(() => romanNumeralGenerator(0), RangeError);
});

test("rejects fractions", () => {
  assert.throws(() => romanNumeralGenerator(1 / 2), RangeError);
});

test("rejects non numbers", () => {
  assert.throws(() => romanNumeralGenerator("1"), RangeError);
});

test("rejects undefined", () => {
  assert.throws(() => romanNumeralGenerator(undefined), RangeError);
});
