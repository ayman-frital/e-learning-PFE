import mongoose from 'mongoose';

const RefreshTokenSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  tokenHash: {
    type: String,
    required: true,
    unique: true
  },
  // Token Family for Rotation (Detect Reuse)
  family: {
    type: String,
    required: true,
    index: true
  },
  isRevoked: {
    type: Boolean,
    default: false
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expires: 0 } // Auto-delete from Mongo when expired
  },
  createdByIp: String,
  userAgent: String
}, { timestamps: true });

RefreshTokenSchema.statics.verifyExpiration = (token) => {
  return token.expiresAt.getTime() < new Date().getTime();
};

const RefreshToken = mongoose.model('RefreshToken', RefreshTokenSchema);
export default RefreshToken;