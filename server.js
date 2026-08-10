const express = require("express");
const path = require("path");
const { sum } = require("./lib/sum");
const { average } = require("./lib/average");
const { double } = require("./lib/double");
const { max } = require("./lib/max");
const { track } = require("./lib/analytics");

const app = express();

function parseNums(req) {
  const rawNums = req.query.nums;
  const values = Array.isArray(rawNums) ? rawNums : [rawNums];
  const nums = values.flatMap((value) => String(value).split(",")).map(Number);
  if (nums.some((num) => !Number.isFinite(num))) {
    const error = new Error("nums must contain only finite numbers");
    error.status = 400;
    throw error;
  }
  return nums;
}

app.use(express.static(path.join(__dirname, "public")));

app.get("/sum", (req, res) => {
  const nums = parseNums(req);
  const result = sum(nums);
  track("sum_computed", { count: nums.length });
  res.json({ sum: result });
});

app.get("/average", (req, res) => {
  const nums = parseNums(req);
  res.json({ average: average(nums) });
});

app.get("/double", (req, res) => {
  const nums = parseNums(req);
  res.json({ doubled: double(nums) });
});

app.get("/max", (req, res) => {
  const nums = parseNums(req);
  res.json({ max: max(nums) });
});

app.use((err, req, res, next) => {
  if (err.status === 400) return res.status(400).json({ error: err.message });
  next(err);
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`snare-fixture-buggy-app listening on ${port}`));
}

module.exports = { app };
