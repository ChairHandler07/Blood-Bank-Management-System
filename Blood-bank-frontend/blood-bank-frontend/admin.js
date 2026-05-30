// 1. ADMIN SECURITY CHECK
const token = localStorage.getItem('auth_token');
const role = localStorage.getItem('user_role');

if (!token || role != 1) { // 1 = Admin Role
    alert("Access Denied: Admins Only");
    window.location.href = 'login.html';
}

document.getElementById('admin-name').innerText = "Welcome, " + localStorage.getItem('user_name');

// 2. LOGOUT LOGIC
document.getElementById('logoutBtn').addEventListener('click', function() {
    localStorage.clear(); // Destroy the VIP pass
    window.location.href = 'login.html'; // Kick them back to login
});

// 3. FETCH AND CALCULATE MASTER DATA
async function loadAdminData() {
    const tableBody = document.getElementById('admin-table-body');
    
    try {
        const response = await fetch('http://127.0.0.1:8000/api/inventory', {
            headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
        });
        const result = await response.json();
        
        if (response.ok && result.success) {
            tableBody.innerHTML = '';
            let total = 0, expiring = 0, expired = 0;
            const today = new Date();

            result.data.forEach(bag => {
                total++; // Count total bags
                
                const expDate = new Date(bag.expiry_date);
                const daysDiff = Math.ceil((expDate - today) / (1000 * 3600 * 24));

                let statusBadge = `<span class="badge bg-success">Safe</span>`;
                if (daysDiff < 0) {
                    expired++;
                    statusBadge = `<span class="badge bg-danger">Expired</span>`;
                } else if (daysDiff <= 5) {
                    expiring++;
                    statusBadge = `<span class="badge bg-warning text-dark">Expiring (${daysDiff}d)</span>`;
                }

                tableBody.insertAdjacentHTML('beforeend', `
                    <tr>
                        <td><strong>${bag.blood_group}</strong></td>
                        <td>${bag.volume_ml} ml</td>
                        <td>${bag.donation_date}</td>
                        <td>${bag.expiry_date}</td>
                        <td>${statusBadge}</td>
                    </tr>
                `);
            });

            // Update the UI Metric Cards
            document.getElementById('total-bags').innerText = total;
            document.getElementById('expiring-bags').innerText = expiring;
            document.getElementById('expired-bags').innerText = expired;
        }
    } catch (error) {
        tableBody.innerHTML = '<tr><td colspan="5" class="text-danger">Failed to load data.</td></tr>';
    }
}

window.onload = loadAdminData;