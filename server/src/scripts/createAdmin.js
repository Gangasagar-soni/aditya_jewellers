import bcrypt from 'bcrypt';
import { validateEnvironment } from '../config/env.js';
import { connectDb } from '../config/db.js';
import Admin from '../models/Admin.js';

const [email, password] = process.argv.slice(2);
if (!email || !password || password.length < 12) {
  console.error('Usage: npm run seed:admin -- admin@example.com a-strong-password (12+ characters)');
  process.exit(1);
}

validateEnvironment();
await connectDb();
if (await Admin.exists({ email: email.toLowerCase() })) {
  console.error('An administrator with this email already exists.');
  process.exit(1);
}
await Admin.create({ email, password: await bcrypt.hash(password, 12) });
console.log('Administrator created successfully.');
process.exit(0);
