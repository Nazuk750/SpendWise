/* ==========================================================
                    PROFILE.JS
========================================================== */

checkLogin();

/* ===========================
        USER
=========================== */

let currentUser = getCurrentUser();
let users = getUsers();

/* ===========================
        ELEMENTS
=========================== */

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const gender = document.getElementById("gender");
const dob = document.getElementById("dob");

const currentPassword = document.getElementById("currentPassword");
const newPassword = document.getElementById("newPassword");
const confirmPassword = document.getElementById("confirmPassword");

const profileForm = document.getElementById("profileForm");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

/* ===========================
        LOAD PROFILE
=========================== */

function loadProfile() {

    profileName.textContent = currentUser.fullName;
    profileEmail.textContent = currentUser.email;

    fullName.value = currentUser.fullName || "";
    email.value = currentUser.email || "";
    phone.value = currentUser.phone || "";
    gender.value = currentUser.gender || "";
    dob.value = currentUser.dob || "";

    updateProfileProgress();

}

/* ===========================
        PROFILE PROGRESS
=========================== */

function updateProfileProgress() {

    let completed = 0;

    if(fullName.value.trim() !== "") completed++;
    if(email.value.trim() !== "") completed++;
    if(phone.value.trim() !== "") completed++;
    if(gender.value !== "") completed++;
    if(dob.value !== "") completed++;

    const percentage = completed * 20;

    progressFill.style.width = percentage + "%";
    progressText.textContent = percentage + "%";

}

/* ===========================
        SAVE PROFILE
=========================== */

profileForm.addEventListener("submit",function(e){

    e.preventDefault();

    if(currentPassword.value !== "" && currentPassword.value !== currentUser.password){

        alert("Current password is incorrect.");

        return;

    }

    if(newPassword.value !== ""){

        if(newPassword.value.length < 8){

            alert("New password must contain at least 8 characters.");

            return;

        }

        if(newPassword.value !== confirmPassword.value){

            alert("Passwords do not match.");

            return;

        }

        currentUser.password = newPassword.value;

    }

    currentUser.fullName = fullName.value.trim();
    currentUser.email = email.value.trim();
    currentUser.phone = phone.value.trim();
    currentUser.gender = gender.value;
    currentUser.dob = dob.value;

    users = users.map(user => {

        if(user.id === currentUser.id){

            return currentUser;

        }

        return user;

    });

    saveUsers(users);

    setCurrentUser(currentUser);

    loadProfile();

    currentPassword.value = "";
    newPassword.value = "";
    confirmPassword.value = "";

    alert("✅ Profile Updated Successfully");

});

/* ===========================
        LIVE PROGRESS
=========================== */

fullName.addEventListener("input",updateProfileProgress);
email.addEventListener("input",updateProfileProgress);
phone.addEventListener("input",updateProfileProgress);
gender.addEventListener("change",updateProfileProgress);
dob.addEventListener("change",updateProfileProgress);

/* ===========================
        START
=========================== */

loadProfile();