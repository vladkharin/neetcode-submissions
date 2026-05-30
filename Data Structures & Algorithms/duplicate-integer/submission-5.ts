class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const lengthArray = nums.length;

        console.log(new Set(nums).size !== nums.length);
        return new Set(nums).size !== nums.length;
    }
}
