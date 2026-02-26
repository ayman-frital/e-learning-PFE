import mongoose from 'mongoose';
import { softDeletePlugin } from '../../../core/database/softDeletePlugin.js';

const SubcategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    default: ''
  },
  members: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  totalMessages: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

SubcategorySchema.index({ name: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } });
SubcategorySchema.index({ slug: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } });

SubcategorySchema.plugin(softDeletePlugin);

const Subcategory = mongoose.model('Community', SubcategorySchema);
export default Subcategory;