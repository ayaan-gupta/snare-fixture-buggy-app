const fs = require("fs");
const assert = require("assert");

const html = fs.readFileSync("public/cart.html", "utf8");
const match = html.match(/var total = ([^;]+);/);
assert(match, "cart total calculation should exist");

const total = Function("qty", "UNIT_PRICE", "return " + match[1])(4, 12.5);
assert.strictEqual(total, 50);
