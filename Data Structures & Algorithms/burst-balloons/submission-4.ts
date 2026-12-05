class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxCoins(nums: number[]): number {
        nums = [1, ...nums, 1];
        const n = nums.length;
        const dp = Array.from({ length: n }, () => Array(n).fill(0));

        for (let l = n - 2; l >= 1; l--) {
            for (let r = l; r <= n - 2; r++) {
                for (let i = l; i <= r; i++) {
                    let coins = nums[l - 1] * nums[i] * nums[r + 1];
                    coins += dp[l][i - 1] + dp[i + 1][r];
                    dp[l][r] = Math.max(dp[l][r], coins);
                }
            }
        }

        return dp[1][n - 2];
    }
}
