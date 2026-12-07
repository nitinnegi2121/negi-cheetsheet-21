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
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
        if (lists === null || lists.length === 0) return null;

        let merged = null;

        for (let i = 0; i < lists.length; i++) {
            merged = this.mergeTwoLists(merged, lists[i]);
        }

        return merged;
    }

    mergeTwoLists(list1, list2) {
        const dummy = new ListNode(-1);
        let tail = dummy;

        while (list1 !== null && list2 !== null) {
            if (list1.val <= list2.val) {
                tail.next = list1;
                list1 = list1.next;
            } else {
                tail.next = list2;
                list2 = list2.next;
            }
            tail = tail.next;
        }

        tail.next = (list1 !== null) ? list1 : list2;

        return dummy.next;
    }
}