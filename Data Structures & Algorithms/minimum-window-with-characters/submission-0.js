class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {

        if (t.length > s.length) {
            return "";
        }

        let need = {};
        let window = {};

        for (let char of t) {
            need[char] = (need[char] || 0) + 1;
        }

        let required = Object.keys(need).length;
        let formed = 0;

        let left = 0;

        let minLen = Infinity;
        let minStart = 0;

        for (let right = 0; right < s.length; right++) {

            let char = s[right];

            window[char] = (window[char] || 0) + 1;

            if (
                need[char] &&
                window[char] === need[char]
            ) {
                formed++;
            }

            while (formed === required) {

                if (
                    right - left + 1 < minLen
                ) {
                    minLen = right - left + 1;
                    minStart = left;
                }

                let leftChar = s[left];

                window[leftChar]--;

                if (
                    need[leftChar] &&
                    window[leftChar] < need[leftChar]
                ) {
                    formed--;
                }

                left++;
            }
        }

        return minLen === Infinity
            ? ""
            : s.substring(
                minStart,
                minStart + minLen
            );
    }
}