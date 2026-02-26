import mongoose from 'mongoose';

const CertificateSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  learningPath: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LearningPath',
    required: true
  },
  issueDate: {
    type: Date,
    default: Date.now
  },
  certificateCode: {
    type: String,
    required: true,
    unique: true
  }
}, {
  timestamps: true
});

// Compound index to ensure one certificate per user per path
CertificateSchema.index({ user: 1, learningPath: 1 }, { unique: true });

export default mongoose.model('Certificate', CertificateSchema);