class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
          const lengthArray = nums.length;

  const setArray = Array.from(new Set(nums));

  if (setArray.length !== lengthArray) {
    return true;
  }

  return false;
    }
}
