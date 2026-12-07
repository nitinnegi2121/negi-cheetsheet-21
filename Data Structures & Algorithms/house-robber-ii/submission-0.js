class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {

         if (nums.length === 1) {
        return nums[0];
    }

          function robRange(start, end) {

        let first = 0;
        let second = 0;

        for (let i = start; i <= end; i++) {

            let current = Math.max(
                second,
                first + nums[i]
            );

            first = second;
            second = current;
        }

        return second;
    }
          return Math.max(
        robRange(0, nums.length - 2),
        robRange(1, nums.length - 1)
    );
    }
}

