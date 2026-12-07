class Solution {
    /**
     * @param {string} s
     * @param {string} p
     * @return {boolean}
     */
    isMatch(s: string, p: string): boolean {
        const m = s.length,
            n = p.length,
            memo = {};

        const dfs = (i: number, j: number) => {
            const key = `${i}-${j}`;
            if (key in memo) return memo[key];

            if (j === n) return (memo[key] = i === m);

            let match = i < m && (s[i] === p[j] || p[j] === ".");
            if (j + 1 < n && p[j + 1] === "*") {
                return (memo[key] = dfs(i, j + 2) || (match && dfs(i + 1, j)));
            }

            if (match) return (memo[key] = dfs(i + 1, j + 1));
            return (memo[key] = false);
        };

        return dfs(0, 0);
    }
}
