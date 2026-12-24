// The only file that reads environment variables. Missing values stop the server at start.
const required = (name, minimum = 1) => {
  const value = process.env[name] ?? '';
  if (value.length < minimum) throw new Error(`${name} is missing or shorter than ${minimum} characters`);
  return value;
};

export const config = {
  port: Number(process.env.PORT || 8080),
  mongoUri: required('MONGODB_URI'),
  adminPassword: required('ADMIN_PASSWORD', 10),
  jwtSecret: required('JWT_SECRET', 32),
  allowedOrigins: (process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean),
};
