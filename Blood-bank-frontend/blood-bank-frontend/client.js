// 1. CLIENT SECURITY CHECK
const token = localStorage.getItem('auth_token');
const role = localStorage.getItem('user_role');

if (!token || role != 3) { // 3 = Client Role
    alert("Access Denied: Please log in as a Client.");
    window.location.href = 'login.html';
}

document.getElementById('client-name').innerText = "Welcome, " + localStorage.getItem('user_name');

// 2. LOGOUT LOGIC
document.getElementById('logoutBtn').addEventListener('click', function() {
    localStorage.clear(); 
    window.location.href = 'login.html'; 
});

// 3. BUTTON LOGIC (Simulated for Frontend)
// NOTE: To make these fully work later, we will need to create a `pledges` and `requests` table in Laravel!
document.getElementById('btn-donate').addEventListener('click', function() {
    const bloodType = prompt("Thank you for pledging! What is your blood type? (e.g., A+, O-)");
    if (bloodType) {
        alert(`Your pledge to donate ${bloodType.toUpperCase()} blood has been sent to the hospital staff. We will contact you soon!`);
    }
});

document.getElementById('btn-request').addEventListener('click', function() {
    const requestType = prompt("What blood type do you urgently need?");
    const units = prompt("How many units (bags) do you need?");
    if (requestType && units) {
        alert(`URGENT: Request for ${units} unit(s) of ${requestType.toUpperCase()} has been submitted. The staff will review this immediately.`);
    }
});