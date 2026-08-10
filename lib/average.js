// Computes the average of nums. Used by GET /average.
function average(nums) {
  if (!Array.isArray(nums) || nums.some((num) => !Number.isFinite(num))) {
    throw new TypeError("nums must be an array of finite numbers");
  }
  if (nums.length === 0) return 0;
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total += nums[i];
  }
  return total / nums.length;
}

module.exports = { average };
