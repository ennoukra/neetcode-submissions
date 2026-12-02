class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const map = new Map<number, number>();
        const result = [];
        for(let num of nums) {
            if(!map.get(num)) {
                map.set(num, 1);
                continue;
            }

            map.set(num, map.get(num) + 1);
        }

        console.log(map);
        const sortedMap = new Map([...map].sort((a, b) => b[1] - a[1]));
        while(k > 0 && sortedMap.size > 0) {
            const [key, value] = sortedMap.entries().next().value;
            result.push(key);
            sortedMap.delete(key);
            k--;
        }

        return result;
    }
}
