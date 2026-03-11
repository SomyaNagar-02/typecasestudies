"use strict";
function describePerson(name, age) {
    if (age !== undefined) {
        console.log("Name: " + name + ", Age: " + age);
    }
    else {
        console.log("Name: " + name + ", Age: Unknown");
    }
}
function calculatePrice(basePrice, discount = 0.1) {
    return basePrice - basePrice * discount;
}
describePerson("Eve");
describePerson("Frank", 28);
console.log(calculatePrice(100));
console.log(calculatePrice(100, 0.2));
