// ===== Checkout JavaScript =====

let orderSummary = null;
let paymentMethods = [];

document.addEventListener('DOMContentLoaded', async () => {
    const user = getCurrentUser();

    // Redirect to login if not logged in
    if (!user) {
        window.location.href = '/login.html';
        return;
    }

    // Load order summary from cart
    orderSummary = JSON.parse(sessionStorage.getItem('orderSummary'));
    if (!orderSummary || !orderSummary.items.length) {
        window.location.href = '/products.html';
        return;
    }

    // Fill customer info
    document.getElementById('fullName').value = user.name || '';
    document.getElementById('email').value = user.email || '';

    // Load payment methods
    await loadPaymentMethods();

    // Display order items
    displayOrderItems();
});

// Load payment methods from API
async function loadPaymentMethods() {
    try {
        const response = await fetch(`${API_URL}/payments`);
        paymentMethods = await response.json();
        displayPaymentMethods();
    } catch (error) {
        console.error('Error loading payment methods:', error);
        showNotification('خطأ في تحميل طرق الدفع', 'error');
    }
}

// Display payment methods
function displayPaymentMethods() {
    const container = document.getElementById('paymentMethods');
    if (!container) return;

    container.innerHTML = paymentMethods.map((method, index) => `
        <label class="payment-option">
            <input type="radio" name="paymentMethod" value="${method.type}" ${index === 0 ? 'checked' : ''} onchange="selectPayment(this)">
            <span>
                <strong>${method.name}</strong><br>
                <small>${method.details || ''}</small>
            </span>
        </label>
    `).join('');

    // Select first one by default
    if (paymentMethods.length > 0) {
        selectPayment(container.querySelector('input'));
    }
}

// Display order items
function displayOrderItems() {
    const container = document.getElementById('orderItems');
    if (!container || !orderSummary) return;

    container.innerHTML = orderSummary.items.map(item => `
        <div class="order-item">
            <span>${item.name} × ${item.quantity}</span>
            <span>${formatCurrency(item.price * item.quantity)}</span>
        </div>
    `).join('');

    // Display total
    const totalEl = document.getElementById('orderTotal');
    if (totalEl) {
        totalEl.textContent = formatCurrency(orderSummary.total);
    }
}

// Select payment method
function selectPayment(element) {
    document.querySelectorAll('.payment-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    element.parentElement.classList.add('selected');
}

// Complete order
async function completeOrder(event) {
    event.preventDefault();

    const user = getCurrentUser();
    const formData = new FormData(event.target);
    const paymentMethod = formData.get('paymentMethod');
    const errorEl = document.getElementById('checkoutError');

    if (!orderSummary || !orderSummary.items.length) {
        showError(errorEl, 'السلة فارغة');
        return;
    }

    if (!paymentMethod) {
        showError(errorEl, 'اختر طريقة دفع');
        return;
    }

    try {
        const orderData = {
            email: user.email,
            name: formData.get('fullName'),
            phone: formData.get('phone'),
            address: formData.get('address'),
            items: orderSummary.items,
            total: orderSummary.total,
            paymentMethod,
            coupon: orderSummary.coupon
        };

        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });

        const result = await response.json();

        if (result.ok) {
            // Clear cart
            saveCart([]);

            // Show success modal
            const modal = document.getElementById('successModal');
            const orderIdEl = document.getElementById('orderId');
            
            if (modal && orderIdEl) {
                orderIdEl.textContent = result.order.id;
                modal.classList.remove('hidden');
            }

            // Redirect after 3 seconds
            setTimeout(() => {
                window.location.href = '/my-orders.html';
            }, 3000);
        } else {
            showError(errorEl, result.msg || 'حدث خطأ في إنشاء الطلب');
        }
    } catch (error) {
        console.error('Order error:', error);
        showError(errorEl, 'حدث خطأ في الاتصال');
    }
}

// Show error
function showError(element, message) {
    if (element) {
        element.textContent = message;
        element.classList.remove('hidden');
    }
}
