const fs = require('fs');
const html = fs.readFileSync('public/cart.html', 'utf8');
const match = html.match(/var total = ([^;]+);/);
if (!match) process.exit(2);
const total = Function('qty', 'UNIT_PRICE', 'return ' + match[1])(2, 12.5);
process.exit(total === 25 ? 0 : 1);
