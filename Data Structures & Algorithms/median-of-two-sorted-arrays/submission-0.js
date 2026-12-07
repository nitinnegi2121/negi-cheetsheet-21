
class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1, nums2) {

        // Step 1: Always binary search on the smaller array
        if (nums1.length > nums2.length) {
            [nums1, nums2] = [nums2, nums1];
        }

        let m = nums1.length;
        let n = nums2.length;

        // Step 2: Calculate the number of elements
        // that should be on the left side
        let leftSize = Math.floor((m + n + 1) / 2);

        // Step 3: Initialize binary search
        let left = 0;
        let right = m;

        while (left <= right) {

            // Step 4: Find partition positions
            let i = Math.floor((left + right) / 2);
            let j = leftSize - i;

            // Step 5: Find the four boundary values
            let maxLeft1 = i === 0
                ? -Infinity
                : nums1[i - 1];

            let minRight1 = i === m
                ? Infinity
                : nums1[i];

            let maxLeft2 = j === 0
                ? -Infinity
                : nums2[j - 1];

            let minRight2 = j === n
                ? Infinity
                : nums2[j];

            // Step 6: Check whether partition is correct
            if (
                maxLeft1 <= minRight2 &&
                maxLeft2 <= minRight1
            ) {

                // Step 7: Find median
                if ((m + n) % 2 === 1) {
                    return Math.max(maxLeft1, maxLeft2);
                }

                return (
                    Math.max(maxLeft1, maxLeft2) +
                    Math.min(minRight1, minRight2)
                ) / 2;

            } else if (maxLeft1 > minRight2) {

                // Too many elements taken from nums1
                right = i - 1;

            } else {

                // Too few elements taken from nums1
                left = i + 1;
            }
        }

        return 0;
    }
}
