// ==========================================
// 1. SECURITY CHECK (The Bouncer)
// ==========================================
const token = localStorage.getItem('auth_token');

// If there is no token in memory, kick them back to login
if (!token) {
    window.location.href = 'login.html';
}

const API_URL = 'http://127.0.0.1:8000/api/inventory';

// ==========================================
// 2. FETCH INVENTORY LOGIC (The GET Request)
// ==========================================
async function loadInventory() {
    const tableBody = document.getElementById('inventory-table-body');

    try {
        const response = await fetch(API_URL, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`, // <--- Sending your VIP Pass
                'Accept': 'application/json'
            }
        });

        const result = await response.json();
        tableBody.innerHTML = ''; // Clear the "Loading..." message

        if (response.ok && result.success && result.data.length > 0) {
            const today = new Date(); // Get current date for expiry math

            result.data.forEach(bag => {
                const expiryDate = new Date(bag.expiry_date);
                const timeDiff = expiryDate.getTime() - today.getTime();
                const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)); // Convert to days

                let rowClass = '';
                let statusBadge = '';

                // Smart Expiry Logic
                if (daysDiff < 0) {
                    rowClass = 'table-danger text-muted'; 
                    statusBadge = `<span class="badge bg-danger">Expired</span>`;
                } else if (daysDiff <= 5) {
                    rowClass = 'table-warning'; 
                    statusBadge = `<span class="badge bg-warning text-dark">Expiring Soon (${daysDiff} days)</span>`;
                } else {
                    statusBadge = `<span class="badge bg-success">${bag.status}</span>`;
                }
                
                const rowHTML = `
                    <tr class="${rowClass}">
                        <td><strong>${bag.blood_group}</strong></td>
                        <td>${bag.volume_ml} ml</td>
                        <td>${bag.donation_date}</td>
                        <td>${bag.expiry_date}</td>
                        <td>${statusBadge}</td>
                    </tr>
                `;
                tableBody.insertAdjacentHTML('beforeend', rowHTML);
            });
        } else {
            tableBody.innerHTML = '<tr><td colspan="5" class="text-center">No blood bags in inventory.</td></tr>';
        }

    } catch (error) {
        console.error("Error fetching data:", error);
        tableBody.innerHTML = '<tr><td colspan="5" class="text-center text-danger">Failed to connect to the server. Is Laravel running?</td></tr>';
    }
}

// ==========================================
// 3. ADD DONATION LOGIC (The POST Request)
// ==========================================
async function submitDonation() {
    const bloodGroup = prompt("Enter Blood Group (e.g., A+, O-, AB+):");
    const volume = prompt("Enter Volume in ml (e.g., 450):");

    if (bloodGroup && volume) {
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`, // <--- Sending your VIP Pass again
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    blood_group: bloodGroup.toUpperCase(),
                    volume_ml: parseInt(volume)
                })
            });

            const result = await response.json();
            
            if (response.ok && result.success) {
                alert("Donation logged successfully!");
                loadInventory(); // Instantly refresh the table!
            } else {
                alert("Error saving data. Check your inputs.");
            }
        } catch (error) {
            console.error("Error saving donation:", error);
            alert("Failed to connect to the server.");
        }
    }
}

// ==========================================
// 4. IGNITION 
// Trigger the fetch function the moment the page loads
// ==========================================
window.onload = loadInventory;

function logout() {
    localStorage.clear();
    window.location.href = 'login.html';
}