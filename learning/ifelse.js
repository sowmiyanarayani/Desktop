// Given temperature:

// above 30 → "Hot"

// 15 to 30 → "Warm"

// below 15 → "Cold"

// Use if / else if / else.

let temperature = 10;

if (temperature > 30) {
    console.log("Hot");
} else if (temperature >= 15 && temperature <= 30) {
    console.log("Warm");
} else {
    console.log("Cold");
}

// Check if a password is:

// length ≥ 8 → "Strong password"

// else → "Weak password"

let password = 6;
if (password >= 8){
    console.log("strong password")
}else{
    console.log("weak password")
}

// Task 4: Traffic Light System

// Given a color:
// "red" → "Stop"
// "yellow" → "Slow down"
// "green" → "Go"
// anything else → "Invalid light"

let color = "purple";
if (color === "red"){
    console.log("stop")
}else if(color === "yellow"){
    console.log("slow down")
}else if(color === "green"){
    console.log("go")
}else{
    console.log("invalid light")
}

// Task 3: Check Divisibility

// Given a number:
// divisible by 3 and 5 → "FizzBuzz"
// divisible by only 3 → "Fizz"
// divisible by only 5 → "Buzz"
// else → "Not divisible"
 let number = 15;

 if (number % 3 === 0  && number % 5 === 0){
 console.log("FizzBuzz")
 } else if (number % 3 === 0){
    console.log("Fizz")
 } else if (number % 5 === 0){
    console.log("Buzz")
 } else {
    console.log("Not Divisible")
 }

//  Task 5: Grade System

// Given marks:
// 90–100 → Grade A
// 70–89 → Grade B
// 50–69 → Grade C
// below 50 → Fail



let weight = 50; // in kg
let height = 1.5; // in meters

let bmi = weight / (height * height);

console.log("BMI Value:", bmi.toFixed(1));

if (bmi < 18.5) {
    console.log("Underweight");
} else if (bmi >= 18.5 && bmi <= 24.9) {
    console.log("Normal");
} else if (bmi >= 25 && bmi <= 29.9) {
    console.log("Overweight");
} else {
    console.log("Obese");
}
