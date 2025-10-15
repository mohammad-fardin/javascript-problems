//JavaScript Array Practice Problems

// Problem 1: Sum of All Numbers in an Array
let arr1 = [1, 2, 3, 4];
let sum1 = 0;
for (let i = 0; i < arr1.length; i++) {
  sum1 += arr1[i];
}
console.log(sum1);

// Problem 2: Find the Largest Number
let arr2 = [10, 50, 20];
let max2 = arr2[0];
for (let i = 1; i < arr2.length; i++) {
  if (arr2[i] > max2) max2 = arr2[i];
}
console.log(max2);

// Problem 3: Find the Smallest Number
let arr3 = [10, 5, 20];
let min3 = arr3[0];
for (let i = 1; i < arr3.length; i++) {
  if (arr3[i] < min3) min3 = arr3[i];
}
console.log(min3);

// Problem 4: Count Even Numbers
let arr4 = [1, 2, 3, 4, 6];
let evenCount4 = 0;
for (let i = 0; i < arr4.length; i++) {
  if (arr4[i] % 2 === 0) evenCount4++;
}
console.log(evenCount4);

// Problem 5: Count Odd Numbers
let arr5 = [1, 2, 3, 4, 6];
let oddCount5 = 0;
for (let i = 0; i < arr5.length; i++) {
  if (arr5[i] % 2 !== 0) oddCount5++;
}
console.log(oddCount5);

// Problem 6: Find Numbers Greater Than 10
let arr6 = [5, 12, 18, 3];
let greaterThan10_6 = [];
for (let i = 0; i < arr6.length; i++) {
  if (arr6[i] > 10) greaterThan10_6.push(arr6[i]);
}
console.log(greaterThan10_6);

// Problem 7: Double Each Number
let arr7 = [2, 3, 4];
let doubled7 = [];
for (let i = 0; i < arr7.length; i++) {
  doubled7.push(arr7[i] * 2);
}
console.log(doubled7);

// Problem 8: Convert All Names to Uppercase
let arr8 = ["sabbir", "rakib", "tamim"];
let upper8 = [];
for (let i = 0; i < arr8.length; i++) {
  upper8.push(arr8[i].toUpperCase());
}
console.log(upper8);

// Problem 9: Filter Only String Elements
let arr9 = [1, "apple", true, "banana"];
let strings9 = [];
for (let i = 0; i < arr9.length; i++) {
  if (typeof arr9[i] === "string") strings9.push(arr9[i]);
}
console.log(strings9);

// Problem 10: Find Total Word Length
let arr10 = ["Hi", "JS", "World"];
let totalLen10 = 0;
for (let i = 0; i < arr10.length; i++) {
  totalLen10 += arr10[i].length;
}
console.log(totalLen10);

// Problem 11: Find Index of a Specific Element
let arr11 = [10, 20, 30, 40];
let value11 = 30;
let index11 = -1;
for (let i = 0; i < arr11.length; i++) {
  if (arr11[i] === value11) {
    index11 = i;
    break;
  }
}
console.log(index11);

// Problem 12: Remove Duplicate Values
let arr12 = [1, 2, 2, 3, 3, 4];
let unique12 = [];
for (let i = 0; i < arr12.length; i++) {
  if (!unique12.includes(arr12[i])) unique12.push(arr12[i]);
}
console.log(unique12);

// Problem 13: Sort Array in Ascending Order
let arr13 = [3, 1, 4, 2];
for (let i = 0; i < arr13.length - 1; i++) {
  for (let j = i + 1; j < arr13.length; j++) {
    if (arr13[i] > arr13[j]) {
      let temp = arr13[i];
      arr13[i] = arr13[j];
      arr13[j] = temp;
    }
  }
}
console.log(arr13);

// Problem 14: Reverse an Array
let arr14 = [1, 2, 3, 4];
let rev14 = [];
for (let i = arr14.length - 1; i >= 0; i--) {
  rev14.push(arr14[i]);
}
console.log(rev14);

// Problem 15: Find First Even Number
let arr15 = [1, 3, 7, 8, 10];
let firstEven15 = null;
for (let i = 0; i < arr15.length; i++) {
  if (arr15[i] % 2 === 0) {
    firstEven15 = arr15[i];
    break;
  }
}
console.log(firstEven15);

// Problem 16: Find Index of First Number Greater Than 5
let arr16 = [1, 3, 7, 2];
let indexGT5_16 = -1;
for (let i = 0; i < arr16.length; i++) {
  if (arr16[i] > 5) {
    indexGT5_16 = i;
    break;
  }
}
console.log(indexGT5_16);
