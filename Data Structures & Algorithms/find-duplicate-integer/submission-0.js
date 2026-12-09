
class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findDuplicate(nums) {

        // Phase 1: Find the meeting point inside the cycle
        let slow = nums[0];
        let fast = nums[0];

        while (true) {

            // Slow moves one step
            slow = nums[slow];

            // Fast moves two steps
            fast = nums[nums[fast]];

            // Stop when both pointers meet
            if (slow === fast) {
                break;
            }
        }

        // Phase 2: Find the entrance of the cycle
        slow = nums[0];

        while (slow !== fast) {

            slow = nums[slow];

            fast = nums[fast];
        }

        // The cycle entrance is the duplicate
        return slow;
    }
}
