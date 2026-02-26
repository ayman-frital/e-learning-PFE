import mongoose from 'mongoose';

const AuditLogSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  organizationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    index: true
  },
  action: {
    type: String,
    required: true,
    index: true // e.g., 'USER_LOGIN', 'COURSE_DELETE'
  },
  resource: {
    type: String, // e.g., 'Course', 'User'
    required: true
  },
  resourceId: {
    type: String, // ID of the affected resource
    index: true
  },
  details: {
    type: mongoose.Schema.Types.Mixed, // Previous values, new values, diffs
  },
  ipAddress: String,
  userAgent: String,
  status: {
    type: String,
    enum: ['SUCCESS', 'FAILURE'],
    default: 'SUCCESS'
  }
}, { 
  timestamps: { createdAt: true, updatedAt: false } // Immutable logs
});

// TTL Index: Auto-delete logs after 1 year (Compliance)
AuditLogSchema.index({ createdAt: 1 }, { expireAfterSeconds: 31536000 });

export default mongoose.model('AuditLog', AuditLogSchema);