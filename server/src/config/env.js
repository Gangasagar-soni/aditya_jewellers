import 'dotenv/config';

const required = ['MONGODB_URI', 'JWT_SECRET'];

export function validateEnvironment() {
  const missing = required.filter((key) => !process.env[key]);
  if (missing.length) throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  if (process.env.JWT_SECRET.length < 32) throw new Error('JWT_SECRET must be at least 32 characters long');
  let mongoUrl;
  try { mongoUrl = new URL(process.env.MONGODB_URI); } catch { throw new Error('MONGODB_URI must be a valid MongoDB connection URL'); }
  if (!['mongodb:', 'mongodb+srv:'].includes(mongoUrl.protocol)) throw new Error('MONGODB_URI must use mongodb:// or mongodb+srv://');
  if (!mongoUrl.username || !mongoUrl.password) throw new Error('MONGODB_URI must include a MongoDB database username and password');
  if (mongoUrl.pathname === '/' || !mongoUrl.pathname) throw new Error('MONGODB_URI must include a database name, for example /aditya_jewellers');
}

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 5000),
  mongoUri: process.env.MONGODB_URI,
  clientUrls: (process.env.CLIENT_URL || 'http://localhost:5173')
    .split(',')
    .map((url) => url.trim().replace(/\/+$/, ''))
    .filter(Boolean),
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '8h',
};
