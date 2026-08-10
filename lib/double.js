// Doubles every number in nums. Used by GET /double.
function double(nums) {
  if (!Array.isArray(nums) || nums.some((num) => !Number.isFinite(num))) {
    throw new TypeError("nums must be an array of finite numbers");
  }
  return nums.map((n) => n * 2);
}

module.exports = { double };
