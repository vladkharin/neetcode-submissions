class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const lengthArray = nums.length;

        const setArray = Array.from(new Set(nums));

        if (setArray.length !== lengthArray) {
            console.log(true);
            return true;
        }

        console.log(false);
        return false;
    }
}
