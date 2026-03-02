const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a number: ", (num) => {
    const number = parseFloat(num);

    if (isNaN(number)) {
        console.log("Invalid number. Please enter a valid number.");
    } else {
        if (number > 0) {
            const type = number % 2 === 0 ? "even" : "odd";
            console.log(`The number ${number} is positive and ${type}`);
        } else if (number < 0) {
            const type = number % 2 === 0 ? "even" : "odd";
            console.log(`The number ${number} is negative and ${type}`);
        } else {
            
            console.log(`The number ${number} is zero`);
        }
    }

    rl.close();
});
