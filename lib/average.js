// Computes the average of nums. Used by GET /average.
function average(nums) {
  // Validate input: nums must be an array of finite numbers
  if (!Array.isArray(nums)) {
    throw new Error("nums must be an array of finite numbers");
  }
  for (let j = 0; j < nums.length; j++) {
    if (!Number.isFinite(nums[j])) {
      throw new Error("nums must be an array of finite numbers");
    }
  }

  if (nums.length === 0) return 0;
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total += nums[i];
  }
  return total / nums.length;
}

module.exports = { average };
