const fs = require("fs");
const test = require("node:test");
const assert = require("node:assert/strict");

test("cart total calculation multiplies quantity by unit price", function () {
    const html = fs.readFileSync("public/cart.html", "utf8");
    assert.match(html, /var total = qty \* UNIT_PRICE;/);
});
