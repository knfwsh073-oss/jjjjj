// ===== Home Page JavaScript =====

let allProducts = [];

// Load products on page load
document.addEventListener('DOMContentLoaded', async () => {
    await loadProducts();
    displayFeaturedProducts();
});

// Load products from API
async function loadProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);
        allProducts = await response.json();
    } catch (error) {
        console.error('Error loading products:', error);
        showNotification('خطأ في تحميل المنتجات', 'error');
    }
}

// Display featured products (first 6)
function displayFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;

    const featured = allProducts.slice(0, 6);
    container.innerHTML = featured.map(product => createProductCard(product)).join('');

    // Add event listeners
    featured.forEach(product => {
        const btn = document.querySelector(`[data-product-id="${product.id}"]`);
        if (btn) {
            btn.addEventListener('click', () => addToCart(product));
        }
    });
}

// Create product card HTML
function createProductCard(product) {
    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image || 'https://via.placeholder.com/300x300?text=Product'}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-desc">${product.description || 'منتج مميز'}</p>
                <div class="product-footer">
                    <span class="product-price">${formatCurrency(product.price)}</span>
                    <button class="product-btn" data-product-id="${product.id}">أضف للسلة</button>
                </div>
            </div>
        </div>
    `;
}

// Add product to cart
function addToCart(product) {
    let cart = getCart();
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart(cart);
    showNotification(`تم إضافة "${product.name}" للسلة ✓`);
}

// Search products
function searchProducts() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    const query = searchInput.value.toLowerCase();
    const filtered = allProducts.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
    );

    const container = document.getElementById('featuredProducts');
    if (container) {
        container.innerHTML = filtered.length > 0 
            ? filtered.slice(0, 6).map(p => createProductCard(p)).join('')
            : '<p style="grid-column: 1/-1; text-align: center; color: #aaa;">لم يتم العثور على منتجات</p>';

        // Re-attach event listeners
        filtered.forEach(product => {
            const btn = document.querySelector(`[data-product-id="${product.id}"]`);
            if (btn) {
                btn.addEventListener('click', () => addToCart(product));
            }
        });
    }
}
