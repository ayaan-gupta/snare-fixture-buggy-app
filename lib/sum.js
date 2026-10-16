// Sums every number in `nums`. Used by GET /sum.
function sum(nums) {
  // Validate input: nums must be an array of finite numbers
  if (!Array.isArray(nums)) {
    throw new Error("nums must be an array of finite numbers");
  }
  for (let j = 0; j < nums.length; j++) {
    if (!Number.isFinite(nums[j])) {
      throw new Error("nums must be an array of finite numbers");
    }
  }

  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total += nums[i];
  }
  return total;
}

module.exports = { sum };
