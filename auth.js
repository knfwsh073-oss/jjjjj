// ===== Authentication JavaScript =====

// Handle Login
async function handleLogin(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorEl = document.getElementById('loginError');

    if (!email || !password) {
        showError(errorEl, 'يرجى ملء جميع الحقول');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const result = await response.json();

        if (result.ok) {
            setCurrentUser(result.user);
            showNotification('تم تسجيل الدخول بنجاح ✓');
            
            // Redirect based on user type
            setTimeout(() => {
                if (result.user.isAdmin) {
                    window.location.href = '/admin.html';
                } else {
                    window.location.href = '/';
                }
            }, 1000);
        } else {
            showError(errorEl, result.msg);
        }
    } catch (error) {
        console.error('Login error:', error);
        showError(errorEl, 'حدث خطأ في الاتصال');
    }
}

// Handle Register
async function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const password2 = document.getElementById('password2').value;
    const errorEl = document.getElementById('registerError');

    if (!name || !email || !password || !password2) {
        showError(errorEl, 'يرجى ملء جميع الحقول');
        return;
    }

    if (password !== password2) {
        showError(errorEl, 'كلمات المرور غير متطابقة');
        return;
    }

    if (password.length < 4) {
        showError(errorEl, 'كلمة المرور قصيرة جداً');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        const result = await response.json();

        if (result.ok) {
            showNotification(result.msg);
            setTimeout(() => {
                window.location.href = '/login.html';
            }, 1500);
        } else {
            showError(errorEl, result.msg);
        }
    } catch (error) {
        console.error('Register error:', error);
        showError(errorEl, 'حدث خطأ في الاتصال');
    }
}

// Show error in form
function showError(element, message) {
    if (element) {
        element.textContent = message;
        element.classList.remove('hidden');
    }
}

// Admin login handler (special password verification)
async function adminLogout() {
    setCurrentUser(null);
    window.location.href = '/login.html';
}

document.addEventListener('DOMContentLoaded', () => {
    // Check if user is already logged in
    const user = getCurrentUser();
    if (user && window.location.pathname.includes('login') || window.location.pathname.includes('register')) {
        window.location.href = '/';
    }
});
