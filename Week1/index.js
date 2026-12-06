// Week 1 Lab - Dinesh Gharti (Student ID: 3215166, Lab Group 24)

// Exercise 1
console.log("This is my first program")
console.log("Well come John your month salary is 500000")

// Example 2: add two numbers
const num1 = 5;
const num2 = 3;
// add two numbers
const sum = num1 + num2;
// display the sum
console.log('The sum of ' + num1 + ' and ' + num2 + ' is: ' + sum);

// Example 2: Javascript Program to Check if a number is Positive, Negative, or Zero
const prompt = require('prompt-sync')(); // This line is essential
console.log("starting")
const name = prompt('Enter your name: ');
console.log(`Hello, ${name}`);
// program that checks if the number is positive, negative or zero
// input from the user
const number = parseInt(prompt("Enter a number: "));
// check if number is greater than 0
if (number > 0) {
    console.log("The number is positive");
}
// check if number is 0
else if (number == 0) {
    console.log("The number is zero");
}
// if number is less than 0
else {
    console.log("The number is negative");
}
