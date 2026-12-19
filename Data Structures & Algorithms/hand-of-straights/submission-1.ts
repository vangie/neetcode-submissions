class Solution {
    /**
     * @param {number[]} hand
     * @param {number} groupSize
     * @return {boolean}
     */
    isNStraightHand(hand: number[], groupSize: number): boolean {
        const n = hand.length;
        if (n % groupSize !== 0) {
            return false;
        }
        const cnt = new Map();
        hand.forEach((num) => cnt.set(num, (cnt.get(num) ?? 0) + 1));

        let q = new Queue();
        let lastNum = -1,
            openGroups = 0;

        Array.from(cnt.keys())
            .sort((a, b) => a - b)
            .forEach((num) => {
                if((openGroups > 0 && num > lastNum + 1) || openGroups > cnt.get(num)) return false;
                q.push(cnt.get(num) - openGroups);
                lastNum = num;
                openGroups = cnt.get(num);

                if(q.size() === groupSize) {
                    openGroups -= q.pop();
                }
            });

        return openGroups === 0;
    }
}
