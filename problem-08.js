// Function to capitalize the first letter of each word
function capitalizeWords(str) {
    let words = str.split(" ");
    let result = [];

    for (let i = 0; i < words.length; i++) {
        let word = words[i];
        let capitalizedWord =
            word[0].toUpperCase() + word.slice(1);
        result.push(capitalizedWord);
    }

    return result.join(" ");
}

// Example usage
console.log(capitalizeWords("hello world")); // Output: Hello World