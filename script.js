
let transactions = JSON.parse(localStorage.getItem("monetraTransactions")) || [];

const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const balanceDisplay = document.getElementById("balance");
const incomeDisplay = document.getElementById("income");
const expenseDisplay = document.getElementById("expense");

const transactionList = document.getElementById("transaction-list");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (description === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    saveTransactions();
    form.reset();

    updateDashboard();
    displayTransactions();
});

function updateDashboard() {
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function(transaction) {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }
    });

    const balance = totalIncome - totalExpense;

    balanceDisplay.textContent = "₹" + balance.toFixed(2);
    incomeDisplay.textContent = "₹" + totalIncome.toFixed(2);
    expenseDisplay.textContent = "₹" + totalExpense.toFixed(2);
}

function displayTransactions() {
    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML = "<li>No transactions yet.</li>";
        return;
    }

    transactions.forEach(function(transaction) {
        const listItem = document.createElement("li");

        listItem.textContent =
            transaction.description + " - ₹" +
            transaction.amount.toFixed(2) + " (" +
            transaction.type + ") ";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(transaction.id);
        });

        listItem.appendChild(deleteButton);
        transactionList.appendChild(listItem);
    });
}

function deleteTransaction(id) {
    transactions = transactions.filter(function(transaction) {
        return transaction.id !== id;
    });

    saveTransactions();
    updateDashboard();
    displayTransactions();
}

function saveTransactions() {
    localStorage.setItem("monetraTransactions", JSON.stringify(transactions));
}

updateDashboard();
displayTransactions();
