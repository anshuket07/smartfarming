document.addEventListener("DOMContentLoaded", () => {

    const signupForm = document.getElementById("signupForm");
    const loginForm = document.getElementById("loginForm");
    const message = document.getElementById("message");
    const loginMessage = document.getElementById("loginMessage");

    // ================= SIGNUP =================
    if (signupForm) {
        signupForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const username = document.getElementById("username").value.trim();
            const email = document.getElementById("email").value.trim();
            const pass = document.getElementById("password").value.trim();
            const cpass = document.getElementById("confirmPassword").value.trim();

            if (!username || !email || !pass || !cpass) {
                return showMessage("Please fill all fields", "error", message);
            }

            if (pass !== cpass) {
                return showMessage("Passwords do not match", "error", message);
            }

            // localStorage users
            const users = JSON.parse(localStorage.getItem("users") || "[]");
            const exists = users.find(u => u.username === username || u.email === email);
            if (exists) return showMessage("Account already exists! Login instead.", "error", message);

            users.push({ username, email, password: pass });
            localStorage.setItem("users", JSON.stringify(users));

            showMessage("Signup successful! Redirecting to Login...", "success", message);
            setTimeout(() => window.location.href = "index.html", 1200);
        });
    }

    // ================= LOGIN =================
    if (loginForm) {
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const user = document.getElementById("loginUsername").value.trim();
            const pass = document.getElementById("loginPassword").value.trim();

            if (!user || !pass) return showMessage("Enter username & password", "error", loginMessage);

            const users = JSON.parse(localStorage.getItem("users") || "[]");
            const found = users.find(u => u.username === user);

            if (!found) return showMessage("Account not found! Please Sign Up.", "error", loginMessage);
            if (found.password !== pass) return showMessage("Wrong password!", "error", loginMessage);

            localStorage.setItem("loggedInUser", user);
            showMessage("Login Successful! Redirecting...", "success", loginMessage);
            setTimeout(() => window.location.href = "index.html", 1200);
        });
    }

    // ================= SHOW MESSAGE =================
    function showMessage(msg, type, box) {
        if (!box) return;
        box.style.display = "block";
        box.textContent = msg;
        box.className = "message " + type;
    }
});
