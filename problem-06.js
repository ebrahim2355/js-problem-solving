// Function to calculate the sum of all numbers in an array
function sumArray(arr) {
    let sum = 0;

    // Loop through the array and add each number to sum
    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i];
    }

    return sum;
}

// Example usage
console.log(sumArray([1, 2, 3, 4])); // Output: 10