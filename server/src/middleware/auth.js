import { createHash, timingSafeEqual } from 'node:crypto';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { HttpError } from './errors.js';

const digest = (value) => createHash('sha256').update(value).digest();

export function login(password) {
  // Same-length hashes compared in constant time, so timing gives nothing away.
  if (!timingSafeEqual(digest(String(password ?? '')), digest(config.adminPassword))) {
    throw new HttpError(401, 'Wrong password');
  }
  return jwt.sign({ role: 'admin' }, config.jwtSecret, { expiresIn: '8h', algorithm: 'HS256' });
}

export function requireAdmin(req, res, next) {
  const token = (req.get('authorization') ?? '').replace(/^Bearer /, '');
  try {
    jwt.verify(token, config.jwtSecret, { algorithms: ['HS256'] });
  } catch {
    throw new HttpError(401, 'Please log in again');
  }
  next();
}
