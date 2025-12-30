// Indian Car Brand Names


// Given an array of objects (arrayOfCarBrands) with the properties 'name' and 'country'.
// Write a JS Program to log an array of the Indian car brand names.
// The Indian car brands have the country-'India' as a key-value pair.
// Input
// The first line of input will contain an array of objects (arrayOfCarBrands).
// Output
// The output should be a single line containing the array of Indian car brand names.
// Constraints
// The keys of the object should be in quotes.
// Sample Input
// any'}, {'name': 'Tata', 'country': 'India'},{'name': 'Honda', 'country': 'Japan' }]
// Sample Output

// [ 'Maruti Suzuki', 'Tata']

"use strict";

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});

process.stdin.on("end", (_) => {
  inputString = inputString
    .trim()
    .split("\n")
    .map((str) => str.trim());

  main();
});

function readLine() {
  return inputString[currentLine++];
}

function main() {
  // arrayOfCarBrands
  let arrayOfCarBrands = JSON.parse(readLine().replace(/'/g, '"'));

  let indianCarBrands = [];
  
  for (let item of arrayOfCarBrands) {
      if (item.country === "India") {
          indianCarBrands.push(item.name);
      }
  }
      
  console.log(indianCarBrands)
}
