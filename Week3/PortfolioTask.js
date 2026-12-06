// Week 3 Portfolio Activity: Learning Development and Reflection Log
// 1. Accepts and displays my details
const fullName = "Dinesh Gharti";
const studentID = "3215166";
const labGroup = "24";

console.log("Student Name: " + fullName);
console.log("Student ID: " + studentID);
console.log("Lab Group: " + labGroup);

// 2. Display the current date and time
const now = new Date();
console.log("Current Date and Time:");
console.log(now.toLocaleString("en-GB"));

// 3. Arrow function that displays my favourite programming language
const favouriteLanguage = (language) => {
    console.log("Favourite Programming Language: " + language);
};
favouriteLanguage("JavaScript");

// 4. Unique verification value: add together the last 4 digits of my Student ID
const lastFour = studentID.slice(-4);                 // "5166"
const verificationNumber = lastFour
    .split("")
    .reduce((total, digit) => total + Number(digit), 0); // 5 + 1 + 6 + 6
console.log("Verification Number: " + verificationNumber);
