// *** Ignore the following lines ***
import chalk from "chalk";
import { Console, time } from "console";
import prompt from "prompt-sync";
import { inflate } from "zlib";
// *** Ignore the above lines ***

// Use the following function to read input from the user:
const readLine = prompt({ sigint: true });

function runExerciseOne() {
  const firstName = "Sebastian";
  const lastName = "Vallin";
  console.log(
    `Hello ${firstName} ${lastName}! I'm glad to inform you that you are the test subject for my first assignment!`
  );
}

function runExerciseTwo() {
  const firstName: string = readLine("First name: ");
  const lastName: string = readLine("Last name: ");
  console.log("Hello " + firstName + " " + lastName + "! Have a nice day!");
}

function runExerciseThree() {
  // A
  const int3: number = 1000 + 2000;
  console.log("Sum: " + int3);
  // B
  const even: number = 1000;
  const odd: number = 1001;
  console.log("Result: " + odd / even);
}

function runExerciseFour() {
  const radius: number = parseFloat(readLine("Enter a radius: "));
  console.log("Area of a circle: " + radius * radius * Math.PI);
  console.log(
    "Volume of a sphere: " + (radius * radius * radius * Math.PI * 4) / 3
  );
}

function runExerciseFive() {
  const num1: number = parseFloat(readLine("Enter number 1: "));
  const num2: number = parseFloat(readLine("Enter number 2: "));
  if (Math.abs(num1 - num2) === 1) {
    console.log("Consecutive");
  } else {
    console.log("Not Consecutive");
  }
}

function runExerciseSix() {
  // Ask user to enter any positive integer, check, and display message whether number is even or odd
  const num1: number = parseFloat(readLine("Enter any positive integer: "));
  if (num1 < 0 || num1 % 1 != 0) {
    console.log("Not a positive interger.");
    return;
  }
  if (num1 % 2 === 0) {
    console.log("An even interger.");
  } else {
    console.log("Not an even interger.");
  }
}

function runExerciseSeven() {
  //Ask user to enter their body temperature in degree Celsius. Display him a message if he has a fever or not.
  const num1: number = parseFloat(
    readLine("Enter your body temperature in degree Celsius: ")
  );
  if (num1 >= 75) {
    console.log(
      "Please either input in Celsius or seek immediate medical asistance."
    );
    return;
  }
  if (num1 >= 38) {
    console.log("You have a fever.");
  } else {
    console.log("You do not have a fever.");
  }
}

function runExerciseEight() {
  //Ask user to enter his grade of exam (A, B, C, D, E) and print a relevant message for the user as per the grade they have.
  const grade: string = readLine("Enter your grade: ");
  switch (grade) {
    case "A":
    case "a":
      console.log("Huh. Good job.");
      break;
    case "B":
    case "b":
      console.log("Perfectly adequate if you ask me.");
      break;
    case "C":
    case "c":
      console.log("Still good enough");
      break;
    case "D":
    case "d":
      console.log("Still passing.");
      break;
    case "E":
    case "e":
      console.log("Still passing. But getting close to failing.");
      break;
    default:
      console.log(
        "I don't know what that even means. But good luck witn your studies."
      );
      break;
  }
}

function runExerciseNine() {
  // Let the user input any string, then check if the string is a palindrome sentence or not and display that result
  const input: string = readLine("Enter any string: ");
  let filteredString = "";
  for (let i = 0; i < input.length; i++) {
    if (input[i].toLowerCase() != input[i].toUpperCase()) {
      filteredString += input[i].toLowerCase();
    }
  }
  let palindrome = true;
  for (let i = 0; i < filteredString.length; i++) {
    if (filteredString[i] != filteredString[filteredString.length - 1 - i]) {
      palindrome = false;
      break;
    }
  }
  if (palindrome) {
    console.log(input + " is a palindrome.");
  } else {
    console.log(input + " is not a palindrome.");
  }
}

