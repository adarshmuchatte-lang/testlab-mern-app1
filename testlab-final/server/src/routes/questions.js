import { Router } from 'express';
import Question from '../models/Question.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
const router = Router();
const clean = body => ({ text: String(body.text || '').trim(), options: Array.isArray(body.options) ? body.options.map(x => String(x).trim()) : [], correctIndex: Number(body.correctIndex), explanation: String(body.explanation || '').trim(), active: body.active !== false });
function valid(q) { return q.text.length >= 5 && q.options.length === 4 && q.options.every(x => x.length) && Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex <= 3; }
router.get('/admin', requireAuth, requireAdmin, async (_req, res) => res.json({ questions: await Question.find().sort({ createdAt: -1 }) }));
router.post('/', requireAuth, requireAdmin, async (req, res) => { const q = clean(req.body); if (!valid(q)) return res.status(400).json({ message: 'Provide a question, exactly four options, and a valid correct answer.' }); res.status(201).json({ question: await Question.create(q) }); });
router.put('/:id', requireAuth, requireAdmin, async (req, res) => { const q = clean(req.body); if (!valid(q)) return res.status(400).json({ message: 'Provide a question, exactly four options, and a valid correct answer.' }); const question = await Question.findByIdAndUpdate(req.params.id, q, { new: true, runValidators: true }); if (!question) return res.status(404).json({ message: 'Question not found.' }); res.json({ question }); });
router.delete('/:id', requireAuth, requireAdmin, async (req, res) => { const q = await Question.findByIdAndDelete(req.params.id); if (!q) return res.status(404).json({ message: 'Question not found.' }); res.json({ message: 'Question deleted.' }); });
export default router;
