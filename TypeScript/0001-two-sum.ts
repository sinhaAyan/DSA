/**
 * LeetCode 1 - Two Sum
 * https://leetcode.com/problems/two-sum/
 *
 * Difficulty: Easy
 * Topics: Array, Hash Table
 *
 * Problem
 * Find two distinct indices i and j such that nums[i] + nums[j] === target.
 * The array may be unsorted. Return the original 0-based indices in either order.
 * You cannot use the same element twice.
 *
 * Examples
 * 1. nums = [2, 7, 11, 15], target = 9 -> [0, 1]
 *    nums[0] + nums[1] = 2 + 7 = 9.
 * 2. nums = [3, 2, 4], target = 6 -> [1, 2]
 * 3. nums = [3, 3], target = 6 -> [0, 1]
 *    Equal values are allowed when they occur at different indices.
 *
 * Constraints
 * - 2 <= nums.length <= 10^4
 * - -10^9 <= nums[i] <= 10^9
 * - -10^9 <= target <= 10^9
 * - Exactly one valid pair exists.
 *
 * Follow-up
 * Can you solve it in less than O(n^2) time?
 */

/**
 * One-pass Hash Map
 * For each number, look up its complement (target - nums[i]) in the map.
 * If found, return the current index and the stored index.
 * Otherwise, store the current number as the key and its index as the value.
 * Checking before storing prevents using the same element twice.
 *
 * Time complexity: O(n) on average
 * Space complexity: O(n)
 */
function twoSum(nums: number[], target: number): number[] {
    const map = new Map<number, number>();

    for (let i = 0; i < nums.length; i++) {
        const complement: number = target - nums[i];
        const complementIndex = map.get(complement);
        if (complementIndex !== undefined) {
            return [i, complementIndex];
        }
        map.set(nums[i], i);
    }

    return [];
}

// Local tests accept either order of the two indices.
function check(nums: number[], target: number, expected: number[]): void {
    const actual = twoSum(nums, target);
    const passed = actual.length === 2 && expected.every(index => actual.includes(index));
    console.log(passed ? "PASS" : "FAIL", "Expected", expected, "Got", actual);
}

check([2, 7, 11, 15], 9, [0, 1]);
check([3, 2, 4], 6, [1, 2]);
check([3, 3], 6, [0, 1]);

/**
 * Reflection
 * - Key observation:
 * - Mistakes made:
 * - Pattern learned:
 * - Revisit required:
 */

// Keep this file's twoSum separate from the one in Two Sum II.
export { };
