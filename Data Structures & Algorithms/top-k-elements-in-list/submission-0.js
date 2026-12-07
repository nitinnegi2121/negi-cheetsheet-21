class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {

        let count = {};

        // Step 1: Count frequency
        for(let num of nums) {
            count[num] = (count[num] || 0) + 1;
        }

        // Step 2: Sort by frequency
        let sorted = Object.entries(count).sort((a, b) => b[1] - a[1]);

        // Step 3: Take top k elements
        let result = [];

        for(let i = 0; i < k; i++) {
            result.push(Number(sorted[i][0]));
        }

        return result;
    }
}