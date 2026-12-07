
class KthLargest {
    constructor(k, nums) {
        this.k = k;
        this.heap = [];

        // Add all initial numbers
        for (let num of nums) {
            this.add(num);
        }
    }

    // Insert a value into Min Heap
    push(val) {
        this.heap.push(val);

        let i = this.heap.length - 1;

        // Heapify up
        while (i > 0) {
            let parent = Math.floor((i - 1) / 2);

            if (this.heap[parent] <= this.heap[i]) {
                break;
            }

            [this.heap[parent], this.heap[i]] =
                [this.heap[i], this.heap[parent]];

            i = parent;
        }
    }

    // Remove the smallest value
    pop() {
        if (this.heap.length === 1) {
            return this.heap.pop();
        }

        let smallest = this.heap[0];

        let last = this.heap.pop();

        this.heap[0] = last;

        let i = 0;

        // Heapify down
        while (true) {
            let left = 2 * i + 1;
            let right = 2 * i + 2;

            let smallestIndex = i;

            if (
                left < this.heap.length &&
                this.heap[left] < this.heap[smallestIndex]
            ) {
                smallestIndex = left;
            }

            if (
                right < this.heap.length &&
                this.heap[right] < this.heap[smallestIndex]
            ) {
                smallestIndex = right;
            }

            if (smallestIndex === i) {
                break;
            }

            [this.heap[i], this.heap[smallestIndex]] =
                [this.heap[smallestIndex], this.heap[i]];

            i = smallestIndex;
        }

        return smallest;
    }

    // Return smallest value without removing it
    peek() {
        return this.heap[0];
    }

    // Add a new number and return kth largest
    add(val) {
        this.push(val);

        if (this.heap.length > this.k) {
            this.pop();
        }

        return this.peek();
    }
}
