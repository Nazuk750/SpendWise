/* ==========================================================
                TRANSACTION.JS
========================================================== */

let transactions = getTransactions();

/* ===========================
        USER DATA
=========================== */

const loggedInUser = getCurrentUser();

/* ===========================
      USER TRANSACTIONS
=========================== */

function getUserTransactions() {

    return transactions.filter(transaction =>
        transaction.userId === loggedInUser.id
    );

}

/* ===========================
      ADD TRANSACTION
=========================== */

function addTransaction(transaction){

    transactions.push(transaction);

    saveTransactions(transactions);

    transactions = getTransactions();

}

/* ===========================
      DELETE TRANSACTION
=========================== */

function deleteTransaction(id){

    transactions = transactions.filter(transaction=>{

        return transaction.id !== id;

    });

    saveTransactions(transactions);

}

/* ===========================
      UPDATE TRANSACTION
=========================== */
function updateTransaction(updatedTransaction){

    transactions = transactions.map(transaction=>{

        if(transaction.id===updatedTransaction.id){

            return updatedTransaction;

        }

        return transaction;

    });

    saveTransactions(transactions);

    transactions = getTransactions();

}

/* ===========================
      TOTAL INCOME
=========================== */

function getTotalIncome(){

    return getUserTransactions()

    .filter(transaction=>transaction.type==="income")

    .reduce((total,transaction)=>

        total+transaction.amount

    ,0);

}

/* ===========================
      TOTAL EXPENSE
=========================== */

function getTotalExpense(){

    return getUserTransactions()

    .filter(transaction=>transaction.type==="expense")

    .reduce((total,transaction)=>

        total+transaction.amount

    ,0);

}

/* ===========================
      TOTAL BALANCE
=========================== */

function getBalance(){

    return getTotalIncome()-getTotalExpense();

}

/* ===========================
      TOTAL SAVINGS
=========================== */

function getSavings(){

    return getBalance();

}

/* ===========================
      RECENT TRANSACTIONS
=========================== */

function getRecentTransactions(){

    return getUserTransactions()

    .sort((a,b)=>b.id-a.id);

}
