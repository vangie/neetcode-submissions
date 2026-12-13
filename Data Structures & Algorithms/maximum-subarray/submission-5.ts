class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums: number[]): number {
        const n = nums.length;
        const dfs = (l: number, r: number): number => {
            if (l > r) return -Infinity;
            let m = (l + r) >> 1;
            let leftSum = 0,
                rightSum = 0,
                curSum = 0;

            for (let i = m - 1; i >= l; i--) {
                curSum += nums[i];
                leftSum = Math.max(leftSum, curSum);
            }
            curSum = 0;
            for (let i = m + 1; i <= r; i++) {
                curSum += nums[i];
                rightSum = Math.max(rightSum, curSum);
            }

            return Math.max(dfs(l, m - 1), dfs(m + 1, r), leftSum + nums[m] + rightSum);
        };

        return dfs(0, n - 1);
    }
}
