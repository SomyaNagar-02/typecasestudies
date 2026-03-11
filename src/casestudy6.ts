function processTransaction(
    amount: number,
    description: string | undefined,
    isCredit: boolean
) {
    
    if (amount < 0) {
        throw new Error("Invalid amount");
    }


    if (description === undefined) {
        description = "No description";
    }

    
    console.log("Amount:", amount);
    console.log("Type:", isCredit ? "Credit" : "Debit");
    console.log("Description:", description);
}

// Function calls
processTransaction(200, "Shopping", false);
processTransaction(1000, undefined, true);
