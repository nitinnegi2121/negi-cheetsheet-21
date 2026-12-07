class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {

        let cars = [];

        // Pair position and speed
        for(let i = 0; i < position.length; i++) {
            cars.push([position[i], speed[i]]);
        }

        // Sort by position
        cars.sort((a, b) => a[0] - b[0]);

        let stack = [];

        // Process from closest to target
        for(let i = cars.length - 1; i >= 0; i--) {

            let pos = cars[i][0];
            let spd = cars[i][1];

            let time = (target - pos) / spd;

            if(
                stack.length === 0 ||
                time > stack[stack.length - 1]
            ) {
                stack.push(time);
            }
        }

        return stack.length;
    }
}