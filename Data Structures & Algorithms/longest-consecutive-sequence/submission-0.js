class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {

        let set = new Set(nums);

        let longest = 0;

        for(let num of set) {

            // Start of sequence
            if(!set.has(num - 1)) {

                let currentNum = num;
                let currentLength = 1;

                // Expand sequence
                while(set.has(currentNum + 1)) {
                    currentNum++;
                    currentLength++;
                }

                longest = Math.max(longest, currentLength);
            }
        }

        return longest;
    }
}