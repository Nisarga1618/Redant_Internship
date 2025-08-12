import { connectDB } from '../config/db';

(async () => {
  try {
    await connectDB();
    console.log('MongoDB connection test passed');
  } catch (error) {
    console.error('MongoDB connection test failed:', error);
  } finally {
    process.exit();
  }
})();