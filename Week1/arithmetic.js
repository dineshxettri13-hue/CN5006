// Week 1 Portfolio Exercise - Basic arithmetic operations
// Student: Dinesh Gharti | Student ID: 3215166 | Lab Group: 24

const prompt = require('prompt-sync')();

console.log("Basic Arithmetic Calculator - Dinesh Gharti (3215166)");

// read two or more numbers separated by commas, e.g. 20,5,2
const input = prompt("Enter two or more numbers separated by commas: ");
const numbers = input.split(",").map(n => parseFloat(n.trim()));

if (numbers.length < 2 || numbers.some(isNaN)) {
    console.log("Please enter at least two valid numbers.");
} else {
    // addition
    const addition = numbers.reduce((total, n) => total + n);
    // subtraction
    const subtraction = numbers.reduce((total, n) => total - n);
    // multiplication
    const multiplication = numbers.reduce((total, n) => total * n);
    // division (check for division by zero)
    const division = numbers.slice(1).includes(0)
        ? "Cannot divide by zero"
        : numbers.reduce((total, n) => total / n);

    console.log("Numbers entered : " + numbers.join(", "));
    console.log("Addition        : " + addition);
    console.log("Subtraction     : " + subtraction);
    console.log("Multiplication  : " + multiplication);
    console.log("Division        : " + division);
}
