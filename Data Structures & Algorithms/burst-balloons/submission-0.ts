class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxCoins(nums: number[]): number {
        nums.unshift(1);
        nums.push(1);
        const n = nums.length;
        const dp = Array.from({ length: n }, () => Array(n).fill(-1));

        const dfs = (l: number, r: number) => {
            if (l > r) return 0;
            if (dp[l][r] !== -1) return dp[l][r];

            dp[l][r] = 0;
            for (let i = l; i <= r; i++) {
                let coins = nums[l - 1] * nums[i] * nums[r + 1];
                coins += dfs(l, i - 1) + dfs(i + 1, r);
                dp[l][r] = Math.max(dp[l][r], coins);
            }
            return dp[l][r];
        };
        return dfs(1, n - 2);
    }
}
