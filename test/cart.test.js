const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

const html = fs.readFileSync("public/cart.html", "utf8");
const match = html.match(/var total = ([^;]+);/);

assert.ok(match, "cart handler should calculate a total");
const calculateTotal = Function("qty", "UNIT_PRICE", "return " + match[1]);

test("cart total multiplies quantity by unit price", () => {
  assert.strictEqual(calculateTotal(2, 12.5), 25);
  assert.strictEqual(calculateTotal(4, 12.5), 50);
});
