import mongoose from 'mongoose';

const questionSnapshotSchema = new mongoose.Schema({
  questionId: { type: mongoose.Schema.Types.ObjectId, required: true },
  text: { type: String, required: true },
  options: { type: [String], required: true },
  correctIndex: { type: Number, required: true, min: 0, max: 3 },
  explanation: { type: String, default: '' }
}, { _id: false });

const testSessionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  questions: { type: [questionSnapshotSchema], required: true },
  answers: { type: [{ type: Number, min: 0, max: 3, default: null }], default: [] },
  startedAt: { type: Date, required: true },
  expiresAt: { type: Date, required: true },
  submittedAt: { type: Date, default: null },
  active: { type: Boolean, default: true }
}, { timestamps: true });

// Enforce one active session per student at the database level.
testSessionSchema.index({ user: 1 }, { unique: true, partialFilterExpression: { active: true } });

export default mongoose.model('TestSession', testSessionSchema);
