/* ==========================================================
                    SPENDWISE AUTH SYSTEM
========================================================== */

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

/* ==========================================================
                    REGISTER
========================================================== */

if (registerForm) {

    registerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const terms = document.getElementById("terms").checked;

        if (fullName.length < 3) {
            alert("Name should be at least 3 characters.");
            return;
        }

        if (!validateEmail(email)) {
            alert("Enter a valid email.");
            return;
        }

        if (password.length < 8) {
            alert("Password must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        if (!terms) {
            alert("Please accept Terms & Conditions.");
            return;
        }

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            alert("Email already registered.");
            return;
        }

        const newUser = {

            id: Date.now(),

            fullName,

            email,

            password,

            joinedAt: new Date().toLocaleDateString(),

            transactions: []

        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration Successful!");

        window.location.href = "login.html";

    });

}

/* ==========================================================
                        LOGIN
========================================================== */

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();

        const password = document.getElementById("password").value;

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(user =>

            user.email === email &&
            user.password === password

        );

        if (!user) {

            alert("Invalid Email or Password");

            return;

        }

        localStorage.setItem(

            "loggedInUser",

            JSON.stringify(user)

        );

        alert("Login Successful!");

        window.location.href = "dashboard.html";

    });

}

/* ==========================================================
                    CHECK LOGIN
========================================================== */

function checkLogin() {

    const user = JSON.parse(

        localStorage.getItem("loggedInUser")

    );

    if (!user) {

        window.location.href = "login.html";

    }

}

/* ==========================================================
                        LOGOUT
========================================================== */

function logout() {

    localStorage.removeItem("loggedInUser");

    window.location.href = "login.html";

}

/* ==========================================================
                    EMAIL VALIDATION
========================================================== */

function validateEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}