/* ==========================================================
                    SETTINGS.JS
========================================================== */

checkLogin();

const currentUser = getCurrentUser();

/* ===========================
        ELEMENTS
=========================== */

const darkMode = document.getElementById("darkMode");
const currency = document.getElementById("currency");

const budgetAlert = document.getElementById("budgetAlert");
const emailNotification = document.getElementById("emailNotification");

const exportBtn = document.getElementById("exportBtn");
const resetBudgetBtn = document.getElementById("resetBudgetBtn");
const clearBtn = document.getElementById("clearBtn");
const deleteAccountBtn = document.getElementById("deleteAccountBtn");

/* ===========================
        LOAD SETTINGS
=========================== */

function loadSettings(){

    darkMode.checked =
        JSON.parse(localStorage.getItem("darkMode")) || false;

    currency.value =
        localStorage.getItem("currency") || "INR";

    budgetAlert.checked =
        JSON.parse(localStorage.getItem("budgetAlert")) || false;

    emailNotification.checked =
        JSON.parse(localStorage.getItem("emailNotification")) || false;

}

/* ===========================
        SAVE SETTINGS
=========================== */

darkMode.addEventListener("change",()=>{

    localStorage.setItem("darkMode",darkMode.checked);

});

currency.addEventListener("change",()=>{

    localStorage.setItem("currency",currency.value);

});

budgetAlert.addEventListener("change",()=>{

    localStorage.setItem("budgetAlert",budgetAlert.checked);

});

emailNotification.addEventListener("change",()=>{

    localStorage.setItem("emailNotification",emailNotification.checked);

});

/* ===========================
        EXPORT CSV
=========================== */

exportBtn.addEventListener("click",()=>{

    const transactions = getUserTransactions();

    if(transactions.length===0){

        alert("No transactions found.");

        return;

    }

    let csv = "Title,Category,Type,Amount,Date\n";

    transactions.forEach(transaction=>{

        csv += `${transaction.title},${transaction.category},${transaction.type},${transaction.amount},${transaction.date}\n`;

    });

    const blob = new Blob([csv],{type:"text/csv"});

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "SpendWise_Transactions.csv";

    link.click();

});

/* ===========================
        RESET BUDGET
=========================== */

resetBudgetBtn.addEventListener("click",()=>{

    if(!confirm("Reset monthly budget?")) return;

    let users = getUsers();

    users = users.map(user=>{

        if(user.id===currentUser.id){

            user.monthlyBudget = 0;

        }

        return user;

    });

    saveUsers(users);

    currentUser.monthlyBudget = 0;

    setCurrentUser(currentUser);

    alert("Budget Reset Successfully.");

});

/* ===========================
    CLEAR TRANSACTIONS
=========================== */

clearBtn.addEventListener("click",()=>{

    if(!confirm("Delete all your transactions?")) return;

    let allTransactions = getTransactions();

    allTransactions = allTransactions.filter(transaction=>

        transaction.userId !== currentUser.id

    );

    saveTransactions(allTransactions);

    alert("All Transactions Deleted.");

});

/* ===========================
      DELETE ACCOUNT
=========================== */

deleteAccountBtn.addEventListener("click",()=>{

    const confirmDelete = confirm(

        "This action cannot be undone.\nDelete your account?"

    );

    if(!confirmDelete) return;

    /* Delete User */

    let users = getUsers();

    users = users.filter(user=>

        user.id !== currentUser.id

    );

    saveUsers(users);

    /* Delete Transactions */

    let allTransactions = getTransactions();

    allTransactions = allTransactions.filter(transaction=>

        transaction.userId !== currentUser.id

    );

    saveTransactions(allTransactions);

    /* Logout */

    logoutUser();

    alert("Account Deleted Successfully.");

    window.location.href="login.html";

});

/* ===========================
        START
=========================== */

loadSettings();