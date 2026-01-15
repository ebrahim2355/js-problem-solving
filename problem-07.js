// Function to find even numbers in an array
function findEvenNumbers(arr) {
    let evenNumbers = [];

    // Loop through the array
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            evenNumbers.push(arr[i]);
        }
    }

    return evenNumbers;
}

// Example usage
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6])); // Output: [2, 4, 6]