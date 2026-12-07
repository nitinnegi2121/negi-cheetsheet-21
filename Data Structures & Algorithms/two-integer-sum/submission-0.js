class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        let map = {};

        for(let i = 0; i < nums.length; i++) {

            let complement = target - nums[i];

            // Check if complement already exists
            if(map.hasOwnProperty(complement)) {
                return [map[complement], i];
            }

            // Store current number and index
            map[nums[i]] = i;
        }
    }
}