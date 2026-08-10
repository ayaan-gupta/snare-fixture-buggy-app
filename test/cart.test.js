const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

const cart = fs.readFileSync("public/cart.html", "utf8");

test("cart total multiplies quantity by unit price", () => {
  assert.match(cart, /var total = qty \* UNIT_PRICE;/);
  assert.match(cart, /total\.toFixed\(2\)/);
});
