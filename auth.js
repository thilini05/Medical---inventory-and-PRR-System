import express from 'express';
import { store } from '../data/store.js';

const router = express.Router();

// User Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const users = store.get('users');
  const user = users.find(
    u => u.email.toLowerCase() === email.toLowerCase().trim() && u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials. Please verify your email and password.' });
  }

  const { password: _, ...safeUser } = user;
  store.addAuditLog(safeUser.name, 'USER_LOGIN', `Logged in with role: ${safeUser.role}`);
  res.json({ message: 'Login successful', user: safeUser });
});

// User Registration
router.post('/register', (req, res) => {
  const { name, email, password, role, department, phone } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  const users = store.get('users');
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase().trim())) {
    return res.status(400).json({ error: 'An account with this email address already exists.' });
  }

  const newUser = {
    id: `USR-${String(users.length + 1).padStart(3, '0')}`,
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password,
    role: role || 'medical_staff',
    department: department || 'General Medicine',
    phone: phone || '+91 90000 00000'
  };

  users.push(newUser);
  store.set('users', users);
  store.addAuditLog(newUser.name, 'USER_REGISTERED', `Created account with role: ${newUser.role}`);

  const { password: _, ...safeUser } = newUser;
  res.status(201).json({ message: 'User registered successfully', user: safeUser });
});

// List users (safe)
router.get('/users', (req, res) => {
  const users = store.get('users').map(({ password, ...u }) => u);
  res.json(users);
});

export default router;
