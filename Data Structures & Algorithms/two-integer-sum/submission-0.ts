class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const prevMap = new Map<number, number>();

        for (let i = 0; i < nums.length; i++) {
            const currentNum = nums[i];
            const neededNum = target - currentNum;

            if (prevMap.has(neededNum)) {
            return [prevMap.get(neededNum)!, i];
            }

            prevMap.set(currentNum, i);
        }

        return [];
    }
}
