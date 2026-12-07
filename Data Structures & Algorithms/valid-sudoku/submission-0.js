class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {

        let rows = new Map();
        let cols = new Map();
        let boxes = new Map();

        for(let r = 0; r < 9; r++) {

            for(let c = 0; c < 9; c++) {

                let current = board[r][c];

                // Ignore empty cells
                if(current === ".") {
                    continue;
                }

                // Create box key
                let boxKey = `${Math.floor(r / 3)}-${Math.floor(c / 3)}`;

                // Initialize sets if missing
                if(!rows.has(r)) {
                    rows.set(r, new Set());
                }

                if(!cols.has(c)) {
                    cols.set(c, new Set());
                }

                if(!boxes.has(boxKey)) {
                    boxes.set(boxKey, new Set());
                }

                // Duplicate check
                if(
                    rows.get(r).has(current) ||
                    cols.get(c).has(current) ||
                    boxes.get(boxKey).has(current)
                ) {
                    return false;
                }

                // Add value
                rows.get(r).add(current);
                cols.get(c).add(current);
                boxes.get(boxKey).add(current);
            }
        }

        return true;
    }
}