//Loops + String Methods

// Problem 1: Count Characters in a String
let str1 = "Hello";
let count = 0;
for (let i = 0; str1[i] !== undefined; i++) {
  count++;
}
console.log("Total characters: " + count);

// Problem 2: Reverse a String
let str2 = "World";
let reversed = "";
for (let i = str2.length - 1; i >= 0; i--) {
  reversed += str2[i];
}
console.log(reversed);

// Problem 3: Count Vowels in a String
let str3 = "Programming";
let vowelsCount = 0;
for (let i = 0; i < str3.length; i++) {
  let ch = str3[i].toLowerCase();
  if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
    vowelsCount++;
  }
}
console.log("Vowels: " + vowelsCount);

// Problem 4: Convert String to Uppercase
let str4 = "hello";
console.log(str4.toUpperCase());

// Problem 5: Find a Character Occurrence
let str5 = "banana";
let charToFind = "a";
let occ = 0;
for (let i = 0; i < str5.length; i++) {
  if (str5[i] === charToFind) {
    occ++;
  }
}
console.log(charToFind + " appears " + occ + " times");

// Problem 6: Check Palindrome
let str6 = "madam";
let reversed6 = "";
for (let i = str6.length - 1; i >= 0; i--) {
  reversed6 += str6[i];
}
if (str6 === reversed6) {
  console.log("Palindrome");
} else {
  console.log("Not Palindrome");
}

// Problem 7: Print Each Character
let str7 = "Code";
for (let i = 0; i < str7.length; i++) {
  console.log(str7[i]);
}

// Problem 8: Word Counter
let sentence8 = "I love JavaScript";
let words8 = sentence8.split(" ");
console.log("Words: " + words8.length);

// Problem 9: Replace All Spaces
let sentence9 = "I love JS";
let replaced9 = sentence9.replaceAll(" ", "-");
console.log(replaced9);

// Problem 10: Repeat Word Using Loop
let word10 = "Hello";
for (let i = 0; i < 5; i++) {
  console.log(word10);
}

// Problem 11: Remove Extra Spaces
let sentence11 = "   Hello   JS  ";
let cleaned11 = sentence11.trim().replaceAll("  ", " ");
console.log(cleaned11);

// Problem 12: Find Longest Word
let sentence12 = "I love programming";
let words12 = sentence12.split(" ");
let longest = "";
for (let i = 0; i < words12.length; i++) {
  if (words12[i].length > longest.length) {
    longest = words12[i];
  }
}
console.log(longest);

// Problem 13: Count Digits in a String
let str13 = "abc123xyz45";
let digitCount = 0;
for (let i = 0; i < str13.length; i++) {
  if (str13[i] >= '0' && str13[i] <= '9') {
    digitCount++;
  }
}
console.log("Digits: " + digitCount);

// Problem 14: String Without Vowels
let str14 = "Hello";
let noVowels = "";
for (let i = 0; i < str14.length; i++) {
  let ch = str14[i].toLowerCase();
  if (ch !== 'a' && ch !== 'e' && ch !== 'i' && ch !== 'o' && ch !== 'u') {
    noVowels += str14[i];
  }
}
console.log(noVowels);

// Problem 15: Combine Loop and Slice
let str15 = "JS";
for (let i = 1; i <= str15.length; i++) {
  console.log(str15.slice(0, i));
}


