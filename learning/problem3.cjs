//SET 1 — Patterns

//Find the sum of the first N even numbers.

const getSumOfNEvenNumbers =  (n) => {
     let sum = 0;
     for (let i = 1; i <= n;  i++){
         if (i % 2 === 0){
             sum += i;
         }
       
     }
     return sum;
 }
 const  evenNumbers= getSumOfNEvenNumbers(6);
 console.log(evenNumbers)

 //Find the sum of the first N odd numbers.

const getSumOfNOddNumbers =  (n) => {
     let sum = 0;
     for (let i = 1; i <= n;  i++){
         if (i % 2 !== 0){
             sum += i;
         }
       
     }
     return sum;
 }
 const  oddNumbers= getSumOfNOddNumbers(6);
 console.log(oddNumbers)

//Generate all even numbers in a given range [start, end].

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

//SET 2 — Number Properties

//Check if a number is a perfect square.

const isPerfectSquare = (num) => {
    const root = Math.sqrt(num);
  return root % 1 === 0;
};

console.log(isPerfectSquare(1))

// Count how many divisors a number has.

const countDivisors = (num) => {
  if (num <= 0) 
    return 0;

  let count = 0;
  for (let i = 1; i <= num; i++) {
    if (num % i === 0) count++;
  }
  return count;
};

console.log(countDivisors(4))

// Check if the digits of a number are in increasing order.

const primeFactors = (n) => {
  let num = n;
  const factors = [];

  for (let i = 2; i <= num; i++) {
    while (num % i === 0) {
      factors.push(i);
      num /= i;
    }
  }

  return factors;
};

console.log(primeFactors(45)); 

//SET 3 — Pattern Recognition

// Find the formula for the sum of first N natural numbers.

const sumNatural = (n) => (n * (n + 1)) / 2;

console.log(sumNatural(1)); 

// Print the following pattern for N:

// Find the next number in the sequence:

//SET 4 — Fun Math Logic

// Convert a number into its prime factorization (e.g., 36 → 2 × 2 × 3 × 3).
function factorial(n) {
  if (n === 0) {
    return 1;
  } else {
    return n * factorial(n - 1);
  }
}
console.log(factorial(4));

// Generate Fibonacci numbers up to N.
// Determine whether a number is a happy number.
// 2, 6, 12, 20, 30, 42, ?
// 1
// 1 2
// 1 2 3... 
 