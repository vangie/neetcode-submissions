class Solution {
    /**
     * @param {number[]} hand
     * @param {number} groupSize
     * @return {boolean}
     */
    isNStraightHand(hand: number[], groupSize: number): boolean {
        const n = hand.length;
        if (n % groupSize !== 0) return false;

        const cnt = {};
        for (const c of hand) {
            cnt[c] = (cnt[c] ?? 0) + 1;
        }

        const minPQ = new MinPriorityQueue();
        for (const key in cnt) {
            minPQ.push(Number(key));
        }

        while (!minPQ.isEmpty()) {
            const first = minPQ.front();
            for (let i = first; i < first + groupSize; i++) {
                if (!(i in cnt) || cnt[i] === 0) {
                    return false;
                }
                cnt[i] -= 1;
                if (cnt[i] === 0) {
                    if (i !== minPQ.front()) {
                        return false;
                    }
                    minPQ.pop();
                }
            }
        }
        return true;
    }
}
