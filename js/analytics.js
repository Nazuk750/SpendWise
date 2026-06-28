/* ==========================================================
                    ANALYTICS.JS
========================================================== */

checkLogin();

/* ===========================
        USER DATA
=========================== */

const currentUser = getCurrentUser();

const usertransactions = getUserTransactions();

/* ===========================
        SUMMARY
=========================== */

function loadSummary() {

    document.getElementById("totalTransactions").textContent =
        usertransactions.length;

    document.getElementById("analyticsTransactions").textContent =
        usertransactions.length;

    document.getElementById("analyticsIncome").textContent =
        formatCurrency(getTotalIncome());

    document.getElementById("analyticsExpense").textContent =
        formatCurrency(getTotalExpense());

    document.getElementById("analyticsSavings").textContent =
        formatCurrency(getSavings());

}

/* ===========================
        CATEGORY CHART
=========================== */

let categoryChart;

function loadCategoryChart() {

    const expenseTransactions = usertransactions.filter(t => t.type === "expense");

    const categoryTotals = {};

    expenseTransactions.forEach(transaction => {

        if (!categoryTotals[transaction.category]) {

            categoryTotals[transaction.category] = 0;

        }

        categoryTotals[transaction.category] += transaction.amount;

    });

    const labels = Object.keys(categoryTotals);

    const values = Object.values(categoryTotals);

    if (categoryChart) {

        categoryChart.destroy();

    }

    categoryChart = new Chart(

        document.getElementById("categoryChart"),

        {

            type: "doughnut",

            data: {

                labels,

                datasets: [{

                    data: values,

                    backgroundColor: [

                        "#4F46E5",

                        "#22C55E",

                        "#EF4444",

                        "#F59E0B",

                        "#06B6D4",

                        "#8B5CF6",

                        "#EC4899",

                        "#10B981"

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

        }

    );

}

/* ===========================
      INCOME VS EXPENSE
=========================== */

let incomeExpenseChart;

function loadIncomeExpenseChart() {

    if (incomeExpenseChart) {

        incomeExpenseChart.destroy();

    }

    incomeExpenseChart = new Chart(

        document.getElementById("incomeExpenseChart"),

        {

            type: "pie",

            data: {

                labels: ["Income", "Expense"],

                datasets: [{

                    data: [

                        getTotalIncome(),

                        getTotalExpense()

                    ],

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

        }

    );

}

/* ===========================
      MONTHLY CHART
=========================== */

let monthlyChart;

function loadMonthlyChart() {

    const monthly = {};

    usertransactions.forEach(transaction => {

        const month = transaction.date.substring(0,7);

        if(!monthly[month]){

            monthly[month]=0;

        }

        if(transaction.type==="expense"){

            monthly[month]+=transaction.amount;

        }

    });

    const labels = Object.keys(monthly);

    const values = Object.values(monthly);

    if(monthlyChart){

        monthlyChart.destroy();

    }

    monthlyChart = new Chart(

        document.getElementById("monthlyChart"),

        {

            type:"bar",

            data:{

                labels,

                datasets:[{

                    label:"Expenses",

                    data:values,

                    backgroundColor:"#4F46E5"

                }]

            },

            options:{

                responsive:true,

                plugins:{

                    legend:{display:false}

                }

            }

        }

    );

}

/* ===========================
        INSIGHTS
=========================== */

function loadInsights(){

    const expenses = usertransactions.filter(t=>t.type==="expense");

    if(expenses.length===0){

        return;

    }

    const categoryTotals={};

    expenses.forEach(transaction=>{

        if(!categoryTotals[transaction.category]){

            categoryTotals[transaction.category]=0;

        }

        categoryTotals[transaction.category]+=transaction.amount;

    });

    let highestCategory="-";

    let highestAmount=0;

    for(let category in categoryTotals){

        if(categoryTotals[category]>highestAmount){

            highestAmount=categoryTotals[category];

            highestCategory=category;

        }

    }

    document.getElementById("highestCategory").textContent=
    highestCategory;

    const average=

    expenses.reduce((sum,t)=>sum+t.amount,0)/expenses.length;

    document.getElementById("averageExpense").textContent=

    formatCurrency(Math.round(average));

}

/* ===========================
        START
=========================== */

loadSummary();

loadCategoryChart();

loadIncomeExpenseChart();

loadMonthlyChart();

loadInsights();