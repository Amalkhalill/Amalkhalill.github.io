import { ZodError } from 'zod';

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export const notFound = (req, res) => res.status(404).json({ error: 'Not found' });

// eslint-disable-next-line no-unused-vars
export function errorHandler(error, req, res, next) {
  if (error instanceof ZodError) {
    const fields = Object.fromEntries(error.issues.map((issue) => [issue.path[0] ?? 'form', issue.message]));
    return res.status(400).json({ error: 'Please check the form', fields });
  }
  if (error.code === 11000) return res.status(409).json({ error: 'This one already exists' });
  const status = error.status ?? 500;
  if (status >= 500) console.error(error);
  return res.status(status).json({ error: status >= 500 ? 'Something went wrong on the server' : error.message });
}
