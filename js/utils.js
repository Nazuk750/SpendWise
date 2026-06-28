/* ==========================================================
                    UTILS
========================================================== */

function formatCurrency(amount){

    return `₹${Number(amount).toLocaleString("en-IN")}`;

}

function generateId(){

    return Date.now();

}

function getGreeting(){

    const hour = new Date().getHours();

    if(hour<12) return "Good Morning ☀️";

    if(hour<17) return "Good Afternoon 🌤️";

    return "Good Evening 🌙";

}

function formatDate(date){

    return new Date(date).toLocaleDateString("en-IN",{

        day:"numeric",

        month:"short",

        year:"numeric"

    });

}