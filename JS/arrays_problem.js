//Question 1: Find the smallest even number in the array.

// Example 1
const exampleOne = [1, 2, 3, 4, 5, 6];

// Example 2
const exampleTwo = [1, 3, 5, 7, 9, 11];

// Example 3
const exampleThree = [1, 3, 5, 7, 9, 11, 13];

function findSmallestEven(arr) {
    let smallestEven = null;
    for (const num of arr) {
        if (num % 2 === 0 && (smallestEven === null || num < smallestEven)) {
            smallestEven = num;
        }
    }
    return smallestEven;
}

console.log("Smallest even number in exampleOne:", findSmallestEven(exampleOne));
console.log("Smallest even number in exampleTwo:", findSmallestEven(exampleTwo));
console.log("Smallest even number in exampleThree:", findSmallestEven(exampleThree));


// Question 2: Find the index of the first even number in the array.

// Example 1
const exampleOneTwo = [1, 2, 3, 4, 5, 6];

// Example 2
const exampleTwoTwo = [1, 3, 5, 7, 9, 11];

// Example 3
const exampleThreeTwo = [1, 3, 5, 7, 9, 11, 13];

function findFirstEvenIndex(arr) {
    let firstEvenIndex = null;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            firstEvenIndex = i;
            break;
        }
    }
    return firstEvenIndex;
}

console.log("Index of the first even number in exampleOneTwo:", findFirstEvenIndex(exampleOneTwo));
console.log("Index of the first even number in exampleTwoTwo:", findFirstEvenIndex(exampleTwoTwo));
console.log("Index of the first even number in exampleThreeTwo:", findFirstEvenIndex(exampleThreeTwo));


// Question 3: Find the index of the last even number in the array.

// Example 1 
const exampleOneThree = [1, 2, 3, 4, 5, 6];

// Example 2 
const exampleTwoThree = [1, 3, 5, 7, 9, 11];

// Example 3 
const exampleThreeThree = [1, 3, 5, 7, 9, 11, 13];

function findLastEvenIndex(arr) {
    let lastEvenIndex = null;
    for (let i = arr.length - 1; i >= 0; i--) {
        if (arr[i] % 2 === 0) {
            lastEvenIndex = i;
            break;
        }
    }
    return lastEvenIndex;
}

console.log("Index of the last even number in exampleOneThree:", findLastEvenIndex(exampleOneThree));
console.log("Index of the last even number in exampleTwoThree:", findLastEvenIndex(exampleTwoThree));
console.log("Index of the last even number in exampleThreeThree:", findLastEvenIndex(exampleThreeThree));


// Question 4: Find the index of the largest even number in the array.
// Example 1 
const exampleOneFour = [1, 2, 3, 4, 5, 6];
// Example 2
const exampleTwoFour = [1, 3, 5, 7, 9, 11];
// Example 3
const exampleThreeFour = [1, 3, 5, 7, 9, 11, 13];

function findLargestEvenIndex(arr) {
    let largestEvenIndex = null;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0 && (largestEvenIndex === null || arr[i] > arr[largestEvenIndex])) {
            largestEvenIndex = i;
        }
    }
    return largestEvenIndex;
}

console.log("Index of the largest even number in exampleOneFour:", findLargestEvenIndex(exampleOneFour));
console.log("Index of the largest even number in exampleTwoFour:", findLargestEvenIndex(exampleTwoFour));
console.log("Index of the largest even number in exampleThreeFour:", findLargestEvenIndex(exampleThreeFour));



