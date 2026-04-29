// ===== FITUR "INGAT EMAIL & PASSWORD" DENGAN LOCALSTORAGE =====

// Ambil elemen input
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginForm = document.getElementById("loginForm");

// Saat halaman dibuka, ambil data yang tersimpan
window.onload = function () {
    if (localStorage.getItem("savedEmail")) {
        emailInput.value = localStorage.getItem("savedEmail");
    }

    if (localStorage.getItem("savedPassword")) {
        passwordInput.value = localStorage.getItem("savedPassword");
    }
};

// Saat form dikirim, simpan data ke localStorage
loginForm.addEventListener("submit", function () {
    localStorage.setItem("savedEmail", emailInput.value);
    localStorage.setItem("savedPassword", passwordInput.value);
});