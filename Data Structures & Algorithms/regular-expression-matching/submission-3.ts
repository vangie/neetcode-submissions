class Solution {
    /**
     * @param {string} s
     * @param {string} p
     * @return {boolean}
     */
    isMatch(s: string, p: string): boolean {
        const m = s.length,
            n = p.length;
        let dp = Array(n + 1).fill(false);
        dp[n] = true;

        for (let i = m; i >= 0; i--) {
            let nextDp = Array(n + 1).fill(false);
            nextDp[n] = (i === m);
            for (let j = n - 1; j >= 0; j--) {
                const match = i < m && (s[i] === p[j] || p[j] === ".");
                if (j + 1 < n && p[j + 1] === "*") {
                    nextDp[j] = nextDp[j + 2] || (match && dp[j]);
                } else if (match) {
                    nextDp[j] = dp[j + 1];
                }
            }
            dp = nextDp;
        }

        return dp[0];
    }
}