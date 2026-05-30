document.getElementById('loginBtn').addEventListener('click', async function() {
    
    // 1. Grab the typed text
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorBox = document.getElementById('error-message');
    
    // Hide any old errors when you click the button again
    errorBox.classList.add('d-none'); 

    // 2. Stop if the boxes are empty
    if (!email || !password) {
        errorBox.textContent = "Please enter both email and password.";
        errorBox.classList.remove('d-none');
        return;
    }

    try {
        // 3. Talk to Laravel
        const response = await fetch('http://127.0.0.1:8000/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ email: email, password: password })
        });

        const result = await response.json();

        // 4. Check the answer
        if (response.ok && result.success) {
            // SUCCESS! Save the VIP token and Role to memory
            localStorage.setItem('auth_token', result.token);
            localStorage.setItem('user_name', result.user.name);
            localStorage.setItem('user_role', result.user.role); // Save the role!
            
            // THE TRAFFIC COP LOGIC
            if (result.user.role === 1) {
                window.location.href = 'admin-dashboard.html';
            } else if (result.user.role === 2) {
                window.location.href = 'staff-dashboard.html';
            } else {
                window.location.href = 'client-dashboard.html';
            }
            
        } else {
            errorBox.textContent = "Incorrect email or password. Please try again.";
            errorBox.classList.remove('d-none');
        }
    } catch (error) {
        // CATASTROPHE! The server is turned off.
        errorBox.textContent = "Cannot connect to the server";
        errorBox.classList.remove('d-none');
    }
});