class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums: number[]): boolean {
        const n = nums.length;
        const dp = new Array(n).fill(false);
        dp[n - 1] = true;
        for (let i = n - 2; i >= 0; i--) {
            const end = Math.min(n - 1, i + nums[i]);
            for (let j = i + 1; j <= end; j++) {
                if (dp[j]) {
                    dp[i] = true;
                    break;
                }
            }
        }
        return dp[0];
    }
}
