"use strict";
var OrderStatus;
(function (OrderStatus) {
    OrderStatus[OrderStatus["Pending"] = 0] = "Pending";
    OrderStatus[OrderStatus["Completed"] = 1] = "Completed";
    OrderStatus[OrderStatus["Cancelled"] = 2] = "Cancelled";
})(OrderStatus || (OrderStatus = {}));
let customerContainer = {
    value: {
        id: "CUST101",
        name: "Somya",
        email: "somya@example.com"
    }
};
console.log(customerContainer);
