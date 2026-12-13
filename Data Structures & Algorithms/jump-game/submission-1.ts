class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums: number[]): boolean {
        const n = nums.length;
        const memo = new Map();
        const dfs = (i: number) => {
            if (memo.has(i)) return memo.get(i);
            if (i === n - 1) return true;
            const end = Math.min(n - 1, i + nums[i]);
            for (let j = i + 1; j <= end; j++) {
                if (dfs(j)) {
                    memo.set(i, true);
                    return true;
                }
            }
            memo.set(i, false);
            return false;
        };

        return dfs(0);
    }
}
