import mongoose from 'mongoose';
import User from '../models/userModel.js';
import LearningPath from '../models/learningPathModel.js';
import Lesson from '../models/LessonModel.js';
import UserProgress from '../models/UserProgress.js';

// Database connection URI (replace with your actual URI)
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/elearning-db';

async function migrateProgress() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    const users = await User.find({});
    const learningPaths = await LearningPath.find({});

    for (const user of users) {
      for (const path of learningPaths) {
        // Fetch all lessons for the current learning path
        const lessons = await Lesson.find({ learningPath: path._id });

        for (const lesson of lessons) {
          // Check if progress record already exists
          const existingProgress = await UserProgress.findOne({
            user: user._id,
            lesson: lesson._id,
          });

          if (!existingProgress) {
            // Create a new progress record
            const newProgress = new UserProgress({
              user: user._id,
              lesson: lesson._id,
              module: lesson.module, // Assuming lesson has a module field
              learningPath: path._id,
            });

            await newProgress.save();
            console.log(`Initialized progress for user ${user.username}, lesson ${lesson.title}`);
          } else {
            console.log(`Progress already exists for user ${user.username}, lesson ${lesson.title}`);
          }
        }
      }
    }

    console.log('Progress migration completed');
  } catch (error) {
    console.error('Error during migration:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

// Execute the migration
migrateProgress();


// to run this script
// 1. add "type": "module", to backend/package.json
// 2. navigate to backend directory in the terminal
// 3. execute command: node scripts/migrateProgress.js

// You may need to install the dependencies if you haven't already:  npm install mongoose dotenv