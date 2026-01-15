// Function to check if a string is a palindrome
function isPalindrome(str) {
    let original = str.toLowerCase();
    let reversed = "";

    // Reverse the string manually
    for (let i = original.length - 1; i >= 0; i--) {
        reversed = reversed + original[i];
    }

    // Compare original and reversed strings
    return original === reversed;
}

// Example usage
console.log(isPalindrome("madam")); // Output: true
console.log(isPalindrome("hello")); // Output: false