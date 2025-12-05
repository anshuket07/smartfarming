document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.getElementById('loginBtn');
    const learnMoreBtn = document.getElementById('learnMoreBtn');

    if (loginBtn) {
        // Corrected the event listener to be consistent with HTML structure (no <span> inside button)
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Assuming '/login' is the path to the login page
            window.location.href = "login.html"; 
        });
    }

    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // Standard action for Learn More based on your original code
            alert('Learn More coming soon!'); 
        });
    }
});