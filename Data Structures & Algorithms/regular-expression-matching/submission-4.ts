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
            let dp1 = dp[n];
            dp[n] = (i === m);
            for (let j = n - 1; j >= 0; j--) {
                const match = i < m && (s[i] === p[j] || p[j] === ".");
                let res = false;
                if (j + 1 < n && p[j + 1] === "*") {
                    res = dp[j + 2] || (match && dp[j]);
                } else if (match) {
                    res = dp1;
                }
                dp1 = dp[j];
                dp[j] = res;
            }
        }

        return dp[0];
    }
}