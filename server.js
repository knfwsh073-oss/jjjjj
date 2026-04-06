const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'db.json');

// تشفير AES-256
const ENC_KEY = Buffer.from('TSSTORE2025SECUREKEY!!', 'utf8');
const ENC_IV = Buffer.from('TSSTORE25SECINIT!!', 'utf8');

function encrypt(text) {
    const cipher = crypto.createCipheriv('aes-256-cbc', ENC_KEY, ENC_IV);
    return cipher.update(text, 'utf8', 'hex') + cipher.final('hex');
}

function verifyAdmin(password) {
    return encrypt(password) === encrypt('wade3');
}

function readDB() {
    try {
        return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    } catch (e) {
        return { products: [], orders: [], users: [], staff: [], codes: {}, payments: [], reviews: [] };
    }
}

function writeDB(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
}

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// تسجيل دخول
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.json({ ok: false, msg: 'يرجى ملء جميع الحقول' });
    const db = readDB();
    if (email === 'ts@gmail.com' && verifyAdmin(password)) {
        return res.json({ ok: true, user: { name: 'إدارة TS Store', email: 'ts@gmail.com', isAdmin: true } });
    }
    const staff = db.staff.find(s => s.email === email && s.password === password);
    if (staff) {
        return res.json({ ok: true, user: { name: staff.email, email: staff.email, isStaff: true, perms: staff.perms || [] } });
    }
    const user = db.users.find(u => u.email === email && u.password === password);
    if (user) {
        return res.json({ ok: true, user: { name: user.name, email: user.email } });
    }
    res.json({ ok: false, msg: 'البريد أو كلمة المرور غير صحيحة' });
});

// تسجيل
app.post('/api/register', (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.json({ ok: false, msg: 'يرجى ملء جميع الحقول' });
    const db = readDB();
    if (db.users.find(u => u.email === email)) return res.json({ ok: false, msg: 'هذا البريد مسجل مسبقاً' });
    if (password.length < 4) return res.json({ ok: false, msg: 'كلمة المرور قصيرة' });
    db.users.push({ name, email, password, date: new Date().toISOString() });
    writeDB(db);
    res.json({ ok: true, msg: 'تم إنشاء الحساب!' });
});

// المنتجات
app.get('/api/products', (req, res) => { res.json(readDB().products); });
app.post('/api/products', (req, res) => { const db = readDB(); const p = { id: Date.now(), ...req.body }; db.products.push(p); writeDB(db); res.json({ ok: true, product: p }); });
app.put('/api/products/:id', (req, res) => { const db = readDB(); const i = db.products.findIndex(p => p.id === parseInt(req.params.id)); if (i === -1) return res.json({ ok: false }); db.products[i] = { ...db.products[i], ...req.body }; writeDB(db); res.json({ ok: true }); });
app.delete('/api/products/:id', (req, res) => { const db = readDB(); db.products = db.products.filter(p => p.id !== parseInt(req.params.id)); writeDB(db); res.json({ ok: true }); });

// الطلبات
app.get('/api/orders', (req, res) => { res.json(readDB().orders); });
app.post('/api/orders', (req, res) => { const db = readDB(); const o = { id: 'TS-' + Date.now().toString(36).toUpperCase(), ...req.body, status: 'pending', date: new Date().toISOString() }; db.orders.push(o); writeDB(db); res.json({ ok: true, order: o }); });
app.put('/api/orders/:id', (req, res) => { const db = readDB(); const i = db.orders.findIndex(o => o.id === req.params.id); if (i === -1) return res.json({ ok: false }); db.orders[i] = { ...db.orders[i], ...req.body }; writeDB(db); res.json({ ok: true }); });
app.delete('/api/orders/:id', (req, res) => { const db = readDB(); db.orders = db.orders.filter(o => o.id !== req.params.id); writeDB(db); res.json({ ok: true }); });

// الأعضاء
app.get('/api/users', (req, res) => { res.json(readDB().users); });

// الموظفين
app.get('/api/staff', (req, res) => { res.json(readDB().staff); });
app.post('/api/staff', (req, res) => { const db = readDB(); db.staff.push(req.body); writeDB(db); res.json({ ok: true }); });
app.put('/api/staff/:index', (req, res) => { const db = readDB(); const i = parseInt(req.params.index); if (i < 0 || i >= db.staff.length) return res.json({ ok: false }); db.staff[i] = req.body; writeDB(db); res.json({ ok: true }); });
app.delete('/api/staff/:index', (req, res) => { const db = readDB(); const i = parseInt(req.params.index); if (i >= 0 && i < db.staff.length) db.staff.splice(i, 1); writeDB(db); res.json({ ok: true }); });

// أكواد الخصم
app.get('/api/codes', (req, res) => { res.json(readDB().codes); });
app.post('/api/codes', (req, res) => { const db = readDB(); db.codes[req.body.code.toUpperCase()] = req.body.value; writeDB(db); res.json({ ok: true }); });
app.delete('/api/codes/:code', (req, res) => { const db = readDB(); delete db.codes[req.params.code]; writeDB(db); res.json({ ok: true }); });

// طرق الدفع
app.get('/api/payments', (req, res) => { res.json(readDB().payments); });
app.post('/api/payments', (req, res) => { const db = readDB(); db.payments.push({ id: Date.now(), ...req.body }); writeDB(db); res.json({ ok: true }); });
app.put('/api/payments/:index', (req, res) => { const db = readDB(); const i = parseInt(req.params.index); if (i < 0 || i >= db.payments.length) return res.json({ ok: false }); db.payments[i] = { ...db.payments[i], ...req.body }; writeDB(db); res.json({ ok: true }); });
app.delete('/api/payments/:index', (req, res) => { const db = readDB(); const i = parseInt(req.params.index); if (i >= 0 && i < db.payments.length) db.payments.splice(i, 1); writeDB(db); res.json({ ok: true }); });

// التقييمات + sync
app.get('/api/reviews', (req, res) => { res.json(readDB().reviews); });
app.get('/api/sync', (req, res) => { res.json(readDB()); });

// أي مسار آخر = index.html
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log('TS Store running on port ' + PORT);
});