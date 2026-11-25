let studentName = "Jayaraj" ;
let age = 22 ;
let city = "Eluru" ;
const english = 76 ;
const social = 66 ;
let isStudentpassed = true ;

function greetStudent(studentName) {
    console.log("Welcome " + studentName);
}
greetStudent(studentName);
console.log(age);
console.log(city);
function calculateTotal(m1, m2) {
    return m1 + m2 ;
}
const result = calculateTotal(english, social);
console.log(result);

function calculateAverage(total, subjects) {
    return total / subjects ;
}
const result1 = calculateAverage(result, 2);
console.log(result1);

function calculateArea(width, height) {
    return width*height ;
}
const result3 = calculateArea(10, 5);
console.log(result3);
function calculatepercentage(obtainedMarks,maximumMarks) {
    return (obtainedMarks/maximumMarks)*100 ;
}
const result4 = calculatepercentage(result, 200);
console.log(result4);
console.log(isStudent);