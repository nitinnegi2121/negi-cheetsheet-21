
class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    goodNodes(root) {

        function dfs(node, maxSoFar) {

            // Base case
            if (!node) {
                return 0;
            }

            // Check whether the current node is good
            let count = 0;

            if (node.val >= maxSoFar) {
                count = 1;
            }

            // Update maximum value along this path
            let newMax = Math.max(maxSoFar, node.val);

            // Explore left and right subtrees
            count += dfs(node.left, newMax);

            count += dfs(node.right, newMax);

            return count;
        }

        return dfs(root, -Infinity);
    }
}
