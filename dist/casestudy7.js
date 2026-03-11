"use strict";
var Role;
(function (Role) {
    Role[Role["Doctor"] = 0] = "Doctor";
    Role[Role["Nurse"] = 1] = "Nurse";
    Role[Role["Admin"] = 2] = "Admin";
})(Role || (Role = {}));
let staffdata = [
    { id: 1, name: "Amit Mishra", role: Role.Doctor },
    { id: 2, name: "Neha Patel", role: Role.Nurse },
    { id: 3, name: "Rahul Gandhi", role: Role.Admin }
];
function printstaff(staff) {
    for (let i of staff) {
        console.log("Name: ", i.name, " Role: ", Role[i.role]);
    }
}
printstaff(staffdata);
