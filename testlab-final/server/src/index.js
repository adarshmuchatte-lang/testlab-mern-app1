import 'dotenv/config';
import express from 'express'; import cors from 'cors'; import helmet from 'helmet'; import rateLimit from 'express-rate-limit'; import mongoose from 'mongoose';
import authRoutes from './routes/auth.js'; import questionRoutes from './routes/questions.js'; import testRoutes from './routes/tests.js';
import TestSession from './models/TestSession.js'; import Attempt from './models/Attempt.js';
const app = express();
app.use(helmet()); app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || 'http://localhost:5173' })); app.use(express.json({ limit: '100kb' }));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: 'draft-7', legacyHeaders: false }));
app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'mini-online-test-api' }));
app.use('/api/auth', authRoutes); app.use('/api/questions', questionRoutes); app.use('/api/tests', testRoutes);
app.use('/api', (_req, res) => res.status(404).json({ message: 'API endpoint not found.' }));
app.use((err, _req, res, _next) => {
  if (process.env.NODE_ENV !== 'production') console.error(err);
  const status = Number.isInteger(err.status) && err.status >= 400 && err.status < 600
    ? err.status
    : ['ValidationError', 'CastError'].includes(err.name) ? 400 : 500;
  const message = status < 500 ? err.message : 'Unexpected server error.';
  res.status(status).json({ message });
});
const port = process.env.PORT || 5000;
if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI must be set in server/.env.');
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new Error('JWT_SECRET must be set to a random string of at least 32 characters.');
await mongoose.connect(process.env.MONGODB_URI);
// Ensure the single-active-test and idempotent-result indexes exist before serving requests.
await TestSession.init();
await Attempt.init();
app.listen(port, () => console.log(`API listening on port ${port}`));
