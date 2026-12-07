class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {

        let deque = [];
        let result = [];

        for(let i = 0; i < nums.length; i++) {

            // Remove indices outside window
            while(
                deque.length &&
                deque[0] <= i - k
            ) {
                deque.shift();
            }

            // Maintain decreasing order
            while(
                deque.length &&
                nums[deque[deque.length - 1]] < nums[i]
            ) {
                deque.pop();
            }

            deque.push(i);

            // Window formed
            if(i >= k - 1) {
                result.push(
                    nums[deque[0]]
                );
            }
        }

        return result;
    }
}