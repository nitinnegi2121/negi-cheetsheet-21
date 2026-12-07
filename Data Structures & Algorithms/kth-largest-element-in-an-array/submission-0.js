class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums, k) {

        const target = nums.length - k;

        function quickSelect(left, right) {

            const pivot = nums[right];

            let p = left;

            for (let i = left; i < right; i++) {

                if (nums[i] <= pivot) {

                    [nums[i], nums[p]] = [nums[p], nums[i]];

                    p++;
                }
            }

            [nums[p], nums[right]] = [nums[right], nums[p]];

            if (p < target) {
                return quickSelect(p + 1, right);
            }

            if (p > target) {
                return quickSelect(left, p - 1);
            }

            return nums[p];
        }

        return quickSelect(0, nums.length - 1);
    }
}