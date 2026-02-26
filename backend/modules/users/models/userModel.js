import mongoose from "mongoose";
import { softDeletePlugin } from '../../../core/database/softDeletePlugin.js';

const userSchema = mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            lowercase: true
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ['admin', 'instructor', 'student'],
            default: 'student',
            index: true
        },
        organizationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Organization',
            index: true,
            default: null // Null for Super Admins or platform owners
        },
        tokenVersion: {
            type: Number,
            default: 0,
            description: "Increment this to invalidate all existing tokens for this user"
        },
        permissionsVersion: {
            type: Number,
            default: 0,
            description: "Increment this to force permission refresh from DB"
        },
        isBlocked: {
            type: Boolean,
            default: false
        },
        resetPasswordToken : String,
        resetPasswordExpiresAt : Date,
    },
    { 
        timestamps: true 
    }
);

userSchema.index({ email: 1 }, { unique: true, partialFilterExpression: { deletedAt: null } });

userSchema.plugin(softDeletePlugin);

const User = mongoose.model('User', userSchema);
export default User;