function runExerciseTen() {
  // A) Change string “The quick fox Jumped Over the DOG” to the string “The brown fox jumped over the lazy dog”
  let dogString = "The quick fox Jumped Over the DOG";
  dogString = dogString.toLowerCase();
  //dogString[0] = dogString[0].toUpperCase();
  // using required string manipulation functions.
  // B) Enter any two words from console and check whether they are same words or not.
  // C) Input word Donkey and display it as the word Monkey on the console.
  // D) Replace ‘I’ with ‘We’ and ‘am’ with ‘are’ in given text below.
  // “I am going to visit Kolmården zoo tomorrow. I am a big fan of the dolphin show. I may watch all dolphin shows
  // during the day. I would like to take a gondola safari as well. I wish to visit Bamse and his team there.”
  // E) Actual string is "She is the popular singer." and the expected string is "She is the most popular singer."
  // F) Actual string is "A friend is the asset of your life." and the expected string is "A true friend is the greatest asset
  // of your life"
  // G) Actual string is "My name is Sebastian Vallin." Expected string: "Sebastian Vallin"
  // H) Actual string is "Arrays are very common in programming, they look something like: [1,2,3,4,5]" Expected string:
  // "[1,4,5,6,7,8]"
}

function runExerciseEleven() {
  // Write a program that asks user an arithmetic operator ('+','-','*' or '/') and two operands. Perform the
  // corresponding calculation on the operands and display the result (use switch case).
  const op1: number = parseFloat(readLine("Enter operand 1: "));
  const op: string = readLine("Enter operator: ");
  const op2: number = parseFloat(readLine("Enter operand 2: "));
  switch (op) {
    case "+":
      console.log(op1 + op2);
      return;
    case "-":
      console.log(op1 - op2);
      return;
    case "*":
      console.log(op1 * op2);
      return;
    case "/":
      console.log(op1 / op2);
      return;
    default:
      console.log("I do not know what to do with " + op);
      return;
  }
}
function runExerciseTwelve() {
  //   Ask user to enter any number smaller than 100. Print all values from 1 to the entered number in ascending and
  //   descending order.
  //   Write the same thing using the different loops (for, while and do-while).
  const input: number = parseInt(
    readLine("Enter any number smaller than 100: ")
  );
  if (input < 1 || input >= 100 || isNaN(input)) {
    console.log("You're no fun.");
    return;
  }
  for (let i = 1; i <= input; i++) {
    console.log(i);
  }
  for (let i = input; i >= 1; i--) {
    console.log(i);
  }
  let j = 0;
  while (j < input) {
    j++;
    console.log(j);
  }
  while (j >= 1) {
    console.log(j);
    j--;
  }
  do {
    j++;
    console.log(j);
  } while (j < input);
  do {
    console.log(j);
    j--;
  } while (j >= 1);
}
function runExerciseThirteen() {
  // Generate a random number and save it to a variable, SecretNumber.
  // If he/she misses the first guess ask the user if he/she wants to guess the number again. Repeat the guessing until
  // user answers no or guess the correct number.
  // Limit the secret number to be from 1 to 10 so that it not become to hard to guess right.
  let SecretNumber: number = Math.floor(Math.random() * 10) + 1;
  let input: string = "";
  while (input.toLowerCase() != "no") {
    input = readLine(
      "I'm thinking of a number from 1 to 10. Wanna try to guess it? "
    );
    let inputNumber: number = parseInt(input);
    if (isNaN(inputNumber)) {
      continue;
    }
    if (inputNumber === SecretNumber) {
      console.log("You got it!");
      return;
    } else {
      console.log("Nope!");
    }
  }
}
function runExerciseFourteen() {
  for (let y = 1; y <= 10; y++) {
    let lineString = "";
    for (let x = 1; x <= 10; x++) {
      const sum = (x * y).toString();
      lineString += sum;
      for (let i = sum.length; i < 3; i++) {
        lineString += " ";
      }
      lineString += "|";
    }
    console.log(lineString);
  }
}
function runExerciseFifteen() {
  //Print the given * pattern on console using loop
  let startStars = 5;
  for (let y = startStars; y > 0; y--) {
    let lineString = "";
    for (let i = y; i < startStars; i++) {
      lineString += " ";
    }
    for (let x = 0; x < y; x++) {
      lineString += "* ";
    }
    console.log(lineString);
  }
}
function runExerciseSixteen() {
  // Write a method that keeps asking the user to enter numbers, until the user enters 0. Then displays a sum and
  // average of all numbers entered before 0
  let input = 0;
  let inputCount = -1;
  let total = 0;
  do {
    total += input;
    inputCount++;
    input = parseInt(readLine("Enter a number: "));
  } while (input != 0 && !isNaN(input));
  console.log("Total: " + total + "; Average: " + total / inputCount);
}
function runExerciseSeventeen() {
  // Ask the user to enter the number of values to display from the Fibonacci series, this number can be ither number
  // of values to display or max number to display (you only need to implement one of those two). Calculate and
  // display the selected number from the Fibonacci series on the console.
  let input = parseInt(readLine("Enter number of values to display: "));
  let sequence = [0, 1];
  if (input < 1 || isNaN(input)) {
    return;
  }
  if (input === 1) {
    console.log(0);
    return;
  }
  while (sequence.length < input) {
    sequence.push(
      sequence[sequence.length - 1] + sequence[sequence.length - 2]
    );
  }
  console.log(sequence.toString());
}
function runExerciseEightteen() {
  console.log("Nothing to see here.");
}
function runExerciseNineteen() {
  // Ask the user for the height and width of a triangle. Call a function to calculate the area of a triangle and have
  // height and width as parameters to that function. The function returns the area. Display the result in the console.
  let width = parseFloat(readLine("Enter width: "));
  let height = parseFloat(readLine("Enter height: "));
  console.log("Area = " + triangleArea(width, height));
}
function triangleArea(x: number, y: number): number {
  return (x * y) / 2;
}
function runExerciseTwenty() {
  // Write a swap function for swapping two numbers that you call. Pass values as parameters. Print the swapped
  // values inside function as well at the next line where you called this function.
  let myValues = new Array(2);
  myValues[0] = parseFloat(readLine("Enter first value: "));
  myValues[1] = parseFloat(readLine("Enter second value: "));
  console.log("Before function values: " + myValues.toString());
  swapNumbers(myValues);
  console.log("After function values: " + myValues.toString());
}
function swapNumbers(values: number[]): null {
  if (values.length != 2) {
    return null;
  }
  const temp = values[0];
  values[0] = values[1];
  values[1] = temp;
  console.log("In function values: " + values.toString());
  return null;
}

