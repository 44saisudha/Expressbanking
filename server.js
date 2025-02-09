const express = require("express");
const bodyParser = require("body-parser");

const app = express();
const port = 3000;

app.use(bodyParser.json());

let accounts = [];
let transactions = []; // Store transactions
let accountNumber = 1000; // Start account numbers from 1000

// ✅ Create a new bank account
app.post("/create-account", (req, res) => {
    const { name, email, initialDeposit } = req.body;

    if (!name || !email || initialDeposit === undefined) {
        return res.status(400).json({ message: "Name, email, and initialDeposit are required." });
    }

    const newAccount = {
        accountNumber: accountNumber++, // Auto-increment account number
        name,
        email,
        balance: initialDeposit
    };

    accounts.push(newAccount);

    res.status(201).json({ message: "Account created", accountNumber: newAccount.accountNumber });
});

// ✅ Check balance of a specific account
app.get("/check-balance/:accountNumber", (req, res) => {
    const accountNum = parseInt(req.params.accountNumber);
    const account = accounts.find(acc => acc.accountNumber === accountNum);

    if (!account) {
        return res.status(404).json({ message: "Account not found" });
    }

    res.status(200).json({ balance: account.balance });
});

// ✅ Transfer money and record transaction
app.post("/transfer-money", (req, res) => {
    const { fromAcct, toAcct, amount } = req.body;

    if (!fromAcct || !toAcct || amount === undefined || amount <= 0) {
        return res.status(400).json({ message: "Valid fromAcct, toAcct, and amount are required." });
    }

    const sender = accounts.find(acc => acc.accountNumber === fromAcct);
    const receiver = accounts.find(acc => acc.accountNumber === toAcct);

    if (!sender) {
        return res.status(404).json({ message: "Sender account not found" });
    }
    if (!receiver) {
        return res.status(404).json({ message: "Receiver account not found" });
    }
    if (sender.balance < amount) {
        return res.status(400).json({ message: "Insufficient balance" });
    }

    // Perform transfer
    sender.balance -= amount;
    receiver.balance += amount;

    // Record the transaction
    transactions.push({
        fromAcct,
        toAcct,
        amount,
        timestamp: new Date().toISOString()
    });

    res.status(200).json({ message: "Transfer done" });
});

// ✅ Get transaction history of an account
app.get("/transactions/:accountNumber", (req, res) => {
    const accountNum = parseInt(req.params.accountNumber);

    // Filter transactions where the account is either sender or receiver
    const accountTransactions = transactions.filter(
        txn => txn.fromAcct === accountNum || txn.toAcct === accountNum
    );

    if (accountTransactions.length === 0) {
        return res.status(404).json({ message: "No transactions found for this account" });
    }

    res.status(200).json({ transactions: accountTransactions });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
