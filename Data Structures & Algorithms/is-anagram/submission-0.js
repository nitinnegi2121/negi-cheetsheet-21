class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {

        // Length must be same
        if(s.length !== t.length) {
            return false;
        }

        let count = {};

        // Count characters from s
        for(let char of s) {
            count[char] = (count[char] || 0) + 1;
        }

        // Remove characters using t
        for(let char of t) {

            if(!count[char]) {
                return false;
            }

            count[char]--;
        }

        return true;
    }
}