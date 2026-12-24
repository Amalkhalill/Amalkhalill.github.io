import { rateLimit } from 'express-rate-limit';

const limiter = (minutes, limit, message) =>
  rateLimit({ windowMs: minutes * 60_000, limit, standardHeaders: 'draft-8', legacyHeaders: false, message: { error: message } });

export const messageLimit = () => limiter(60, 5, 'Too many messages. Please try again in an hour.');
export const loginLimit = () => limiter(15, 8, 'Too many attempts. Please wait 15 minutes.');
