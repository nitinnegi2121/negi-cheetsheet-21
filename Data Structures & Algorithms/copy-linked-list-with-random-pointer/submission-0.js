
/**
 * class Node {
 *   constructor(val, next = null, random = null) {
 *     this.val = val;
 *     this.next = next;
 *     this.random = random;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {

        // Step 1: Handle empty list
        if (head === null) {
            return null;
        }

        // Step 2: Create a Map
        let map = new Map();

        // Step 3: Create a new node for every original node
        let current = head;

        while (current !== null) {
            map.set(current, new Node(current.val));
            current = current.next;
        }

        // Step 4: Connect next and random pointers
        current = head;

        while (current !== null) {

            let copy = map.get(current);

            copy.next = current.next === null
                ? null
                : map.get(current.next);

            copy.random = current.random === null
                ? null
                : map.get(current.random);

            current = current.next;
        }

        // Step 5: Return the copied head
        return map.get(head);
    }
}
