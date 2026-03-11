type CustomerID=string;

type Customer={
    id:CustomerID;
    name:string;
    email?:string;
};

enum OrderStatus {
    Pending,
    Completed,
    Cancelled
}

type ProcessOrder=(
    orderID:number,
    callback:(status:OrderStatus)=>void)=>void;


type Container<T> = {
    value: T;
};

let customerContainer: Container<Customer> = {
    value: {
        id: "CUST101",
        name: "Somya",
        email: "somya@example.com"
    }
};


console.log(customerContainer);
