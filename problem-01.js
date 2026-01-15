// Function to reverse a string
function reverseString(str) {
  let reversed = "";

  // Loop from the last character to the first
  for (let i = str.length - 1; i >= 0; i--) {
    reversed = reversed + str[i];
  }

  return reversed;
}

// Example usage
console.log(reverseString("hello")); // Output: olleh