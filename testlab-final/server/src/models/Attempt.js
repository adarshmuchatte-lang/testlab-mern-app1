import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema({
  question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question' },
  questionText: { type: String, required: true },
  options: { type: [String], required: true },
  selectedIndex: { type: Number, default: null },
  correctIndex: { type: Number, required: true, min: 0, max: 3 },
  isCorrect: { type: Boolean, required: true },
  explanation: { type: String, default: '' }
}, { _id: false });

const attemptSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  sessionId: { type: mongoose.Schema.Types.ObjectId, ref: 'TestSession', required: true, unique: true, sparse: true },
  answers: [answerSchema],
  score: { type: Number, required: true },
  total: { type: Number, required: true },
  startedAt: { type: Date, required: true },
  submittedAt: { type: Date, required: true },
  durationSeconds: { type: Number, required: true },
  status: { type: String, enum: ['submitted', 'timed_out'], default: 'submitted' }
}, { timestamps: true });

export default mongoose.model('Attempt', attemptSchema);
