import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Configure environment
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Adjust path to .env file (assuming it's in the backend root)
dotenv.config({ path: path.join(__dirname, '../.env') });

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/elearning-db';

const migrateLessons = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI);
    console.log('Connected successfully.');

    const lessonsCollection = mongoose.connection.collection('lessons');

    console.log('Starting migration of lessons to new video structure...');

    // Update using aggregation pipeline to reference existing fields safely
    const result = await lessonsCollection.updateMany(
      {
        // Criteria: videoUrl exists/not empty AND (video field missing OR video.url missing)
        videoUrl: { $exists: true, $ne: null, $ne: "" },
        $or: [
          { video: { $exists: false } },
          { "video.url": { $exists: false } },
          { "video.url": null },
          { "video.url": "" }
        ]
      },
      [
        {
          $set: {
            video: {
              $mergeObjects: [
                // 1. Default values
                { provider: 'youtube', isPreview: false },
                // 2. Existing video object (if any, to preserve other flags)
                { $ifNull: ["$video", {}] },
                // 3. Overrides: Set url from the legacy videoUrl field
                { url: "$videoUrl" }
              ]
            }
          }
        }
      ]
    );

    console.log(`Migration complete. Matched and updated ${result.modifiedCount} lessons.`);

  } catch (error) {
    console.error('Migration Error:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
    process.exit(0);
  }
};

migrateLessons();