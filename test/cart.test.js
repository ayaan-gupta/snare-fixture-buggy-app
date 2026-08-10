const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

const cart = fs.readFileSync("public/cart.html", "utf8");

test("cart total multiplies unit price by quantity", () => {
  const match = cart.match(/var total = ([^;]+);/);
  assert.ok(match);
  const expression = match[1].replace(/\bqty\b/g, "4").replace(/\bUNIT_PRICE\b/g, "12.5");
  assert.equal(Function(`return ${expression}`)(), 50);
});
