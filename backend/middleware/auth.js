import crypto from 'crypto';
import jwt from 'jsonwebtoken';

export const JWT_SECRET =
  process.env.JWT_SECRET || crypto.randomBytes(48).toString('hex');

export function authenticateOptional(req, _res, next) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7);
    try {
      req.user = jwt.verify(token, JWT_SECRET);
    } catch {
      req.user = null;
    }
  } else {
    req.user = null;
  }
  next();
}

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  const token = authHeader.slice(7);
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

export function requireStaff(req, res, next) {
  requireAuth(req, res, () => {
    if (req.user?.role !== 'staff') {
      return res.status(403).json({ error: 'Staff access required' });
    }
    next();
  });
}
