class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {

        let map = {};

        for(let str of strs) {

            // Create sorted key
            let key = str.split('').sort().join('');

            // If key doesn't exist, create empty array
            if(!map[key]) {
                map[key] = [];
            }

            // Push original string
            map[key].push(str);
        }

        // Return grouped values
        return Object.values(map);
    }
}