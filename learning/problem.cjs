const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter a number: ", (input) => {
  const num = parseFloat(input);
  if (isNaN(num)) {
    console.log("Invalid input! Please enter a number.");
  } else {
    const result = num % 2 === 0 ? "even" : "odd";
    console.log(`The number ${num} is ${result}`);
  }
  rl.close();

});
