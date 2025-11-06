// TODO: Create a function called ‘multiply’ that will take in 3 parameters and multiply
// all 3 numbers together. Note: The argument passed must NOT be the same number.
function multiply(a, b, c) {
  if (a === b || b === c || a === c) {
    return "Error: Numbers must not be the same!";
  }
  return a * b * c;
}

// TODO: Create a function expression called ‘convertToSeconds’ that takes in a
// number of minutes as an argument and returns the amount in seconds.
// ***Do not use a console.log() inside of the function***
const convertToSeconds = function(minutes) {
  return minutes * 60;
};

// TODO: Create a function called fahrenheitToCelsius that takes the temperature as
// a parameter and returns the equivalent temperature in Celsius.
// ***Do not use a console.log() inside of the function***
function fahrenheitToCelsius(fahrenheit) {
  return (fahrenheit - 32) * (5 / 9);
}

// TODO: Create a function that takes a string as a parameter and returns the reverse
// of the string. ***Do not use a console.log() inside of the function ***
function reverseString(str) {
  return str.split('').reverse().join('');
}

// TODO: Create a function that takes in a string and returns the number of vowels in
// the sentence. E.g. countVowels('Javascript') // output = 3
// ***Do not use console.log() inside of the function***
function countVowels(str) {
  const vowels = str.match(/[aeiouAEIOU]/g);
  return vowels ? vowels.length : 0;
}

// Example usage (outside of the functions)
console.log(multiply(2, 3, 4)); // 24
console.log(convertToSeconds(5)); // 300
console.log(fahrenheitToCelsius(68)); // 20
console.log(reverseString("hello")); // "olleh"
console.log(countVowels("Javascript")); // 3
// TODO: Create a “isPrime” function that takes a number as a parameter and returns
// true if the number is prime, and false otherwise. Make sure to test your code with 4 numbers

function isPrime(num) {
  // Numbers less than 2 are not prime
  if (num < 2) return false;

  // Check divisibility up to the square root of the number
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false; // Not a prime number
    }
  }

  return true; // Prime number
}

// Test the function with 4 numbers
console.log(isPrime(2));   // true  (prime)
console.log(isPrime(9));   // false (3 × 3)
console.log(isPrime(11));  // true  (prime)
console.log(isPrime(25));  // false (5 × 5)
