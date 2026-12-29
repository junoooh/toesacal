import test from "node:test";
import assert from "node:assert/strict";
import { reverseIncludedWage } from "../src/lib/calculations/holidayPay.ts";

test("12,600 includes 2,100 in holiday pay per worked hour", () => {
  const result = reverseIncludedWage(12600);
  assert.equal(result.base, 10500);
  assert.deepEqual(result.comparisons.map(c => [c.year, c.difference]), [[2026, 180], [2027, -200]]);
});

for (const [year, threshold] of [[2026, 12384], [2027, 12840]]) {
  test(year + " comparison uses unrounded base pay", () => {
    const compare = wage => reverseIncludedWage(wage).comparisons.find(c => c.year === year);
    assert.equal(compare(threshold).includedMinimum, threshold);
    assert.equal(compare(threshold).difference, 0);
    assert.equal(compare(threshold - 1).difference, -5 / 6);
    assert.equal(compare(threshold + 1).difference, 5 / 6);
  });
}

test("reject invalid wages", () => {
  for (const wage of [0, -1, NaN, Infinity, 123.5]) assert.equal(reverseIncludedWage(wage), null);
});
