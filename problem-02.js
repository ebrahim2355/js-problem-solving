// Function to count vowels in a string
function countVowels(str) {
    let count = 0;
    let vowels = "aeiou";

    // Convert string to lowercase to handle uppercase letters
    str = str.toLowerCase();

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }

    return count;
}

// Example usage
console.log(countVowels("programming")); // Output: 3