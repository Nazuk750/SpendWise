/* ==========================================================
                DASHBOARD.JS
========================================================== */

checkLogin();

/* ===========================
        USER
=========================== */

const currentUser = getCurrentUser();

document.getElementById("userName").textContent = currentUser.fullName;
document.getElementById("greeting").textContent = getGreeting();

/* ===========================
        ELEMENTS
=========================== */

const modal = document.getElementById("transactionModal");

const openBtn = document.querySelector(".quick-actions button");

const closeBtn = document.getElementById("closeModal");

const form = document.getElementById("transactionForm");

const transactionList = document.getElementById("transactionList");
const searchInput = document.getElementById("searchInput");

const filterType = document.getElementById("filterType");

const sortBy = document.getElementById("sortBy");
const toast = document.getElementById("toast");

const toastMessage = document.getElementById("toastMessage");

const deleteModal = document.getElementById("deleteModal");

const cancelDelete = document.getElementById("cancelDelete");

const confirmDelete = document.getElementById("confirmDelete");

let deleteTransactionId = null;

/* ===========================
        MODAL
=========================== */

openBtn.addEventListener("click", () => {

    modal.style.display = "flex";

});

closeBtn.addEventListener("click", () => {

    modal.style.display = "none";

});

window.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.style.display = "none";

    }

});

/* ===========================
        EDIT MODE
=========================== */

let editTransactionId = null;

/* ===========================
      ADD TRANSACTION
=========================== */

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const transaction = {

        id: editTransactionId || generateId(),

        userId: currentUser.id,

        title: document.getElementById("title").value.trim(),

        amount: Number(document.getElementById("amount").value),

        category: document.getElementById("category").value,

        type: document.getElementById("type").value,

        date: document.getElementById("date").value

    };

    if(editTransactionId){

        updateTransaction(transaction);
        showToast("✏️ Transaction Updated Successfully");

        editTransactionId = null;

    }

    else{

        addTransaction(transaction);
        showToast("✅ Transaction Added Successfully");

    }

    form.reset();

    modal.style.display = "none";

    loadDashboard();

});

/* ===========================
        DASHBOARD
=========================== */

function loadDashboard() {

    loadCards();

    loadTransactions();

    loadChart();

}

/* ===========================
        CARDS
=========================== */

function loadCards() {

    document.getElementById("totalIncome").textContent =
        formatCurrency(getTotalIncome());

    document.getElementById("totalExpense").textContent =
        formatCurrency(getTotalExpense());

    document.getElementById("totalBalance").textContent =
        formatCurrency(getBalance());

    document.getElementById("totalSavings").textContent =
        formatCurrency(getSavings());

}

/* ===========================
      TRANSACTIONS
=========================== */

function loadTransactions() {

    let data = getRecentTransactions();


    /* ======================
        SEARCH
====================== */

const keyword = searchInput.value.toLowerCase();

data = data.filter(transaction =>

    transaction.title.toLowerCase().includes(keyword) ||

    transaction.category.toLowerCase().includes(keyword)

);

/* ======================
        FILTER
====================== */

if(filterType.value !== "all"){

    data = data.filter(transaction=>

        transaction.type===filterType.value

    );

}

/* ======================
        SORT
====================== */

switch(sortBy.value){

    case "oldest":

        data.sort((a,b)=>a.id-b.id);

        break;

    case "highest":

        data.sort((a,b)=>b.amount-a.amount);

        break;

    case "lowest":

        data.sort((a,b)=>a.amount-b.amount);

        break;

    default:

        data.sort((a,b)=>b.id-a.id);

}

    if (data.length === 0) {

        transactionList.innerHTML = `

        <div class="empty-state">

            <h4>No Transactions Yet</h4>

            <p>Start managing your money by adding your first transaction.</p>

        </div>

        `;

        return;

    }

    transactionList.innerHTML = "";

    data.forEach(transaction => {

        transactionList.innerHTML += `

        <div class="transaction-card">

            <div class="transaction-left">

                <h4>${transaction.title}</h4>

                <p>${transaction.category}</p>

                <small>${formatDate(transaction.date)}</small>

            </div>

            <div class="transaction-right">

                <h3 class="${transaction.type}">

                    ${transaction.type === "income" ? "+" : "-"}

                    ${formatCurrency(transaction.amount)}

                </h3>

                <div class="actions">

                    <button
                        class="edit-btn"
                        onclick="editTransaction(${transaction.id})">

                        Edit

                    </button>

                    <button
                        class="delete-btn"
                        onclick="removeTransaction(${transaction.id})">

                        Delete

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

/* ===========================
        DELETE
=========================== */

function removeTransaction(id){

    deleteTransactionId = id;

    deleteModal.style.display = "flex";
    //showToast("🗑️ Transaction Deleted Successfully");

}

/* ===========================
        EDIT
=========================== */

function editTransaction(id){

    const transaction = getUserTransactions().find(item=>item.id===id);

    if(!transaction){

        return;

    }

    editTransactionId = id;

    document.getElementById("title").value = transaction.title;

    document.getElementById("amount").value = transaction.amount;

    document.getElementById("category").value = transaction.category;

    document.getElementById("type").value = transaction.type;

    document.getElementById("date").value = transaction.date;

    modal.style.display = "flex";

}

/* ===========================
        CHART
=========================== */

let chart;

function loadChart() {

    const ctx = document.getElementById("expenseChart");

    const income = getTotalIncome();

    const expense = getTotalExpense();

    if (chart) {

        chart.destroy();

    }

    chart = new Chart(ctx, {

        type: "doughnut",

        data: {

            labels: ["Income", "Expense"],

            datasets: [{

                data: [income, expense],

                backgroundColor: [

                    "#22C55E",

                    "#EF4444"

                ]

            }]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    position: "bottom"

                }

            }

        }

    });

}

cancelDelete.addEventListener("click",()=>{

    deleteModal.style.display="none";

});

confirmDelete.addEventListener("click",()=>{

    deleteTransaction(deleteTransactionId);

    deleteModal.style.display="none";

    deleteTransactionId = null;

    loadDashboard();

    showToast("🗑️ Transaction Deleted Successfully");

});

window.addEventListener("click",(e)=>{

    if(e.target===deleteModal){

        deleteModal.style.display="none";

    }

});

function showToast(message){

    toastMessage.textContent = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },3000);

}

/* ===========================
        START
=========================== */

loadDashboard();
searchInput.addEventListener("input",loadDashboard);

filterType.addEventListener("change",loadDashboard);

sortBy.addEventListener("change",loadDashboard);