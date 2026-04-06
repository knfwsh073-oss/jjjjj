// ===== Admin Panel JavaScript =====

let allData = {};

document.addEventListener('DOMContentLoaded', async () => {
    const user = getCurrentUser();

    // Check if user is admin
    if (!user || !user.isAdmin) {
        window.location.href = '/';
        return;
    }

    // Load all data
    await loadAllData();
    updateDashboard();
});

// Load all data
async function loadAllData() {
    try {
        const response = await fetch(`${API_URL}/sync`);
        allData = await response.json();
    } catch (error) {
        console.error('Error loading data:', error);
        showNotification('خطأ في تحميل البيانات', 'error');
    }
}

// Show tab
function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active from nav items
    document.querySelectorAll('.admin-nav-item').forEach(item => {
        item.classList.remove('active');
    });

    // Show selected tab
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Mark nav item as active
    event.target.classList.add('active');

    // Load data if needed
    if (tabName === 'products') {
        displayProductsTable();
    } else if (tabName === 'orders') {
        displayOrdersTable();
    } else if (tabName === 'users') {
        displayUsersTable();
    } else if (tabName === 'payments') {
        displayPaymentsTable();
    } else if (tabName === 'coupon') {
        displayCoupons();
    } else if (tabName === 'staff') {
        displayStaffTable();
    }
}

// Update dashboard
function updateDashboard() {
    const productCount = document.getElementById('productCount');
    const userCount = document.getElementById('userCount');
    const orderCount = document.getElementById('orderCount');
    const totalSales = document.getElementById('totalSales');

    if (productCount) productCount.textContent = (allData.products || []).length;
    if (userCount) userCount.textContent = (allData.users || []).length;
    if (orderCount) orderCount.textContent = (allData.orders || []).length;
    
    if (totalSales) {
        const total = (allData.orders || []).reduce((sum, order) => sum + (order.total || 0), 0);
        totalSales.textContent = formatCurrency(total);
    }
}

// ===== Products Management =====

function showAddProductForm() {
    document.getElementById('addProductForm').classList.remove('hidden');
}

function hideAddProductForm() {
    document.getElementById('addProductForm').classList.add('hidden');
}

async function addProduct(event) {
    event.preventDefault();

    const product = {
        name: document.getElementById('newProductName').value,
        description: document.getElementById('newProductDesc').value,
        price: parseFloat(document.getElementById('newProductPrice').value),
        category: document.getElementById('newProductCategory').value,
        image: document.getElementById('newProductImage').value,
        stock: parseInt(document.getElementById('newProductStock').value)
    };

    try {
        const response = await fetch(`${API_URL}/products`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product)
        });

        const result = await response.json();

        if (result.ok) {
            showNotification('تم إضافة المنتج بنجاح');
            hideAddProductForm();
            await loadAllData();
            displayProductsTable();
            event.target.reset();
        }
    } catch (error) {
        console.error('Error adding product:', error);
        showNotification('خطأ في إضافة المنتج', 'error');
    }
}

function displayProductsTable() {
    const tbody = document.getElementById('productsTableBody');
    if (!tbody) return;

    tbody.innerHTML = (allData.products || []).map(product => `
        <tr>
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${formatCurrency(product.price)}</td>
            <td>${product.stock}</td>
            <td>
                <button class="btn btn-secondary" onclick="editProduct(${product.id})">تعديل</button>
                <button class="btn btn-danger" onclick="deleteProduct(${product.id})">حذف</button>
            </td>
        </tr>
    `).join('');
}

async function deleteProduct(productId) {
    if (!confirm('هل تريد حذف هذا المنتج؟')) return;

    try {
        const response = await fetch(`${API_URL}/products/${productId}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.ok) {
            showNotification('تم حذف المنتج');
            await loadAllData();
            displayProductsTable();
        }
    } catch (error) {
        console.error('Error deleting product:', error);
        showNotification('خطأ في حذف المنتج', 'error');
    }
}

// ===== Orders Management =====

function displayOrdersTable() {
    const tbody = document.getElementById('ordersTableBody');
    if (!tbody) return;

    tbody.innerHTML = (allData.orders || []).map(order => `
        <tr>
            <td>${order.id}</td>
            <td>${order.name}</td>
            <td>${formatCurrency(order.total)}</td>
            <td>
                <select onchange="updateOrderStatus('${order.id}', this.value)" class="status-select">
                    <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>قيد الانتظار</option>
                    <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>مكتمل</option>
                    <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>ملغى</option>
                </select>
            </td>
            <td>${formatDate(order.date)}</td>
            <td>
                <button class="btn btn-secondary" onclick="viewOrder('${order.id}')">عرض</button>
            </td>
        </tr>
    `).join('');
}

async function updateOrderStatus(orderId, status) {
    try {
        const response = await fetch(`${API_URL}/orders/${orderId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        });

        const result = await response.json();

        if (result.ok) {
            showNotification('تم تحديث حالة الطلب');
            await loadAllData();
            displayOrdersTable();
        }
    } catch (error) {
        console.error('Error updating order:', error);
        showNotification('خطأ في تحديث الطلب', 'error');
    }
}

// ===== Users Management =====

function displayUsersTable() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;

    tbody.innerHTML = (allData.users || []).map(user => `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${formatDate(user.date)}</td>
        </tr>
    `).join('');
}

// ===== Payments Management =====

function showAddPaymentForm() {
    document.getElementById('addPaymentForm').classList.remove('hidden');
}

