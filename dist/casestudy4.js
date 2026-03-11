"use strict";
let score = 66;
console.log("Outer score:", score);
if (true) {
    let score = 87;
    console.log("Inner score:", score);
}
const COUNTRY = "India";
console.log("Country:", COUNTRY);
//rying to change a constant gives error
