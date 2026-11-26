/**
 * Pair class to store key-value pairs
 */
// class Pair {
//     /**
//      * @param {number} key The key to be stored in the pair
//      * @param {string} value The value to be stored in the pair
//      */
//     constructor(key, value) {
//         this.key = key;
//         this.value = value;
//     }
// }
class Solution {
    /**
     * @param {Pair[]} pairs
     * @returns {Pair[][]}
     */
    insertionSort(pairs) {
        const array = []

        for (let i = 0; i < pairs.length; i++) {
            let current = pairs[i]
            let j = i - 1

            while (j >= 0) {
                if (pairs[j].key > current.key) {
                    pairs[j + 1] = pairs[j]
                    pairs[j] = current
                }

                j--
            }

            const insertions = pairs.map(pair => ({ ...pair }))

            array.push(insertions)
        }

        return array
    }
}
