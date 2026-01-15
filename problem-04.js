// Function to find the maximum number in an array
function findMaxNumber(arr) {
    let max = arr[0];

    // Loop through the array
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}

// Example usage
console.log(findMaxNumber([5, 1, 9, 3])); // Output: 9