/**
 * LeetCode 167 - Two Sum II - Input Array Is Sorted
 * https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
 *
 * Difficulty: Medium
 * Topics: Array, Two Pointers, Binary Search
 *
 * Problem
 * Given an array of integers sorted in non-decreasing order, find two
 * distinct positions whose values add up to target. Return their 1-based
 * indices as [index1, index2], with index1 < index2.
 *
 * Examples
 * 1. numbers = [2, 7, 11, 15], target = 9 -> [1, 2]
 *    2 + 7 = 9. The first two positions are numbered 1 and 2.
 * 2. numbers = [2, 3, 4], target = 6 -> [1, 3]
 * 3. numbers = [-1, 0], target = -1 -> [1, 2]
 *
 * Constraints
 * - 2 <= numbers.length <= 3 * 10^4
 * - -1000 <= numbers[i] <= 1000
 * - -1000 <= target <= 1000
 * - Exactly one valid pair exists.
 * - Use O(1) extra space.
 */

/**
 * Two pointers approach
 * Start at opposite ends of the sorted array.
 * If the sum is too large, move the right pointer one step left.
 * If the sum is too small, move the left pointer one step right.
 *
 * Time complexity: O(n)
 * Space complexity: O(1)
 */
function twoSum(numbers: number[], target: number): number[] {
    let left: number = 0;
    let right: number = numbers.length - 1;
    while (left < right) {
        const sum: number = numbers[left] + numbers[right];

        if (sum === target) {
            return [left + 1, right + 1];
        } else if (sum > target) {
            right--;
        } else {
            left++;
        }
    }
    return [-1, -1];
}

// Test cases
console.log(twoSum([2, 7, 11, 15], 9)); // [1, 2]
console.log(twoSum([2, 3, 4], 6));      // [1, 3]
console.log(twoSum([-1, 0], -1));       // [1, 2]
