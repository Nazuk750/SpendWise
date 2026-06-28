/* ==========================================================
                    TRANSACTIONS.JS
========================================================== */

checkLogin();

/* ===========================
        ELEMENTS
=========================== */

const container = document.getElementById("transactionsContainer");

const searchInput = document.getElementById("searchTransaction");

const filterSelect = document.getElementById("filterTransaction");

const sortSelect = document.getElementById("sortTransaction");

/* ===========================
      LOAD TRANSACTIONS
=========================== */

function loadTransactions(){

    let data = [...getUserTransactions()];

    /* ---------- SEARCH ---------- */

    const keyword = searchInput.value.toLowerCase();

    data = data.filter(transaction =>

        transaction.title.toLowerCase().includes(keyword) ||

        transaction.category.toLowerCase().includes(keyword)

    );

    /* ---------- FILTER ---------- */

    if(filterSelect.value !== "all"){

        data = data.filter(transaction =>

            transaction.type === filterSelect.value

        );

    }

    /* ---------- SORT ---------- */

    switch(sortSelect.value){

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

    renderTransactions(data);

}

/* ===========================
      RENDER
=========================== */

function renderTransactions(data){

    if(data.length===0){

        container.innerHTML=`

        <div class="empty-state">

            <h3>No Transactions Found</h3>

            <p>Add transactions from Dashboard.</p>

        </div>

        `;

        return;

    }

    container.innerHTML="";

    data.forEach(transaction=>{

        container.innerHTML += `

        <div class="transaction-card">

            <div class="transaction-left">

                <h3>${transaction.title}</h3>

                <p>${transaction.category}</p>

                <small>${formatDate(transaction.date)}</small>

            </div>

            <div class="transaction-right">

                <h2 class="${
                    transaction.type==="income"
                    ? "income-text"
                    : "expense-text"
                }">

                    ${
                        transaction.type==="income"
                        ? "+"
                        : "-"
                    }

                    ${formatCurrency(transaction.amount)}

                </h2>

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

    if(confirm("Delete this transaction?")){

        deleteTransaction(id);

        loadTransactions();

    }

}

/* ===========================
      EDIT
=========================== */

function editTransaction(id){

    alert("Edit feature will be added from Dashboard modal.");

}

/* ===========================
      EVENTS
=========================== */

searchInput.addEventListener("input",loadTransactions);

filterSelect.addEventListener("change",loadTransactions);

sortSelect.addEventListener("change",loadTransactions);

/* ===========================
      START
=========================== */

loadTransactions();