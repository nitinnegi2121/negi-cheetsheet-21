class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {

        if (s1.length > s2.length) {
            return false;
        }

        let s1Count = new Array(26).fill(0);
        let windowCount = new Array(26).fill(0);

        for (let i = 0; i < s1.length; i++) {
            s1Count[s1.charCodeAt(i) - 97]++;
            windowCount[s2.charCodeAt(i) - 97]++;
        }

        let matches = 0;

        for (let i = 0; i < 26; i++) {
            if (s1Count[i] === windowCount[i]) {
                matches++;
            }
        }

        let left = 0;

        for (let right = s1.length; right < s2.length; right++) {

            if (matches === 26) {
                return true;
            }

            let index = s2.charCodeAt(right) - 97;

            windowCount[index]++;

            if (windowCount[index] === s1Count[index]) {
                matches++;
            } else if (
                windowCount[index] === s1Count[index] + 1
            ) {
                matches--;
            }

            index = s2.charCodeAt(left) - 97;

            windowCount[index]--;

            if (windowCount[index] === s1Count[index]) {
                matches++;
            } else if (
                windowCount[index] === s1Count[index] - 1
            ) {
                matches--;
            }

            left++;
        }

        return matches === 26;
    }
}