"use strict";
function checkSign(num) {
    if (num > 0) {
        console.log("Number is positive");
    }
}
checkSign(10);
function evenOrOdd(num) {
    if (num % 2 === 0) {
        console.log("Even number");
    }
    else {
        console.log("Odd number");
    }
}
evenOrOdd(13);
function getGrade(score) {
    if (score >= 90) {
        return "A";
    }
    else if (score >= 80) {
        return "B";
    }
    else if (score >= 70) {
        return "C";
    }
    else if (score >= 60) {
        return "D";
    }
    else {
        return "F";
    }
}
getGrade(75);
function provideFeedback(grade) {
    switch (grade) {
        case "A":
            console.log("Excellent");
            break;
        case "B":
            console.log("Good");
            break;
        case "C":
            console.log("Average");
            break;
        case "D":
            console.log("Needs Improvement");
            break;
        case "F":
            console.log("Fail");
            break;
        default:
            console.log("Invalid grade");
    }
}
provideFeedback("B");
