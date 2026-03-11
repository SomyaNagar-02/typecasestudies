//data model given

type Transaction = {
  id: number;
  type: "checkout" | "return" | "cancelled" | "priority";
};

const transactions: Transaction[] = [
  { id: 1, type: "checkout" },
  { id: 2, type: "cancelled" },
  { id: 3, type: "return" },
  { id: 4, type: "priority" },
  { id: 5, type: "checkout" }
];

const inventory: { [key: string]: number } = {
  "The Hobbit": 3,
  "1984": 5,
  "TypeScript Guide": 2
};

const visitors: string[] = ["Alice", "Bob", "Carol"];

//1. for loop 
const transactionCount = {
  checkout: 0,
  return: 0,
  cancelled: 0,
  priority: 0
};

for (let i = 0; i < transactions.length; i++) {
  transactionCount[transactions[i].type]++;
}

console.log("Transaction Count:", transactionCount);


//2.while loop

let i=0;
while (true) {
  const tx = transactions[i++];
  if (!tx) break;

  console.log("transaction:", tx.id);

  if (tx.type === "priority") {
    console.log("Priority transaction arrived. Break.");
    break;
  }
}


//do-while loop
let returnQueue = [];
let index = 0;

do {
  if (transactions[index].type === "return") {
    returnQueue.push(transactions[index]);
  }
  index++;
} while (index < transactions.length);

console.log("Return queue:", returnQueue);



// 4. Reset inventory
for (let book in inventory) {
  inventory[book] = 0;
}

console.log("Inventory reset:", inventory);


