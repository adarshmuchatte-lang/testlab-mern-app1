import mongoose from 'mongoose';
const questionSchema = new mongoose.Schema({
  text: { type: String, required: true, trim: true, maxlength: 1000 },
  options: { type: [String], required: true, validate: v => v.length === 4 && v.every(x => x.trim()) },
  correctIndex: { type: Number, required: true, min: 0, max: 3 },
  explanation: { type: String, default: '', maxlength: 1000 },
  active: { type: Boolean, default: true }
}, { timestamps: true });
export default mongoose.model('Question', questionSchema);
