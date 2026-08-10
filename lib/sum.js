// Sums every number in `nums`. Used by GET /sum.
function sum(nums) {
  if (!Array.isArray(nums) || nums.some((num) => !Number.isFinite(num))) {
    throw new TypeError("nums must be an array of finite numbers");
  }
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total += nums[i];
  }
  return total;
}

module.exports = { sum };
