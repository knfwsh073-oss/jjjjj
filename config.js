// ===== Configuration =====
const API_URL = 'http://localhost:3000/api';

// ===== Utility Functions =====

// Get current user from localStorage
function getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
}

// Set current user
function setCurrentUser(user) {
    if (user) {
        localStorage.setItem('user', JSON.stringify(user));
    } else {
        localStorage.removeItem('user');
    }
}

// Get cart from localStorage
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Update cart count in header
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const cart = getCart();
        cartCount.textContent = cart.length;
    }
}

// Toggle user menu
function toggleUserMenu() {
    const userMenu = document.getElementById('userMenu');
    if (userMenu) {
        userMenu.classList.toggle('hidden');
    }
}

// Update header based on user status
function updateHeaderUI() {
    const user = getCurrentUser();
    const loginLinks = document.getElementById('loginLinks');
    const userLinks = document.getElementById('userLinks');
    const userName = document.getElementById('userName');
    const adminLink = document.getElementById('adminLink');

    if (user) {
        if (loginLinks) loginLinks.classList.add('hidden');
        if (userLinks) userLinks.classList.remove('hidden');
        if (userName) userName.textContent = user.name;
        if (adminLink && user.isAdmin) {
            adminLink.classList.remove('hidden');
        }
    } else {
        if (loginLinks) loginLinks.classList.remove('hidden');
        if (userLinks) userLinks.classList.add('hidden');
    }
}

// Logout
function logout() {
    setCurrentUser(null);
    window.location.href = '/';
}

// Navigate to cart
function goToCart() {
    window.location.href = '/cart.html';
}

// Show notification
function showNotification(message, type = 'success') {
    const notif = document.createElement('div');
    notif.className = `notification notification-${type}`;
    notif.textContent = message;
    notif.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'success' ? '#00aa00' : '#aa0000'};
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 1000;
        max-width: 400px;
    `;
    document.body.appendChild(notif);
    
    // Remove after 3 seconds
    setTimeout(() => notif.remove(), 3000);
}

// Format currency
function formatCurrency(amount) {
    return '$' + parseFloat(amount).toFixed(2);
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    updateHeaderUI();

    // Add click outside handler for user menu
    document.addEventListener('click', (e) => {
        const userBtn = document.getElementById('userBtn');
        const userMenu = document.getElementById('userMenu');
        
        if (userMenu && userBtn && !userBtn.contains(e.target) && !userMenu.contains(e.target)) {
            userMenu.classList.add('hidden');
        }
    });
});
