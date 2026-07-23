import { validateEnvironment, env } from './config/env.js';
import { connectDb, disconnectDb } from './config/db.js';
import app from './app.js';

validateEnvironment();
await connectDb();
const server = app.listen(env.port, () => console.log(`API listening on port ${env.port}`));

async function shutdown(signal) {
  console.log(`${signal} received, closing server…`);
  server.close(async () => { await disconnectDb(); process.exit(0); });
}
process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));
