import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/userModel.js';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

const seedUsers = async () => {
    try {
        // 1. Safety Check: Prevent running in production
        if (process.env.NODE_ENV === 'production') {
            console.error('❌ DANGER: This script is not allowed in production environment!');
            process.exit(1);
        }

        if (!process.env.MONGO_URI) {
            console.error('❌ Error: MONGO_URI is not defined in .env file');
            process.exit(1);
        }

        // 2. Connect to Database
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB');

        // 3. Define Test Users
        const users = [
            {
                username: 'Test Admin',
                email: 'admin@example.com',
                password: 'TestAdmin123!',
                isAdmin: true,
                isBlocked: false
            },
            {
                username: 'Test User 1',
                email: 'user1@example.com',
                password: 'TestUser123!',
                isAdmin: false,
                isBlocked: false
            },
            {
                username: 'Test User 2',
                email: 'user2@example.com',
                password: 'TestUser123!',
                isAdmin: false,
                isBlocked: false
            }
        ];

        // 4. Clean up old test data (Idempotency)
        // We only delete users with these specific emails to avoid wiping other dev data
        await User.deleteMany({ email: { $in: users.map(u => u.email) } });
        console.log('🗑️  Cleaned up old test accounts');

        // 5. Hash passwords and insert
        const salt = await bcrypt.genSalt(10);
        
        const hashedUsers = await Promise.all(users.map(async (user) => {
            const hashedPassword = await bcrypt.hash(user.password, salt);
            return { ...user, password: hashedPassword };
        }));

        await User.insertMany(hashedUsers);
        console.log('✅ Test users created successfully');

        process.exit();
    } catch (error) {
        console.error(`❌ Error: ${error.message}`);
        process.exit(1);
    }
};

seedUsers();