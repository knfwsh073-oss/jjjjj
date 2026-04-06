// ===== Cart Page JavaScript =====

let cart = [];
let appliedCoupon = null;
const TAX_RATE = 0.15; // 15% tax

document.addEventListener('DOMContentLoaded', () => {
    cart = getCart();
    displayCart();
});

// Display cart items
function displayCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const itemsCount = document.getElementById('itemsCount');

    if (!cart.length) {
        cartItemsContainer.innerHTML = '';
        emptyCart.classList.remove('hidden');
        updateOrderSummary();
        return;
    }

    emptyCart.classList.add('hidden');
    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image || 'https://via.placeholder.com/100'}" alt="${item.name}" class="item-image">
            <div class="item-details">
                <h3 class="item-name">${item.name}</h3>
                <p class="item-price">${formatCurrency(item.price)}</p>
                <div class="item-controls">
                    <input type="number" min="1" value="${item.quantity || 1}" class="qty-input" onchange="updateQuantity(${index}, this.value)">
                    <span>× = ${formatCurrency((item.quantity || 1) * item.price)}</span>
                    <button class="remove-btn" onclick="removeFromCart(${index})">حذف</button>
                </div>
            </div>
        </div>
    `).join('');

    if (itemsCount) {
        itemsCount.textContent = cart.length;
    }

    updateOrderSummary();
}

// Update quantity
function updateQuantity(index, newQuantity) {
    const qty = parseInt(newQuantity);
    if (qty > 0) {
        cart[index].quantity = qty;
        saveCart(cart);
        displayCart();
    }
}

// Remove from cart
function removeFromCart(index) {
    if (confirm('هل تريد حذف هذا المنتج من السلة؟')) {
        cart.splice(index, 1);
        saveCart(cart);
        displayCart();
        showNotification('تم حذف المنتج من السلة');
    }
}

// Update order summary
function updateOrderSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const discount = appliedCoupon ? subtotal * (appliedCoupon.value / 100) : 0;
    const tax = (subtotal - discount) * TAX_RATE;
    const total = subtotal - discount + tax;

    const subtotalEl = document.getElementById('subtotal');
    const discountEl = document.getElementById('discount');
    const discountSection = document.getElementById('discountSection');
    const totalEl = document.getElementById('total');

    if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
    if (discountEl) {
        discountEl.textContent = `-${formatCurrency(discount)}`;
        if (appliedCoupon) {
            discountSection.style.display = 'flex';
        } else {
            discountSection.style.display = 'none';
        }
    }
    if (totalEl) totalEl.textContent = formatCurrency(total);

    // Store info for checkout
    sessionStorage.setItem('orderSummary', JSON.stringify({
        items: cart,
        subtotal,
        discount,
        tax,
        total,
        coupon: appliedCoupon
    }));
}

// Apply coupon
async function applyCoupon() {
    const couponInput = document.getElementById('couponCode');
    const code = couponInput.value.toUpperCase().trim();

    if (!code) {
        showNotification('أدخل كود الخصم', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/codes`);
        const codes = await response.json();

        if (codes[code]) {
            appliedCoupon = {
                code,
                value: codes[code]
            };
            updateOrderSummary();
            showNotification(`تم تطبيق الكود! خصم ${codes[code]}%`);
            couponInput.value = '';
        } else {
            showNotification('كود الخصم غير صحيح', 'error');
        }
    } catch (error) {
        console.error('Error applying coupon:', error);
        showNotification('خطأ في تطبيق الكود', 'error');
    }
}
