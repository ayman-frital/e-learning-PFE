/**
 * Mongoose plugin to enable Soft Delete functionality.
 * Adds deletedAt field and helper methods.
 */
export const softDeletePlugin = (schema) => {
  schema.add({
    deletedAt: {
      type: Date,
      default: null,
      index: true
    }
  });

  schema.pre(/^find/, function(next) {
    if (this.getQuery().includeDeleted) {
      delete this.getQuery().includeDeleted;
    } else {
      this.where({ deletedAt: null });
    }
    next();
  });

  // Helper to find only active (non-deleted) documents
  schema.statics.findActive = function(filter = {}) {
    return this.find({ ...filter, deletedAt: null });
  };

  schema.statics.findOneActive = function(filter = {}) {
    return this.findOne({ ...filter, deletedAt: null });
  };

  schema.statics.restore = function(id) {
    return this.findOneAndUpdate({ _id: id, includeDeleted: true }, { deletedAt: null }, { new: true });
  };
};