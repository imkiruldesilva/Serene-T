import bcrypt from 'bcryptjs';
import { db } from '../db/database.js';
import { clearAuthCookie, setAuthCookie, signAdminToken } from '../middleware/auth.js';

export async function login(req, res) {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const admin = db
    .prepare('SELECT id, username, password_hash FROM admins WHERE username = ?')
    .get(String(username).trim());

  if (!admin) {
    return res.status(401).json({ error: 'Invalid administrator credentials.' });
  }

  const valid = await bcrypt.compare(String(password), admin.password_hash);
  if (!valid) {
    return res.status(401).json({ error: 'Invalid administrator credentials.' });
  }

  const token = signAdminToken({ id: admin.id, username: admin.username, role: 'admin' });
  setAuthCookie(res, token);
  res.json({
    authenticated: true,
    admin: { id: admin.id, username: admin.username },
  });
}

export function logout(req, res) {
  clearAuthCookie(res);
  res.json({ authenticated: false, message: 'Logged out successfully.' });
}

export function me(req, res) {
  res.json({
    authenticated: true,
    admin: { id: req.admin.id, username: req.admin.username },
  });
}

export async function changePassword(req, res) {
  const { currentPassword, newPassword, confirmPassword } = req.body || {};
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: 'Current and new password are required.' });
  }
  if (String(newPassword).length < 8) {
    return res.status(400).json({ error: 'New password must be at least 8 characters long.' });
  }
  if (confirmPassword !== undefined && newPassword !== confirmPassword) {
    return res.status(400).json({ error: 'New passwords do not match.' });
  }

  const admin = db.prepare('SELECT id, password_hash FROM admins WHERE id = ?').get(req.admin.id);
  if (!admin) {
    return res.status(404).json({ error: 'Administrator account not found.' });
  }

  const valid = await bcrypt.compare(String(currentPassword), admin.password_hash);
  if (!valid) {
    return res.status(401).json({ error: 'Current password is incorrect.' });
  }

  const nextHash = await bcrypt.hash(String(newPassword), 12);
  db.prepare("UPDATE admins SET password_hash = ?, updated_at = datetime('now') WHERE id = ?").run(
    nextHash,
    admin.id
  );

  res.json({ message: 'Password updated successfully.' });
}
