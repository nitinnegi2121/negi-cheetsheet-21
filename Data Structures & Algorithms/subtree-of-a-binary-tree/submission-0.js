class Solution {

    isSubtree(root, subRoot) {

        if (root === null) {
            return false;
        }

        if (this.isSame(root, subRoot)) {
            return true;
        }

        return this.isSubtree(root.left, subRoot) ||
               this.isSubtree(root.right, subRoot);
    }

    isSame(tree1, tree2) {

        if (tree1 === null && tree2 === null) {
            return true;
        }

        if (tree1 === null || tree2 === null) {
            return false;
        }

        if (tree1.val !== tree2.val) {
            return false;
        }

        return this.isSame(tree1.left, tree2.left) &&
               this.isSame(tree1.right, tree2.right);
    }
}