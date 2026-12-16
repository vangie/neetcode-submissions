class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    jump(nums: number[]): number {
        const n = nums.length;
        const memo = Array(n).fill(-1);
        const dfs = (i: number): number => {
            if (i === n - 1) return 0;
            if (nums[i] === 0) return Infinity;
            if(memo[i] !== -1) return memo[i];

            let res = Infinity;
            const end = Math.min(n - 1, i + nums[i]);

            for (let j = i + 1; j <= end; j++) {
                res = Math.min(res, 1 + dfs(j));
            }
            return memo[i] = res;
        };

        return dfs(0);
    }
}
