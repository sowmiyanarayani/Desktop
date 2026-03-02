//Find the sum of the first N even numbers.

// const getSumOfNEvenNumbers =  (n) => {
//     let sum = 0;
//     for (let i = 1; i <= n;  i++){
//         if (i % 2 === 0){
//             sum += i;
//         }
       
//     }
//     return sum;
// }
// const  result = getSumOfNEvenNumbers(6);
// console.log(result)

// const getSumOfNEvenNumbers =  (n) => {
//     let sum = 0;
//     let i = 1;
//     while (i <= n){
//         if (i % 2 === 0){
//             sum += i;
//         }
//        i++;
//     }
//     return sum;
// }
// const  result = getSumOfNEvenNumbers(6);
// console.log(result)


// const getSumOfNEvenNumbers =  (n) => {
//     let sum = 0;
//     let i = 2;
//     while (i <= n){
//         sum += i;
//         i+=2;
//     }
//     return sum;
// }
// const  result = getSumOfNEvenNumbers(6);
// console.log(result)
const getEvenNumbers = (start, end) => {
  let evenNumbers = [];

  for (let i = start; i <= end; i++) {
    if (i % 2 === 0) {   
      evenNumbers.push(i);
    }
  }

  return evenNumbers;
};

const result = getEvenNumbers(1, 10);
console.log(result);





//  const getEvenNumbers = (start, end) => {
//     let evenNumbers = [];
//     if ( start % 2 !== 0){
//         start++;
//     }
//     while (start <= end){
//         evenNumbers.push(start);
//         start+=2;
//     }
//     return evenNumbers;    

// }
//  const  result = getEvenNumbers(1, 10);
//  console.log(result)`




const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter first number: ", (num1) => {
  rl.question("Enter second number: ", (num2) => {
    rl.question("Enter an operator (+, -, *, /): ", (operator) => {
      
      let n1 = parseFloat(num1);
      let n2 = parseFloat(num2);
      let result;

      if (operator === "+") {
        result = n1 + n2;
      } else if (operator === "-") {
        result = n1 - n2;
      } else if (operator === "*") {
        result = n1 * n2;
      } else if (operator === "/") {
        result = n2 !== 0 ? n1 / n2 : "Error: Division by zero!";
      } else {
        result = "Invalid operator!";
      }

      console.log(`Result: ${result}`);
      rl.close();
    });
  });
});
