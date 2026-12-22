class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */

    
    groupAnagrams(strs) {
        function getKey(str) {
            const count = new Array(26).fill(0);
            for (const char of str) {
                count[char.charCodeAt(0) - 97]++;
            }
            return count.join('#');
        }

        const groups = new Map();
        for (const str of strs) {
            const key = getKey(str);
            if (!groups.has(key)) {
                groups.set(key, []);
            }
            groups.get(key).push(str);
        }
        return Array.from(groups.values());
    }
}
