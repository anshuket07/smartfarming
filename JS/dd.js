// Logout handler
document.getElementById("logoutBtn").addEventListener("click", async function (e) {
    e.preventDefault();

    try {
        const response = await fetch('/api/logout', { method: "POST" });

        if (response.ok) {
            window.location.href = "/login";
        }
    } catch (err) {
        console.error("Logout failed:", err);
    }
});

// Try AI Demo Button
function tryDemo() {
    alert("AI Demo feature coming soon!");
}
