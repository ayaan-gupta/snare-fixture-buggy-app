const test = require("node:test");
const assert = require("node:assert/strict");
const { sum } = require("../lib/sum");

test("sum adds every element, including the last one", () => {
  assert.strictEqual(sum([1, 2, 3, 4]), 10);
});

test("sum returns 0 for empty array", () => {
  assert.strictEqual(sum([]), 0);
});

test("sum handles single element", () => {
  assert.strictEqual(sum([5]), 5);
});

test("sum handles negative numbers", () => {
  assert.strictEqual(sum([-1, -2, -3, -4]), -10);
});

test("sum includes zeros in calculation", () => {
  assert.strictEqual(sum([0, 1, 0, 2]), 3);
});
