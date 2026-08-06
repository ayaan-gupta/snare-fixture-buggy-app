const express = require("express");
const path = require("path");
const { sum } = require("./lib/sum");
const { average } = require("./lib/average");
const { double } = require("./lib/double");
const { max } = require("./lib/max");
const { track } = require("./lib/analytics");

const app = express();

app.use(express.static(path.join(__dirname, "public")));

app.get("/sum", (req, res) => {
  try {
    const nums = String(req.query.nums || "")
      .split(",")
      .filter(Boolean)
      .map(Number);
    const result = sum(nums);
    track("sum_computed", { count: nums.length });
    res.json({ sum: result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/average", (req, res) => {
  try {
    const nums = String(req.query.nums || "")
      .split(",")
      .filter(Boolean)
      .map(Number);
    const result = average(nums);
    track("average_computed", { count: nums.length });
    res.json({ average: result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/double", (req, res) => {
  try {
    const nums = String(req.query.nums || "")
      .split(",")
      .filter(Boolean)
      .map(Number);
    const result = double(nums);
    track("double_computed", { count: nums.length });
    res.json({ doubled: result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get("/max", (req, res) => {
  try {
    const nums = String(req.query.nums || "")
      .split(",")
      .filter(Boolean)
      .map(Number);
    const result = max(nums);
    track("max_computed", { count: nums.length });
    res.json({ max: result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`snare-fixture-buggy-app listening on ${port}`));
}

module.exports = { app };
