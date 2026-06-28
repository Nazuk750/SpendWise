/* ==========================================================
                    BUDGET.JS
========================================================== */

checkLogin();

/* ===========================
        USER
=========================== */

const currentUser = getCurrentUser();

/* ===========================
        ELEMENTS
=========================== */

const budgetInput = document.getElementById("budgetInput");
const saveBudgetBtn = document.getElementById("saveBudget");

const budgetAmount = document.getElementById("budgetAmount");
const spentAmount = document.getElementById("spentAmount");
const remainingAmount = document.getElementById("remainingAmount");

const usagePercent = document.getElementById("usagePercent");
const budgetProgress = document.getElementById("budgetProgress");

const budgetStatus = document.getElementById("budgetStatus");

const expenseList = document.getElementById("expenseList");

/* ===========================
        GET USER BUDGET
=========================== */

function getBudget() {

    return currentUser.monthlyBudget || 0;

}

/* ===========================
        SAVE BUDGET
=========================== */

saveBudgetBtn.addEventListener("click", () => {

    const amount = Number(budgetInput.value);

    if (amount <= 0) {

        alert("Please enter a valid budget.");

        return;

    }

    currentUser.monthlyBudget = amount;

    let users = getUsers();

    users = users.map(user => {

        if (user.id === currentUser.id) {

            return currentUser;

        }

        return user;

    });

    saveUsers(users);

    setCurrentUser(currentUser);

    budgetInput.value = "";

    loadBudget();

});

/* ===========================
        LOAD BUDGET
=========================== */

function loadBudget() {

    const budget = getBudget();

    const spent = getTotalExpense();

    const remaining = budget - spent;

    budgetAmount.textContent = formatCurrency(budget);

    spentAmount.textContent = formatCurrency(spent);

    remainingAmount.textContent = formatCurrency(remaining);

    updateProgress(budget, spent);

    loadRecentExpenses();

}

/* ===========================
        PROGRESS
=========================== */

function updateProgress(budget, spent) {

    if (budget === 0) {

        budgetProgress.style.width = "0%";

        usagePercent.textContent = "0%";

        budgetStatus.textContent =
        "Set your monthly budget to start tracking.";

        return;

    }

    let percent = Math.round((spent / budget) * 100);

    if (percent > 100) {

        percent = 100;

    }

    budgetProgress.style.width = percent + "%";

    usagePercent.textContent = percent + "%";

    if (percent < 50) {

        budgetStatus.textContent =
        "🟢 Excellent! You're managing your budget well.";

        budgetProgress.style.background = "#22C55E";

    }

    else if (percent < 80) {

        budgetStatus.textContent =
        "🟡 Good! Keep an eye on your spending.";

        budgetProgress.style.background = "#F59E0B";

    }

    else if (percent < 100) {

        budgetStatus.textContent =
        "🟠 Warning! You're close to your budget limit.";

        budgetProgress.style.background = "#F97316";

    }

    else {

        budgetStatus.textContent =
        "🔴 Budget exceeded! Try to reduce your expenses.";

        budgetProgress.style.background = "#EF4444";

    }

}

/* ===========================
        RECENT EXPENSES
=========================== */

function loadRecentExpenses() {

    const expenses = getUserTransactions()

        .filter(transaction => transaction.type === "expense")

        .sort((a, b) => b.id - a.id)

        .slice(0, 5);

    if (expenses.length === 0) {

        expenseList.innerHTML = `

            <div class="empty-state">

                No Expense Found

            </div>

        `;

        return;

    }

    expenseList.innerHTML = "";

    expenses.forEach(transaction => {

        expenseList.innerHTML += `

        <div class="expense-item">

            <div class="expense-left">

                <h4>${transaction.title}</h4>

                <small>${formatDate(transaction.date)}</small>

            </div>

            <div class="expense-right">

                ${formatCurrency(transaction.amount)}

            </div>

        </div>

        `;

    });

}

/* ===========================
        START
=========================== */

loadBudget();