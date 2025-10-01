// *** Ignore the following lines ***
import chalk from "chalk";
import prompt from "prompt-sync";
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
function runExerciseSixteen() {}
function runExerciseSeventeen() {}
function runExerciseEightteen() {}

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
