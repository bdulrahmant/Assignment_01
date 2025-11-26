// Part 1:
// 1. Convert the string "123" to a number and add 7. (0.5 Grade)
// • Output Example: 130
let strNum = "123";
let convertedNum = Number(strNum);
let result = convertedNum + 7;
console.log({ result: result });

// 2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
// • Input Example: 0
// • Output Example: "Invalid"
let Input = 0;
if (
  Input === false ||
  Input === null ||
  Input === undefined ||
  Input === 0 ||
  Input === ""
) {
  console.log({ result: "Invalid" });
} else {
  console.log({ result: "valid" });
}

// 3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
// • Output Example:1, 3, 5, 7, 9
for (i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue;
  }
  console.log({ i });
}

// 4.Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
// • Input Example: [1, 2, 3, 4, 5]
// • Output Example: [2,4]
const numbers = [1, 2, 3, 4, 5];
const resultEven = numbers.filter((ele, index, arr) => {
  return ele % 2 === 0;
});
console.log({ result: resultEven });

// 5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
// • Input Example: [1, 2, 3], [4, 5, 6]
// • Output Example: [1, 2, 3, 4, 5, 6]

const array1 = [1, 2, 3];
const array2 = [4, 5, 6];
const mergedArray = [...array1, ...array2];
console.log({ mergedArray });

// 6. Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday). (0.5 Grade)
// • Input Example: 2
// • Output Example: “Monday”

let day = 2;
switch (day) {
  case 1:
    dayName = "Sunday";
    break;
  case 2:
    dayName = "Monday";
    break;
  case 3:
    dayName = "Tuesday";
    break;
  case 4:
    dayName = "Wednesday";
    break;
  case 5:
    dayName = "Thursday";
    break;
  case 6:
    dayName = "Friday";
    break;
  case 7:
    dayName = "Saturday";
    break;
  default:
    dayName = "Invalid day";
}
console.log({ dayName });

// 7. Create an array of strings and return their lengths using map method (0.5 Grade)
// • Input: ["a", "ab", "abc"]
// • Output Example: [1, 2, 3]

const arr = ["a", "ab", "abc"];
const arrLengths = arr.map((ele, index, arr) => {
  return ele.length;
});
console.log({ arrLengths });

// 8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
// • Input Example: 15
// • Output Example: “Divisible by both”

function check(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  } else {
    return "Not divisible by both";
  }
}
console.log({ result: check(15) });

// 9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
// • Input Example: 5
// • Output Example: 25

const square = (num) => {
  return num * num;
};
console.log({ result: square(5) });

// 10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
// • Input Example: const person = {name: 'John', age: 25}
// • Output Example: 'John is 25 years old'

const person = {
  name: "Abdulrahman",
  age: 21,
};
function format(name, age) {
  return `${name} is ${age} years old`;
}
const { name, age } = person;
console.log({ result: format(name, age) });

// 11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
// • Input Example: 1, 2, 3, 4, 5
// • Output Example: 15

function sum(...data) {
  let total = 0;
  for (let i of data) {
    total += i;
  }
  return total;
}
console.log({ result: sum(1, 2, 3, 4, 5) });

// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
// • Output Example: “Success”

function delayed() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
delayed().then((message) => {
  console.log({ message });
});

//  13. Write a function to find the largest number in an array. (0.5 Grade)
// • Input Example: [1, 3, 7, 2, 4]
// • Output Example: 7

function largestNumber(data) {
  let largest = Math.max(...data);
  return largest;
}
console.log({ result: largestNumber([1, 3, 7, 2, 4]) });

// 14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
// • Input Example: name: "John", age: 30}
// • Output Example: ["name", "age"]

const obj = {
  name: "Abdularahman",
  age: 21,
};
function resultKeys(obj) {
  return Object.keys(obj);
}
console.log({ result: resultKeys(obj) });

// 15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
// • Input: "The quick brown fox"
// • Output: ["The", "quick", "brown", "fox"]

function splitString(str) {
  return str.split(" ");
}
console.log({ result: splitString("The quick brown fox") });

///////////////////////////////////////////////////////////////////////////
// Part 2: Essay Questions

// 1. What is the difference between forEach and for...of? When would you use each?

// forEach is a method that is called on an array and provided function once for each array element
// It doesn't return a new array and can't be broken out of using break or continue statement
// It used when you want to perform an action for each element in an array without need to create a new array

// for...of is a loop that used to iterate over iterable objects like arrays, strings, maps, sets etc
// It allows the use of break and continue statements
// It used when you need more control over the iteration process or when working with different iterable objects



// 2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples

// Hoisting is a JavaScript mechanism where variable and function declarations are moved to the top of their containing scope during the compilation phase
// This means that you can use variables and functions before they are declared in the code

// Example of hoisting with function declaration

// console.log(hoistedFunction());
// function hoistedFunction() {
//   return "This function is hoisted";
// }

// Example of TDZ with let and const

// console.log(a);
// console.log(b); 

// let a = 2;
// const b = 1;



// 3. What are the main differences between == and ===?

// == compare between two element about value don't care about type of them but === compare about value and type of them




// 4. Explain how try-catch works and why it is important in async operations

// try-catch is a mechanism for handling errors in JavaScript
// The code that may throw an error is placed inside the try block
// If an error occurs, the control is transferred to the catch block where you can handle the error gracefully
// This is important in async operations because it allows you to manage errors that may occur during asynchronous tasks without crashing the entire application
// It helps in providing a better user experience by allowing the application to continue running even when errors occur



// 5. What’s the difference between type conversion and coercion? Provide examples of each

// conversion is convers of a value from one type to another using functions like Number() and String() and Boolean() 
// let str = "123";
// let num = Number(str);
// console.log({ num });

// coercion is the implicit conversion of a value from one type to another by JS during operations like +
// let Output = "5" + 10;
// console.log({ Output });

///////////////////////////////////////////////////////////////////////////
// Part3: Bonus

// 1- Solve the problem Counter II on LeetCode

function createCounter(init) {
  let input = init;
  return {
    increment: function () {
      input += 1;
      return input;
    },
    decrement: function () {
      input -= 1;
      return input;
    },
    reset: function () {
      input = init;
      return (input = init);
    },
  };
}
const counter = createCounter(5);
console.log(counter.increment());
console.log(counter.reset());
console.log(counter.decrement());









