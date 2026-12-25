import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import Staff from '../models/Staff.js';
import { JWT_SECRET, requireAuth } from '../middleware/auth.js';

const router = express.Router();

function sanitizeUser(user) {
  const plain = typeof user.toObject === 'function' ? user.toObject() : { ...user };
  const { _id, passwordHash, ...safe } = plain;
  return safe;
}

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name, role: user.role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, phone, password } = req.body || {};

    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const [existingUser, existingStaff] = await Promise.all([
      User.findOne({ email: normalizedEmail }).lean(),
      Staff.findOne({ email: normalizedEmail }).lean(),
    ]);

    if (existingUser || existingStaff) {
      return res.status(409).json({ error: 'An account with this email already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      phone: (phone || '').trim(),
      passwordHash,
      role: 'user',
      createdAt: new Date().toISOString(),
    });

    const token = signToken(newUser);
    res.status(201).json({ token, user: sanitizeUser(newUser) });
  } catch (err) {
    next(err);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};

    if (!email?.trim() || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    let account = await Staff.findOne({ email: normalizedEmail }).lean();
    if (!account) {
      account = await User.findOne({ email: normalizedEmail }).lean();
    }

    if (!account) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const matches = await bcrypt.compare(password, account.passwordHash);
    if (!matches) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = signToken(account);
    res.json({ token, user: sanitizeUser(account) });
  } catch (err) {
    next(err);
  }
});

router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const account =
      req.user.role === 'staff'
        ? await Staff.findOne({ id: req.user.id }).lean()
        : await User.findOne({ id: req.user.id }).lean();

    if (!account) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user: sanitizeUser(account) });
  } catch (err) {
    next(err);
  }
});

export default router;
