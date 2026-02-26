import mongoose from "mongoose";

const userSchema = mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Role',
            required: true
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

const User = mongoose.model('User', userSchema);
export default User;