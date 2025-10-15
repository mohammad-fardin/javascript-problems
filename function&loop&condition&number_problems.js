//Functions, Loops, Conditionals, String Methods, Number Methods

// Problem 1: Sum of Digits in a Number
let num1 = 1234;
let sumDigits1 = 0;
let temp1 = num1;
while (temp1 > 0) {
  sumDigits1 += temp1 % 10;
  temp1 = Math.floor(temp1 / 10);
}
console.log(sumDigits1);

// Problem 2: Count Uppercase Letters
let str2 = "HeLLo";
let uppercaseCount2 = 0;
for (let i = 0; i < str2.length; i++) {
  if (str2[i] >= 'A' && str2[i] <= 'Z') {
    uppercaseCount2++;
  }
}
console.log(uppercaseCount2);

// Problem 3: Find First and Last Character
let str3 = "JavaScript";
console.log(str3[0] + " " + str3[str3.length - 1]);

// Problem 4: Check if Number is Prime
let num4 = 7;
let isPrime4 = true;
if (num4 < 2) {
  isPrime4 = false;
} else {
  for (let i = 2; i <= Math.sqrt(num4); i++) {
    if (num4 % i === 0) {
      isPrime4 = false;
      break;
    }
  }
}
console.log(isPrime4 ? "Prime Number" : "Not Prime");

// Problem 5: Reverse Digits of a Number
let num5 = 1234;
let revNum5 = 0;
let temp5 = num5;
while (temp5 > 0) {
  revNum5 = revNum5 * 10 + (temp5 % 10);
  temp5 = Math.floor(temp5 / 10);
}
console.log(revNum5);

// Problem 6: Find Power of a Number
let base6 = 2;
let exp6 = 3;
let power6 = 1;
for (let i = 0; i < exp6; i++) {
  power6 *= base6;
}
console.log(power6);

// Problem 7: Find the Smallest Digit
let num7 = 5823;
let smallest7 = 9;
let temp7 = num7;
while (temp7 > 0) {
  let digit = temp7 % 10;
  if (digit < smallest7) smallest7 = digit;
  temp7 = Math.floor(temp7 / 10);
}
console.log(smallest7);

// Problem 8: Remove Digits from String
let str8 = "abc123xyz";
let noDigits8 = "";
for (let i = 0; i < str8.length; i++) {
  if (!(str8[i] >= '0' && str8[i] <= '9')) {
    noDigits8 += str8[i];
  }
}
console.log(noDigits8);

// Problem 9: Count Words Without Split
let sentence9 = "I love coding";
let count9 = 0;
let inWord9 = false;
for (let i = 0; i < sentence9.length; i++) {
  if (sentence9[i] !== " " && !inWord9) {
    count9++;
    inWord9 = true;
  } else if (sentence9[i] === " ") {
    inWord9 = false;
  }
}
console.log(count9);

// Problem 10: Find Factorial using While Loop
let num10 = 5;
let factorial10 = 1;
let temp10 = num10;
while (temp10 > 1) {
  factorial10 *= temp10;
  temp10--;
}
console.log(factorial10);

// Problem 11: Check Perfect Number
let num11 = 6;
let sumDiv11 = 0;
for (let i = 1; i < num11; i++) {
  if (num11 % i === 0) sumDiv11 += i;
}
console.log(sumDiv11 === num11 ? "Perfect Number" : "Not Perfect Number");

// Problem 12: Convert Celsius to Fahrenheit
let celsius12 = 25;
let fahrenheit12 = (celsius12 * 9/5) + 32;
console.log(fahrenheit12 + "°F");

// Problem 13: Generate Random Odd Number (1–50)
let randOdd13 = Math.floor(Math.random() * 50) + 1;
if (randOdd13 % 2 === 0) {
  randOdd13 += 1;
  if (randOdd13 > 50) randOdd13 -= 2;
}
console.log("Random Odd Number: " + randOdd13);

// Problem 14: Find Square Root
let num14 = 49;
console.log(Math.sqrt(num14));

// Problem 15: Count Special Characters
let str15 = "Hi@JS#123";
let specialCount15 = 0;
for (let i = 0; i < str15.length; i++) {
  let ch = str15[i];
  if (!((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9'))) {
    specialCount15++;
  }
}
console.log(specialCount15);

