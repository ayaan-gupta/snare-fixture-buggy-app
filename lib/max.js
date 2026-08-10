// Returns the largest number in `nums`. Used by GET /max.
function max(nums) {
  if (!Array.isArray(nums) || nums.some((num) => !Number.isFinite(num))) {
    throw new TypeError("nums must be an array of finite numbers");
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
