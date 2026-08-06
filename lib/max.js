// Returns the largest number in `nums`. Used by GET /max.
function max(nums) {
  // Validate input: nums must be an array of finite numbers
  if (!Array.isArray(nums)) {
    throw new Error("nums must be an array of finite numbers");
  }
  for (let j = 0; j < nums.length; j++) {
    if (!Number.isFinite(nums[j])) {
      throw new Error("nums must be an array of finite numbers");
    }
  }

  if (nums.length === 0) return null;
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > best) {
      best = nums[i];
    }
  }
  return best;
}

module.exports = { max };