function runExerciseTwentyone() {
  // Ask the user to enter their date of birth. Call a method to calculate the current age and return the value in years.
  // Display the age on the console
  const input = readLine("Enter date of birth: ");
  console.log("You are " + getAge(input) + " years old.");
}

function getAge(birthdate: string): number {
  const milisecondsPerYear = 1000 * 60 * 60 * 24 * 365;
  let age =
    Math.abs(new Date(birthdate).getTime() - Date.now()) / milisecondsPerYear;

  return Math.floor(age);
}
function runExerciseTwentytwo() {
  const name = readLine("Enter your name: ");
  const birthdate: string = readLine(
    "Hello " + name + ". Please enter date of birth: "
  );
  if (
    getAge(birthdate) >= 18 &&
    readLine("Would you like to order a beer?(Y/N) ").toLowerCase() === "y"
  ) {
    console.log("Serving 1 beer to " + name + ".");
  } else if (
    readLine("Would you like to order a coke?(Y/N) ").toLowerCase() === "y"
  ) {
    console.log("Serving 1 coke to " + name + ".");
  } else {
    console.log("Well,  " + name + ", I'm not serving anything else.");
  }
}
function runExerciseTwentythree() {
  // Write a program to find the greatest number in an array. Pass an array of 5 numbers as a parameter to a method
  // and return the greatest number from the method and then display the result on the console.
  let myArray = [-4, 2, 18, 2, 5];
  console.log(
    "The largest number of the following: " +
      myArray.toString() +
      " is " +
      findLargest(myArray)
  );
}
function findLargest(input: number[]): number {
  let largestNumber = -Infinity;
  for (let i = 0; i < input.length; i++) {
    if (input[i] > largestNumber) {
      largestNumber = input[i];
    }
  }
  return largestNumber;
}
function runExerciseTwentyfour() {
  // Let the user input a string with numbers comma separated like “1,2,34,83,19,45”. Convert the number string to an
  // array and find the min, the max and the average value. (Use strings split function if required).
  const input = readLine("Enter a string with numbers comma separated: ");
  let numberStrings: string[] = input.split(",");
  let min = Infinity;
  let max = -Infinity;
  let sum = 0;
  let count = 0;
  for (let i = 0; i < numberStrings.length; i++) {
    const theNumber = parseFloat(numberStrings[i]);
    if (isNaN(theNumber)) {
      return;
    }
    if (theNumber > max) {
      max = theNumber;
    }
    if (theNumber < min) {
      min = theNumber;
    }
    sum += theNumber;
    count++;
  }
  console.log(
    "Min: " + min + "; Max: " + max + "; Average: " + sum / count + ";"
  );
}
function runExerciseTwentyfive() {
  // Generate and store 20 random integer numbers in a list and separate those numbers into two new lists. One with
  // even numbers and one with odd numbers.
  // Display all 3 lists
  const numberCount = 20;
  const randomValues: number[] = new Array(numberCount);
  const evens: number[] = [];
  const odds: number[] = [];
  for (let i = 0; i < numberCount; i++) {
    randomValues[i] = Math.floor(Math.random() * 1000);
  }
  for (let i = 0; i < numberCount; i++) {
    if (randomValues[i] % 2 == 0) {
      evens.push(randomValues[i]);
    } else {
      odds.push(randomValues[i]);
    }
  }
  console.log("All numbers: " + randomValues.toString());
  console.log("Even numbers: " + evens.toString());
  console.log("Odd numbers: " + odds.toString());
}
function runExerciseTwentysix() {
  // Ask the user to enter any 10 numbers and store them in an array. Loop through the array and print only the
  // negative numbers on the console
  const inputCount = 10;
  const inputNumbers: number[] = [];
  while (inputNumbers.length < inputCount) {
    const inputNumber: number = parseFloat(
      readLine(
        "Enter value number " +
          (inputNumbers.length + 1) +
          " out of " +
          inputCount +
          ": "
      )
    );
    if (!isNaN(inputNumber)) {
      inputNumbers.push(inputNumber);
    }
  }
  for (let i = 0; i < inputNumbers.length; i++) {
    if (inputNumbers[i] < 0) {
      console.log(inputNumbers[i]);
    }
  }
}
function runExerciseTwentyseven() {
  // Ask user to enter any twelve positive integer numbers. Store these numbers to an array. Display all numbers and
  // then separate the numbers into an odd number array and even number array. Then display these two arrays.
  const inputCount = 12;
  const inputNumbers: number[] = [];
  while (inputNumbers.length < inputCount) {
    const inputNumber: number = parseFloat(
      readLine(
        "Enter positive integer number " +
          (inputNumbers.length + 1) +
          " out of " +
          inputCount +
          ": "
      )
    );
    if ((!isNaN(inputNumber) && inputNumber < 0) || inputNumber % 1 === 0) {
      inputNumbers.push(inputNumber);
    }
  }
  console.log("All numbers: " + inputNumbers.toString());
  const evens: number[] = [];
  const odds: number[] = [];
  for (let i = 0; i < inputNumbers.length; i++) {
    if (inputNumbers[i] % 2 == 0) {
      evens.push(inputNumbers[i]);
    } else {
      odds.push(inputNumbers[i]);
    }
  }
  console.log("Even numbers: " + evens.toString());
  console.log("Odd numbers: " + odds.toString());
}
function runExerciseTwentyeight() {
  // Create two arrays with arbitrary size and fill one with random numbers. Then copy over the numbers from the
  // array with random numbers to the other array so that the even numbers are added (placed) first and odd numbers
  // last in the array.
  const numberCount = 20;
  const randomValues: number[] = new Array(numberCount);
  const sorted: number[] = new Array(numberCount);
  for (let i = 0; i < numberCount; i++) {
    randomValues[i] = Math.floor(Math.random() * 1000);
  }
  let start = 0;
  let end = numberCount - 1;
  for (let i = 0; i < numberCount; i++) {
    if (randomValues[i] % 2 == 0) {
      sorted[start] = randomValues[i];
      start++;
    } else {
      sorted[end] = randomValues[i];
      end--;
    }
  }
  console.log("All numbers: " + randomValues.toString());
  console.log("Sorted numbers: " + sorted.toString());
}
function runExerciseTwentynine() {
  // Create an array. Set the size of an array as a random number between 5 and 15. Fill the array with some random
  // numbers from 1 to 100. Sort this array without using the built in sort method. Display the content of the array
  // before and after sorting.
  const numberCount = Math.floor(Math.random() * 11) + 5;
  const randomValues: number[] = new Array(numberCount);
  for (let i = 0; i < numberCount; i++) {
    randomValues[i] = Math.floor(Math.random() * 1000);
  }
  console.log("Unsorted numbers: " + randomValues.toString());
  for (let i = 0; i < numberCount; i++) {
    let largestValue = i;
    for (let j = i + 1; j < numberCount; j++) {
      if (randomValues[j] > randomValues[largestValue]) {
        largestValue = j;
      }
    }
    if (largestValue != i) {
      let temp = randomValues[i];
      randomValues[i] = randomValues[largestValue];
      randomValues[largestValue] = temp;
    }
  }
  console.log("Sorted numbers: " + randomValues.toString());
}
function runExerciseThirty() {
  // Create an array. Set the size of an array as a random number between 5 and 15. Fill in the array with random
  // numbers (positive, smaller than 20, not repeated). Sort the array. Create another array of the same size and ask the
  // user if he/she wants to fill in the array with either square or cube result of the values from previous array. Display
  // the original array and the one with either squared or cubed values.
  const remainingValues = [];
  for (let i = 0; i < 20; i++) {
    remainingValues[i] = i;
  }
}
function runExerciseThirtyone() {}
function runExerciseThirtytwo() {}
function runExerciseThirtythree() {}

