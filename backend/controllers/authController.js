import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import { execute, queryOne } from '../database/database.js';

export function loginAdmin(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  const admin = queryOne('SELECT * FROM Admin WHERE email = ?', [email.trim().toLowerCase()]);
  if (!admin) {
    return res.status(401).json({ success: false, message: 'Invalid email or password.' });
  }

  const isMatch = bcrypt.compareSync(password, admin.password_hash);
  if (!isMatch) {
    return res.status(401).json({ success: false, message: 'Invalid email or password.' });
  }

  const token = jwt.sign(
    { id: admin.id, email: admin.email, name: admin.name, role: admin.role },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );

  return res.json({
    success: true,
    token,
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  });
}

export function getAdminProfile(req, res) {
  const admin = queryOne('SELECT id, name, email, role, created_at FROM Admin WHERE id = ?', [
    req.admin.id,
  ]);
  if (!admin) {
    return res.status(404).json({ success: false, message: 'Admin not found.' });
  }
  return res.json({ success: true, admin });
}

export function registerAdmin(req, res) {
  const { name, email, password, role = 'admin' } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
  }
  const normalizedEmail = email.trim().toLowerCase();
  const existing = queryOne('SELECT id FROM Admin WHERE email = ?', [normalizedEmail]);
  if (existing) {
    return res.status(409).json({ success: false, message: 'An admin with this email already exists.' });
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  const result = execute(
    'INSERT INTO Admin (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
    [name.trim(), normalizedEmail, passwordHash, role]
  );

  return res.status(201).json({
    success: true,
    message: 'Admin created successfully.',
    admin: { id: result.lastInsertRowid, name: name.trim(), email: normalizedEmail, role },
  });
}
