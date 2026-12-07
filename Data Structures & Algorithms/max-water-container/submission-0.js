class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {

        let left = 0;
        let right = heights.length - 1;

        let maxWater = 0;

        while(left < right) {

            let width = right - left;

            let currentHeight =
                Math.min(
                    heights[left],
                    heights[right]
                );

            let area = width * currentHeight;

            maxWater = Math.max(maxWater, area);

            if(heights[left] < heights[right]) {
                left++;
            } else {
                right--;
            }
        }

        return maxWater;
    }
}