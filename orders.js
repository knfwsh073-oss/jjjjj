// ===== Orders Page JavaScript =====

document.addEventListener('DOMContentLoaded', async () => {
    const user = getCurrentUser();

    // Redirect if not logged in
    if (!user) {
        window.location.href = '/login.html';
        return;
    }

    // Load user orders
    await loadUserOrders(user.email);
});

// Load user orders
async function loadUserOrders(userEmail) {
    try {
        const response = await fetch(`${API_URL}/orders`);
        const orders = await response.json();

        // Filter user's orders
        const userOrders = orders.filter(order => order.email === userEmail);

        const container = document.getElementById('userOrders');
        const noOrders = document.getElementById('noOrders');

        if (!userOrders.length) {
            if (container) container.innerHTML = '';
            if (noOrders) noOrders.classList.remove('hidden');
            return;
        }

        if (noOrders) noOrders.classList.add('hidden');

        // Sort by date (newest first)
        userOrders.sort((a, b) => new Date(b.date) - new Date(a.date));

        if (container) {
            container.innerHTML = userOrders.map(order => createOrderCard(order)).join('');
        }
    } catch (error) {
        console.error('Error loading orders:', error);
        showNotification('خطأ في تحميل الطلبات', 'error');
    }
}

// Create order card HTML
function createOrderCard(order) {
    const statusLabel = getStatusLabel(order.status);
    const statusClass = `status-${order.status}`;

    return `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <span class="order-id">رقم الطلب: ${order.id}</span><br>
                    <span class="order-date">${formatDate(order.date)}</span>
                </div>
                <span class="order-status ${statusClass}">${statusLabel}</span>
            </div>
            
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <span>${item.name} × ${item.quantity}</span>
                        <span>${formatCurrency(item.price * item.quantity)}</span>
                    </div>
                `).join('')}
            </div>

            <div class="order-footer">
                <div>
                    <strong>주소:</strong> ${order.address}<br>
                    <strong>الهاتف:</strong> ${order.phone}<br>
                    <strong>طريقة الدفع:</strong> ${getPaymentMethodLabel(order.paymentMethod)}
                </div>
                <div class="order-total">${formatCurrency(order.total)}</div>
            </div>
        </div>
    `;
}

// Get status label
function getStatusLabel(status) {
    const labels = {
        'pending': '⏳ قيد الانتظار',
        'completed': '✓ مكتمل',
        'cancelled': '✗ ملغى'
    };
    return labels[status] || status;
}

// Get payment method label
function getPaymentMethodLabel(method) {
    const labels = {
        'bank_transfer': 'تحويل بنكي',
        'cash': 'دفع عند الاستلام',
        'paypal': 'PayPal'
    };
    return labels[method] || method;
}
