class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const result = [];
        const map = new Map<string, string[]>();

        for(let str of strs) {
            const newStr = str.split("").sort().join("");
            if(!map.has(newStr)) {
                map.set(newStr, [str]);
                continue;
            }
            map.set(newStr, [...map.get(newStr), str]);
        }

        return [...map.values()];
    }
}