function hideAddPaymentForm() {
    document.getElementById('addPaymentForm').classList.add('hidden');
}

async function addPayment(event) {
    event.preventDefault();

    const payment = {
        type: document.getElementById('paymentType').value,
        name: document.getElementById('paymentName').value,
        details: document.getElementById('paymentDetails').value,
        active: true
    };

    try {
        const response = await fetch(`${API_URL}/payments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payment)
        });

        const result = await response.json();

        if (result.ok) {
            showNotification('تم إضافة طريقة الدفع');
            hideAddPaymentForm();
            await loadAllData();
            displayPaymentsTable();
            event.target.reset();
        }
    } catch (error) {
        console.error('Error adding payment:', error);
        showNotification('خطأ في إضافة طريقة الدفع', 'error');
    }
}

function displayPaymentsTable() {
    const tbody = document.getElementById('paymentsTableBody');
    if (!tbody) return;

    tbody.innerHTML = (allData.payments || []).map((payment, index) => `
        <tr>
            <td>${payment.type}</td>
            <td>${payment.name}</td>
            <td>${payment.active ? '✓ نشط' : '✗ معطل'}</td>
            <td>
                <button class="btn btn-danger" onclick="deletePayment(${index})">حذف</button>
            </td>
        </tr>
    `).join('');
}

async function deletePayment(index) {
    if (!confirm('هل تريد حذف هذه الطريقة؟')) return;

    try {
        const response = await fetch(`${API_URL}/payments/${index}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.ok) {
            showNotification('تم حذف طريقة الدفع');
            await loadAllData();
            displayPaymentsTable();
        }
    } catch (error) {
        console.error('Error deleting payment:', error);
        showNotification('خطأ في حذف طريقة الدفع', 'error');
    }
}

// ===== Coupons Management =====

function showAddCouponForm() {
    document.getElementById('addCouponForm').classList.remove('hidden');
}

function hideAddCouponForm() {
    document.getElementById('addCouponForm').classList.add('hidden');
}

async function addCoupon(event) {
    event.preventDefault();

    const coupon = {
        code: document.getElementById('couponCode').value.toUpperCase(),
        value: parseInt(document.getElementById('couponValue').value)
    };

    try {
        const response = await fetch(`${API_URL}/codes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(coupon)
        });

        const result = await response.json();

        if (result.ok) {
            showNotification('تم إضافة كود الخصم');
            hideAddCouponForm();
            await loadAllData();
            displayCoupons();
            event.target.reset();
        }
    } catch (error) {
        console.error('Error adding coupon:', error);
        showNotification('خطأ في إضافة الكود', 'error');
    }
}

function displayCoupons() {
    const container = document.getElementById('couponsContainer');
    if (!container) return;

    const codes = allData.codes || {};
    const couponsHTML = Object.entries(codes).map(([code, value]) => `
        <div class="coupon-card">
            <div class="coupon-code">${code}</div>
            <div class="coupon-value">خصم ${value}%</div>
            <button class="btn btn-danger btn-small" onclick="deleteCoupon('${code}')">حذف</button>
        </div>
    `).join('');

    container.innerHTML = couponsHTML || '<p>لا توجد أكواد خصم</p>';
}

async function deleteCoupon(code) {
    if (!confirm('هل تريد حذف هذا الكود؟')) return;

    try {
        const response = await fetch(`${API_URL}/codes/${code}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.ok) {
            showNotification('تم حذف الكود');
            await loadAllData();
            displayCoupons();
        }
    } catch (error) {
        console.error('Error deleting coupon:', error);
        showNotification('خطأ في حذف الكود', 'error');
    }
}

// ===== Staff Management =====

function showAddStaffForm() {
    document.getElementById('addStaffForm').classList.remove('hidden');
}

function hideAddStaffForm() {
    document.getElementById('addStaffForm').classList.add('hidden');
}

async function addStaff(event) {
    event.preventDefault();

    const perms = Array.from(document.querySelectorAll('input[name="perms"]:checked')).map(cb => cb.value);

    const staff = {
        email: document.getElementById('staffEmail').value,
        password: document.getElementById('staffPassword').value,
        perms
    };

    try {
        const response = await fetch(`${API_URL}/staff`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(staff)
        });

        const result = await response.json();

        if (result.ok) {
            showNotification('تم إضافة الموظف');
            hideAddStaffForm();
            await loadAllData();
            displayStaffTable();
            event.target.reset();
        }
    } catch (error) {
        console.error('Error adding staff:', error);
        showNotification('خطأ في إضافة الموظف', 'error');
    }
}

function displayStaffTable() {
    const tbody = document.getElementById('staffTableBody');
    if (!tbody) return;

    tbody.innerHTML = (allData.staff || []).map((staff, index) => `
        <tr>
            <td>${staff.email}</td>
            <td>${(staff.perms || []).join(', ') || 'لا توجد'}</td>
            <td>
                <button class="btn btn-danger" onclick="deleteStaff(${index})">حذف</button>
            </td>
        </tr>
    `).join('');
}

async function deleteStaff(index) {
    if (!confirm('هل تريد حذف هذا الموظف؟')) return;

    try {
        const response = await fetch(`${API_URL}/staff/${index}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.ok) {
            showNotification('تم حذف الموظف');
            await loadAllData();
            displayStaffTable();
        }
    } catch (error) {
        console.error('Error deleting staff:', error);
        showNotification('خطأ في حذف الموظف', 'error');
    }
}
