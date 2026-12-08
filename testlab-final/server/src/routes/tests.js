import { Router } from 'express';
import Question from '../models/Question.js';
import Attempt from '../models/Attempt.js';
import TestSession from '../models/TestSession.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();
const DURATION_SECONDS = 600;
const QUESTION_COUNT = 10;
router.use(requireAuth);

function attemptPayload(attempt) {
  return {
    attempt: {
      id: String(attempt._id),
      score: attempt.score,
      total: attempt.total,
      startedAt: attempt.startedAt,
      submittedAt: attempt.submittedAt,
      durationSeconds: attempt.durationSeconds,
      status: attempt.status
    },
    details: attempt.answers.map((row) => ({
      questionId: String(row.question || ''),
      text: row.questionText,
      options: row.options,
      selectedIndex: row.selectedIndex,
      correctIndex: row.correctIndex,
      isCorrect: row.isCorrect,
      explanation: row.explanation || ''
    }))
  };
}

function publicSession(session) {
  return {
    sessionId: String(session._id),
    startedAt: session.startedAt.toISOString(),
    expiresAt: session.expiresAt.toISOString(),
    durationSeconds: DURATION_SECONDS,
    remainingSeconds: Math.max(0, Math.ceil((session.expiresAt.getTime() - Date.now()) / 1000)),
    answers: session.questions.map((_, i) => session.answers?.[i] ?? null),
    // The answer key is deliberately omitted from all live-test responses.
    questions: session.questions.map((q) => ({ id: String(q.questionId), text: q.text, options: q.options }))
  };
}

async function finishSession(session, requestTimedOut = false) {
  const now = new Date();
  const expired = now.getTime() >= session.expiresAt.getTime();
  const timedOut = requestTimedOut || expired;
  const submittedAt = timedOut
    ? new Date(Math.min(now.getTime(), session.expiresAt.getTime()))
    : now;
  const durationSeconds = Math.max(0, Math.min(DURATION_SECONDS, Math.floor((submittedAt.getTime() - session.startedAt.getTime()) / 1000)));
  const rows = session.questions.map((q, i) => {
    const selectedIndex = session.answers?.[i] ?? null;
    return {
      question: q.questionId,
      questionText: q.text,
      options: q.options,
      selectedIndex,
      correctIndex: q.correctIndex,
      isCorrect: selectedIndex === q.correctIndex,
      explanation: q.explanation || ''
    };
  });
  const score = rows.filter((row) => row.isCorrect).length;

  // Only one request can claim an active session and create its result.
  const claimed = await TestSession.findOneAndUpdate(
    { _id: session._id, user: session.user, active: true },
    { $set: { active: false, submittedAt } },
    { new: true }
  );
  if (!claimed) {
    const existing = await Attempt.findOne({ sessionId: session._id, user: session.user });
    return existing ? attemptPayload(existing) : null;
  }

  try {
    const attempt = await Attempt.create({
      user: session.user,
      sessionId: session._id,
      answers: rows,
      score,
      total: QUESTION_COUNT,
      startedAt: session.startedAt,
      submittedAt,
      durationSeconds,
      status: timedOut ? 'timed_out' : 'submitted'
    });
    return attemptPayload(attempt);
  } catch (error) {
    if (error?.code === 11000) {
      const existing = await Attempt.findOne({ sessionId: session._id, user: session.user });
      if (existing) return attemptPayload(existing);
    }
    throw error;
  }
}

async function startOrResume(userId) {
  let session = await TestSession.findOne({ user: userId, active: true });
  if (session) {
    if (session.expiresAt.getTime() <= Date.now()) {
      const completedResult = await finishSession(session, true);
      return { completedResult };
    }
    return publicSession(session);
  }

  const sourceQuestions = await Question.aggregate([
    { $match: { active: true } },
    { $sample: { size: QUESTION_COUNT } }
  ]);
  if (sourceQuestions.length < QUESTION_COUNT) {
    const error = new Error(`The test needs at least ${QUESTION_COUNT} active questions. Please contact the administrator.`);
    error.status = 400;
    throw error;
  }

  const startedAt = new Date();
  const questions = sourceQuestions.map((q) => ({
    questionId: q._id,
    text: q.text,
    options: q.options,
    correctIndex: q.correctIndex,
    explanation: q.explanation || ''
  }));
  try {
    session = await TestSession.create({
      user: userId,
      questions,
      answers: Array(QUESTION_COUNT).fill(null),
      startedAt,
      expiresAt: new Date(startedAt.getTime() + DURATION_SECONDS * 1000),
      active: true
    });
  } catch (error) {
    // A parallel tab may have created the one permitted active test.
    if (error?.code !== 11000) throw error;
    session = await TestSession.findOne({ user: userId, active: true });
    if (!session) throw error;
  }
  return publicSession(session);
}

