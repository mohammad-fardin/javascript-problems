//JavaScript Problems on Operators & Conditionals

// Problem 1: Check Even or Odd (use ternary operator)

let num1 = 7;
let result1 = (num1 % 2 === 0) ? "Even" : "Odd";
console.log(num1 + " is " + result1);

let num2 = 10;
let result2 = (num2 % 2 === 0) ? "Even" : "Odd";
console.log(num2 + " is " + result2);



//Problem 2: Check Positive, Negative or Zero

let num = 12;

if (num > 0) {
  console.log("Positive");
} else if (num < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}


//Problem 3: Find Maximum of Two Numbers (use ternary operator)
let num1 = 10;
let num2 = 20;

let max = (num1 > num2) ? num1 : num2;

console.log(max);


//Problem 4: Find Maximum of Three Numbers
let num1 = 5;
let num2 = 12;
let num3 = 8;

if (num1 > num2 && num1 > num3) {
  console.log(num1 + " is the largest");
} else if (num2 > num1 && num2 > num3) {
  console.log(num2 + " is the largest");
} else {
  console.log(num3 + " is the largest");
}


//Problem 5: Check Leap Year
let year = 2020;

if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
  console.log(year + " is a Leap Year");
} else {
  console.log(year + " is Not a Leap Year");
}


//Problem 6: Check Voting Eligibility (use ternary operator)
let age = 20;

let result = (age >= 18) ? "Eligible" : "Not Eligible";

console.log(result);


//Problem 7: Check Divisibility by 5 and 11
let num = 55;

if (num % 5 === 0 && num % 11 === 0) {
  console.log(num + " is Divisible by both 5 and 11");
} else {
  console.log(num + " is Not Divisible by both 5 and 11");
}

//Problem 8: Grade Calculator
let marks = 85;

if (marks >= 80) {
  console.log("Grade A");
} else if (marks >= 60) {
  console.log("Grade B");
} else if (marks >= 40) {
  console.log("Grade C");
} else {
  console.log("Grade F");
}

//Problem 9: Check Uppercase or Lowercase (use ternary operator)
let char = 'A';

let result = (char >= 'A' && char <= 'Z') ? "Uppercase" : "Lowercase";

console.log(result);


//Problem 10: Check Vowel or Consonant
let char = 'a';

let result = (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u' ||
              char === 'A' || char === 'E' || char === 'I' || char === 'O' || char === 'U') 
             ? "Vowel" : "Consonant";

console.log(result);




//Problem 11: Check Multiple of 3 or 7 (use ternary operator)
let num = 21;

let result = (num % 3 === 0) ? "Multiple of 3" 
             : (num % 7 === 0) ? "Multiple of 7" 
             : "Not multiple of 3 or 7";

console.log(result);



//Problem 12: Simple Calculator (+, -, *, /)
let num1 = 10;
let num2 = 5;
let operator = "+"; 

if (operator === "+") {
  console.log(num1 + num2);
} else if (operator === "-") {
  console.log(num1 - num2);
} else if (operator === "*") {
  console.log(num1 * num2);
} else if (operator === "/") {
  console.log(num1 / num2);
} else {
  console.log("Invalid operator");
}


// Problem 13: Absolute Value (use ternary operator)
let num = -8;

let absolute = (num < 0) ? -num : num;

console.log(absolute);


//Problem 14: Check Triangle Validity
let a = 3;
let b = 4;
let c = 5;

if (a + b > c && a + c > b && b + c > a) {
  console.log("Valid Triangle");
} else {
  console.log("Not a Valid Triangle");
}


//Problem 15: Check Profit or Loss
let CP = 100;
let SP = 150;

let result = (SP > CP) ? "Profit" 
             : (SP < CP) ? "Loss" 
             : "No Profit No Loss";

console.log(result);


//Problem 16: Find Minimum of Two Numbers (use ternary operator)
let num1 = 12;
let num2 = 5;

let min = (num1 < num2) ? num1 : num2;

console.log(min);


//Problem 17: Check Pass or Fail (use ternary operator)
let marks = 60;

let result = (marks >= 40) ? "Pass" : "Fail";

console.log(result);


//Problem 18: Check Odd and Positive
let num = 7;

let result = (num > 0 && num % 2 !== 0) ? "Odd & Positive" : 
             (num % 2 !== 0) ? "Odd but Not Positive" : 
             "Not Odd";

console.log(result);




//Problem 19: Check Armstrong Number (3 digit)

let num = 153;

let hundred = Math.floor(num / 100);
let ten = Math.floor((num % 100) / 10);
let unit = num % 10;

let sumOfCubes = (hundred ** 3) + (ten ** 3) + (unit ** 3);

if (sumOfCubes === num) {
  console.log(num + " is an Armstrong number");
} else {
  console.log(num + " is Not an Armstrong number");
}




//Problem 20: Student Performance Category (if...else if)

let marks = 92;

if (marks >= 90) {
  console.log("Excellent");
} else if (marks >= 75) {
  console.log("Very Good");
} else if (marks >= 50) {
  console.log("Average");
} else {
  console.log("Needs Improvement");
}

