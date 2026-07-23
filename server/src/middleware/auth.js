import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
export default (req, res, next) => { const header = req.headers.authorization; if (!header?.startsWith('Bearer ')) return res.status(401).json({ message: 'Authentication required' }); try { req.admin = jwt.verify(header.slice(7), env.jwtSecret); return next(); } catch { return res.status(401).json({ message: 'Invalid or expired session' }); } };

export const optionalAuth = (req, res, next) => { const header = req.headers.authorization; if (header?.startsWith('Bearer ')) { try { req.admin = jwt.verify(header.slice(7), env.jwtSecret); } catch { /* Public requests remain public. */ } } next(); };