/* ^^^^^^^^^^^^  Add the rest of the exercise functions above this line ^^^^^^^^^^^^ */

let keepAlive = true;
console.clear();
while (keepAlive) {
  try {
    const assignmentChoice = parseInt(
      readLine("Enter assignment number (ctrl + C or -1 to exit): ")
    );
    console.log();
    switch (assignmentChoice) {
      case 1:
        runExerciseOne();
        break;
      case 2:
        runExerciseTwo();
        break;
      case 3:
        runExerciseThree();
        break;
      case 4:
        runExerciseFour();
        break;
      case 5:
        runExerciseFive();
        break;
      case 6:
        runExerciseSix();
        break;
      case 7:
        runExerciseSeven();
        break;
      case 8:
        runExerciseEight();
        break;
      case 9:
        runExerciseNine();
        break;
      case 10:
        runExerciseTen();
        break;
      case 11:
        runExerciseEleven();
        break;
      case 12:
        runExerciseTwelve();
        break;
      case 13:
        runExerciseThirteen();
        break;
      case 14:
        runExerciseFourteen();
        break;
      case 15:
        runExerciseFifteen();
        break;
      case 16:
        runExerciseSixteen();
        break;
      case 17:
        runExerciseSeventeen();
        break;
      case 18:
        runExerciseEightteen();
        break;
      case 19:
        runExerciseNineteen();
        break;
      case 20:
        runExerciseTwenty();
        break;
      case 21:
        runExerciseTwentyone();
        break;
      case 22:
        runExerciseTwentytwo();
        break;
      case 23:
        runExerciseTwentythree();
        break;
      case 24:
        runExerciseTwentyfour();
        break;
      case 25:
        runExerciseTwentyfive();
        break;
      case 26:
        runExerciseTwentysix();
        break;
      case 27:
        runExerciseTwentyseven();
        break;
      case 28:
        runExerciseTwentyeight();
        break;
      case 29:
        runExerciseTwentynine();
        break;
      case 30:
        runExerciseThirty();
        break;
      case 31:
        runExerciseThirtyone();
        break;
      case 32:
        runExerciseThirtytwo();
        break;
      case 33:
        runExerciseThirtythree();
        break;

      /* ^^^^^^^^^^^^  Add the rest of the exercises above this line ^^^^^^^^^^^^ */
      case -1:
        keepAlive = false;
        break;
      default:
        console.log(chalk.red("That is not a valid assignment number!"));
        break;
    }
    if (assignmentChoice !== -1) {
      console.log();
      readLine(chalk.dim("Press enter to continue..."));
      console.clear();
    } else {
      console.log(chalk.green("Exiting..."));
    }
  } catch (err) {
    console.log(chalk.red(err));
  }
}
