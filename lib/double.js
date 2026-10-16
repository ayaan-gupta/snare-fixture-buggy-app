// Doubles every number in nums. Used by GET /double.
function double(nums) {
  // Validate input: nums must be an array of finite numbers
  if (!Array.isArray(nums)) {
    throw new Error("nums must be an array of finite numbers");
  }
  for (let j = 0; j < nums.length; j++) {
    if (!Number.isFinite(nums[j])) {
      throw new Error("nums must be an array of finite numbers");
    }
  }

  return nums.map((n) => n * 2);
}

module.exports = { double };
