// ===== Products Page JavaScript =====

let allProducts = [];
let filteredProducts = [];

document.addEventListener('DOMContentLoaded', async () => {
    await loadProducts();
    displayProducts(allProducts);
});

// Load products from API
async function loadProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);
        allProducts = await response.json();
        filteredProducts = [...allProducts];
    } catch (error) {
        console.error('Error loading products:', error);
        showNotification('خطأ في تحميل المنتجات', 'error');
    }
}

// Display products
function displayProducts(products) {
    const container = document.getElementById('productsList');
    const noProducts = document.getElementById('noProducts');

    if (!products.length) {
        container.innerHTML = '';
        noProducts.classList.remove('hidden');
        return;
    }

    noProducts.classList.add('hidden');
    container.innerHTML = products.map(product => createProductCard(product)).join('');

    // Add event listeners
    products.forEach(product => {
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
                <p class="product-desc">${product.description || ''}</p>
                <div class="product-footer">
                    <span class="product-price">${formatCurrency(product.price)}</span>
                    <button class="product-btn" data-product-id="${product.id}">أضف للسلة</button>
                </div>
            </div>
        </div>
    `;
}

// Filter products
function filterProducts() {
    const searchInput = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const priceRange = parseInt(document.getElementById('priceRange')?.value || 500);
    const categoryCheckboxes = Array.from(document.querySelectorAll('.filter-group input[type="checkbox"]:checked')).map(cb => cb.value);

    filteredProducts = allProducts.filter(product => {
        const matchesSearch = !searchInput || product.name.toLowerCase().includes(searchInput) || product.description.toLowerCase().includes(searchInput);
        const matchesPrice = product.price <= priceRange;
        const matchesCategory = categoryCheckboxes.length === 0 || categoryCheckboxes.includes(product.category);

        return matchesSearch && matchesPrice && matchesCategory;
    });

    // Update price display
    const priceDisplay = document.getElementById('priceDisplay');
    if (priceDisplay) {
        priceDisplay.textContent = formatCurrency(priceRange);
    }

    // Sort if needed
    const sortBy = document.getElementById('sortBy')?.value;
    if (sortBy) {
        sortFilteredProducts(sortBy);
    }

    displayProducts(filteredProducts);
}

// Sort products
function sortProducts() {
    const sortBy = document.getElementById('sortBy')?.value;
    if (sortBy) {
        sortFilteredProducts(sortBy);
        displayProducts(filteredProducts);
    }
}

// Apply sorting
function sortFilteredProducts(sortBy) {
    switch (sortBy) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
            break;
        case 'newest':
        default:
            filteredProducts.sort((a, b) => b.id - a.id);
    }
}

// Reset filters
function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('priceRange').value = '500';
    document.querySelectorAll('.filter-group input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.getElementById('sortBy').value = 'newest';
    
    filterProducts();
}

// Add to cart
function addToCart(product) {
    let cart = getCart();
    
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
