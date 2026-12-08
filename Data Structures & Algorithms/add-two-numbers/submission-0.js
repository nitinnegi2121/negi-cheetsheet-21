
/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {

        // Step 1: Create a dummy node
        let dummy = new ListNode(0);

        // Step 2: Keep a pointer to build the result
        let current = dummy;

        // Step 3: Initially, there is no carry
        let carry = 0;

        // Step 4: Continue while either list has nodes
        // or a carry remains
        while (l1 !== null || l2 !== null || carry > 0) {

            // Step 5: Get the current values
            let val1 = l1 !== null ? l1.val : 0;
            let val2 = l2 !== null ? l2.val : 0;

            // Step 6: Add both values and the previous carry
            let sum = val1 + val2 + carry;

            // Step 7: Calculate digit and new carry
            let digit = sum % 10;
            carry = Math.floor(sum / 10);

            // Step 8: Create a new result node
            let newNode = new ListNode(digit);

            // Step 9: Attach the new node
            current.next = newNode;

            // Step 10: Move the result pointer
            current = current.next;

            // Step 11: Move the original list pointers
            if (l1 !== null) {
                l1 = l1.next;
            }

            if (l2 !== null) {
                l2 = l2.next;
            }
        }

        // Step 12: Return the actual result, not the dummy
        return dummy.next;
    }
}
