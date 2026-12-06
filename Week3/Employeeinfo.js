// Exercise 1 & 2: JavaScript functions and Arrow functions
function EmployeeInfo(name, Salary)
{
console.log("Welcome " + name + " Your monthly Salary is " + Salary);
}
// Display current date and time
const currentDateTime = new Date();
console.log("This is my first program");
console.log("Programe run on : " + currentDateTime.toLocaleString());
var EmpName = "John";
var EmpSalary = 50000;
// Calling the function
EmployeeInfo(EmpName, EmpSalary);
// Add this for Second Exercise
const EmpSkills= (skills,Name,LabGrp)=> {
    console.log(" Student ID"+ Name+ "Expert in "+ skills)
    console.log("Lab Group Name",LabGrp)
}
EmpSkills("java","3215166 ","Lab Group 24")
