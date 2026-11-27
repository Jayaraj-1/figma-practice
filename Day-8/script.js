// Day 8: marks toolkit and guessing game
//grading marks
function getGrade(marks) {
    if (marks >= 75) {
        return "Distinction";
    } else if (marks >= 50) {
        return "Pass";
    }
    else {
        return "Fail";
    }
}
console.log("getGrade(90):", getGrade(90));
console.log("getGrade(60):", getGrade(60));
console.log("getGrade(30):", getGrade(30));
//isvalid
function isValidMarks(marks) {
    return marks >= 0 && marks <= 100;
}
console.log("isValidMarks(85):", isValidMarks(85));
console.log("isValidMarks(-5):", isValidMarks(-5));
console.log("isValidMarks(120):", isValidMarks(120));
//even or odd
function evenOrOdd(number) {
    if (number % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}
console.log(evenOrOdd(7));
console.log(evenOrOdd(10));

function discountMessage(age, isMember) {
    if (age < 12 || age >= 60 || isMember) {
        return "Discount";
    } else {
        return "No discount";
    }
}
console.log(discountMessage(8, false));
console.log(discountMessage(30, false));
console.log(discountMessage(30, true));
console.log(discountMessage(65, false));

//loops
for (let i = 1; i <= 10; i++) {
    console.log(i);
}
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

let i = 5;
while (i >= 1) {
    console.log(i);
    i--;
}
console.log("Go!");

function sumTo(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum = sum + i;
    }
    return sum;
}
console.log("sumTo(5):", sumTo(5));
console.log("sumTo(100):", sumTo(100));

for (let i = 1; i <= 10; i++) {
    console.log(`7x${i}=${7 * i}`);
}

for (let i = 1; i <= 100; i++) {
    if (i > 50 && i % 7 == 0) {
        console.log(i);
        break;
    }
}

//arrays

const marks = [70, 85, 60, 95, 40];
console.log(`first item:${marks[0]}`);
console.log(`last item:${marks[4]}`);
console.log(marks.length);

function totalOf(list) {
    let total = 0;
    for (let i = 0; i < list.length; i++) {
        total = total + list[i];
    }
    return total;
}
function averageOf(list) {
    return totalOf(list) / list.length;
}
console.log("totalOf(marks):",totalOf(marks));
console.log("averageOf(marks):",averageOf(marks));

function biggest(list) {
    let biggest = list[0];

    for (let i = 1; i < list.length; i++) {
        if (list[i] > biggest) {
            biggest = list[i];
        }
    }

    return biggest;
}
console.log(biggest(marks));
marks.push(88);
console.log("After push:", marks);
marks.pop();
console.log("After pop:", marks);
console.log(marks.includes(60));
console.log(marks.includes(100));

// Guessing game
const secret = Math.floor(Math.random() * 100) + 1;
console.log("Secret (for testing):", secret);

let found = false;       // declared BEFORE the loop, only once
let attempts = 0;

for (let i = 1; i <= 7; i++) {
    const input = prompt(`Attempt ${i} of 7: guess a number from 1 to 100`);   // ONE prompt

    if (input === null) {
        break;                                   // Cancel stops the game
    }

    const guess = Number(input);
    attempts = i;

    if (guess < 1 || guess > 100) {              // range check FIRST
        alert("Enter a number from 1 to 100");
    } else if (guess < secret) {
        alert("Too low");
    } else if (guess > secret) {
        alert("Too high");
    } else {
        found = true;                            // set it BEFORE break
        alert("Correct!");
        break;
    }
}

if (found) {
    alert(`You guessed it in ${attempts} attempts!`);
} else {
    alert(`The secret number was ${secret}`);
}