router.post('/start', async (req, res, next) => {
  try { res.json(await startOrResume(req.user._id)); }
  catch (error) { next(error); }
});

router.put('/:sessionId/answer', async (req, res, next) => {
  try {
    const index = Number(req.body?.index);
    const choice = Number(req.body?.choice);
    if (!Number.isInteger(index) || index < 0 || index >= QUESTION_COUNT || !Number.isInteger(choice) || choice < 0 || choice > 3) {
      return res.status(400).json({ message: 'Choose a valid option for the selected question.' });
    }
    const session = await TestSession.findOne({ _id: req.params.sessionId, user: req.user._id, active: true });
    if (!session) return res.status(409).json({ message: 'This assessment is already closed.' });
    if (session.expiresAt.getTime() <= Date.now()) {
      await finishSession(session, true);
      return res.status(410).json({ message: 'The ten-minute time limit has ended.' });
    }
    const result = await TestSession.updateOne(
      { _id: session._id, user: req.user._id, active: true, expiresAt: { $gt: new Date() } },
      { $set: { [`answers.${index}`]: choice } }
    );
    if (!result.matchedCount) return res.status(409).json({ message: 'This assessment is already closed.' });
    res.json({ ok: true });
  } catch (error) { next(error); }
});

router.post('/submit', async (req, res, next) => {
  try {
    const sessionId = String(req.body?.sessionId || '');
    if (!sessionId) return res.status(400).json({ message: 'Missing test session. Please start a new assessment.' });
    let session = await TestSession.findOne({ _id: sessionId, user: req.user._id });
    if (!session) return res.status(404).json({ message: 'Assessment session not found.' });

    if (!session.active) {
      const existing = await Attempt.findOne({ sessionId: session._id, user: req.user._id });
      return existing ? res.json(attemptPayload(existing)) : res.status(409).json({ message: 'This assessment has already been submitted.' });
    }

    // Accept only the user's selected options, never a score or answer key.
    // Do not accept any new answer payload once the server-side deadline has passed.
    const expiredBeforeReconcile = session.expiresAt.getTime() <= Date.now();
    if (!expiredBeforeReconcile && Array.isArray(req.body?.answers)) {
      const submitted = req.body.answers;
      if (submitted.length !== QUESTION_COUNT || submitted.some((row, i) => {
        const expected = String(session.questions[i]?.questionId || '');
        const choice = row?.selectedIndex;
        const validChoice = choice === null || choice === undefined || (Number.isInteger(choice) && choice >= 0 && choice <= 3);
        return String(row?.questionId || '') !== expected || !validChoice;
      })) return res.status(400).json({ message: 'Answers do not match this assessment session.' });

      session.answers = submitted.map((row) => row.selectedIndex ?? null);
      await session.save();
      session = await TestSession.findById(session._id);
    }

    const expired = session.expiresAt.getTime() <= Date.now();
    const result = await finishSession(session, Boolean(req.body?.timedOut) || expired);
    if (!result) return res.status(409).json({ message: 'This assessment could not be submitted. Please reload and check your history.' });
    res.status(201).json(result);
  } catch (error) { next(error); }
});

router.get('/history', async (req, res, next) => {
  try {
    const attempts = await Attempt.find({ user: req.user._id }).sort({ submittedAt: -1 }).select('score total startedAt submittedAt durationSeconds status');
    res.json({ attempts });
  } catch (error) { next(error); }
});

router.get('/history/:id', async (req, res, next) => {
  try {
    const attempt = await Attempt.findOne({ _id: req.params.id, user: req.user._id });
    if (!attempt) return res.status(404).json({ message: 'Attempt not found.' });
    res.json(attemptPayload(attempt));
  } catch (error) { next(error); }
});

export default router;
