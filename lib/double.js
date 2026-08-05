// Doubles every number in nums. Used by GET /double.
function double(nums) {
  // Fixed: changed from n + 1 to n * 2 to actually double the numbers.
  return nums.map((n) => n * 2);
}

module.exports = { double };
