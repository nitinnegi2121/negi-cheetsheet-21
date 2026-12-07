
class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[]}
     */
    rightSideView(root) {

        // Handle an empty tree
        if (!root) {
            return [];
        }

        let result = [];
        let queue = [root];

        let head = 0;

        while (head < queue.length) {

            // Number of nodes in the current level
            let levelSize = queue.length - head;

            for (let i = 0; i < levelSize; i++) {

                // Get the current node
                let node = queue[head++];

                // Last node of this level
                if (i === levelSize - 1) {
                    result.push(node.val);
                }

                // Add left child
                if (node.left) {
                    queue.push(node.left);
                }

                // Add right child
                if (node.right) {
                    queue.push(node.right);
                }
            }
        }

        return result;
    }
}
