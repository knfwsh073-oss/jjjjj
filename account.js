// ===== Account Page JavaScript =====

document.addEventListener('DOMContentLoaded', async () => {
    const user = getCurrentUser();

    // Redirect if not logged in
    if (!user) {
        window.location.href = '/login.html';
        return;
    }

    // Display user info
    displayUserInfo(user);

    // Load user stats
    await loadUserStats(user.email);
});

// Display user information
function displayUserInfo(user) {
    const nameEl = document.getElementById('accountName');
    const emailEl = document.getElementById('accountEmail');
    const dateEl = document.getElementById('accountDate');

    if (nameEl) nameEl.textContent = user.name || '-';
    if (emailEl) emailEl.textContent = user.email || '-';
    if (dateEl) dateEl.textContent = 'عضو نشط';
}

// Load user statistics
async function loadUserStats(userEmail) {
    try {
        const response = await fetch(`${API_URL}/orders`);
        const orders = await response.json();

        // Filter user's orders
        const userOrders = orders.filter(order => order.email === userEmail);

        const totalOrdersEl = document.getElementById('totalOrders');
        const totalSpentEl = document.getElementById('totalSpent');

        if (totalOrdersEl) {
            totalOrdersEl.textContent = userOrders.length;
        }

        if (totalSpentEl) {
            const spent = userOrders.reduce((sum, order) => sum + (order.total || 0), 0);
            totalSpentEl.textContent = formatCurrency(spent);
        }
    } catch (error) {
        console.error('Error loading user stats:', error);
    }
}
