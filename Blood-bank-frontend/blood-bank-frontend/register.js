document.addEventListener("DOMContentLoaded", function() {
    
    const registerBtn = document.getElementById('registerBtn');

    if (!registerBtn) return; // Failsafe if HTML is missing the button

    registerBtn.addEventListener('click', async function() {
        
        // 1. Capture Inputs
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const password_confirmation = document.getElementById('password_confirmation').value;
        const errorBox = document.getElementById('error-message');

        // Reset error box
        errorBox.classList.add('d-none');

        // 2. Frontend Validation
        if (!name || !email || !password || !password_confirmation) {
            errorBox.textContent = "Please fill in all fields.";
            errorBox.classList.remove('d-none');
            return;
        }

        if (password !== password_confirmation) {
            errorBox.textContent = "Passwords do not match.";
            errorBox.classList.remove('d-none');
            return;
        }

        // 3. Send to Laravel API
        try {
            const response = await fetch('http://127.0.0.1:8000/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ 
                    name: name, 
                    email: email, 
                    password: password,
                    password_confirmation: password_confirmation
                })
            });

            const result = await response.json();

            // 4. Handle Response
            if (response.ok && result.success) {
                // Save tokens and route to Client Dashboard
                localStorage.setItem('auth_token', result.token);
                localStorage.setItem('user_name', result.user.name);
                localStorage.setItem('user_role', result.user.role);
                window.location.href = 'client-dashboard.html'; 
            } else {
                // Display Laravel's specific validation error
                errorBox.textContent = result.message || "Registration failed. Email might be in use.";
                errorBox.classList.remove('d-none');
            }
        } catch (error) {
            errorBox.textContent = "Cannot connect to server. Please try again later.";
            errorBox.classList.remove('d-none');
        }
    });
});