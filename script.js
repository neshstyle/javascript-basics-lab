// JavaScript Basics Lab CPAN-113

let myName = "Anesh Maharaj";
let myAge = 38;
let isEnrolled = true;

console.log("Name:", myName);
console.log("Age:", myAge);
console.log("Enrolled:", isEnrolled);

// Data Types---------

// string
let programName = "Computer Programming";

// number
let weeksCompleted = 2;

// boolean
let passedLab = false;

// array (school-related)
let courses = ["JavaScript", "Web Development", "Operating Systems"];

// object
let studentInfo = {
    program: "Computer Programming",
    semester: 1
};

console.log(programName);
console.log(weeksCompleted);
console.log(passedLab);
console.log("Courses list:", courses);
console.log(studentInfo);

// Operators

let x = 12;
let y = 4;

// arithmetic operators
console.log(x + y);
console.log(x - y);
console.log(x * y);
console.log(x / y);

// comparison operators
console.log(x > y);
console.log(x < y);
console.log(x === y);
console.log(x !== y);

// logical operators
console.log(x > 10 && y < 10);
console.log(x < 5 || y === 4);
console.log(!(x === y));