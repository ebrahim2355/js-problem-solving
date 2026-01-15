// Function to calculate factorial using a loop
function factorial(num) {
    let result = 1;

    // Loop from 1 to num
    for (let i = 1; i <= num; i++) {
        result = result * i;
    }

    return result;
}

// Example usage
console.log(factorial(5)); // Output: 120