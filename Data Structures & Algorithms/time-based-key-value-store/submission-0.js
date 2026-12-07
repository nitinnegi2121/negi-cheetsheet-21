
class TimeMap {

    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key, value, timestamp) {

        // If key doesn't exist, create an empty array
        if (!this.keyStore.has(key)) {
            this.keyStore.set(key, []);
        }

        // Get the array for this key
        let values = this.keyStore.get(key);

        // Store value and timestamp
        values.push([value, timestamp]);
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {

        // If key doesn't exist
        if (!this.keyStore.has(key)) {
            return "";
        }

        let values = this.keyStore.get(key);

        let left = 0;
        let right = values.length - 1;

        let result = -1;

        // Binary Search
        while (left <= right) {

            let mid = Math.floor((left + right) / 2);

            if (values[mid][1] <= timestamp) {

                // Save the valid index
                result = mid;

                // Search for a newer valid timestamp
                left = mid + 1;

            } else {

                // Current timestamp is too large
                right = mid - 1;
            }
        }

        // Return the latest valid value
        return result === -1 ? "" : values[result][0];
    }
}
