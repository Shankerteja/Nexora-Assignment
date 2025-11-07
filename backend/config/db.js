import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    let mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecommerce';
    
    // Ensure database name is included in Atlas connection strings
    if (mongoURI.includes('mongodb+srv://') && !mongoURI.match(/\/[^/?]+(\?|$)/)) {
      // If no database name specified, add /ecommerce before query params
      mongoURI = mongoURI.replace('?', '/ecommerce?');
      if (!mongoURI.includes('?')) {
        mongoURI += '/ecommerce';
      }
    }
    
    console.log('Attempting to connect to MongoDB...');
    console.log(`URI: ${mongoURI.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@')}`); // Hide credentials if present
    
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 10000, // Timeout after 10s
      dbName: 'ecommerce', // Explicitly set database name
    });
    
    console.log('✅ MongoDB Connected Successfully');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    
    if (error.message.includes('ECONNREFUSED')) {
      console.error('\n⚠️  MongoDB is not running or not accessible.');
      console.error('\n📝 Solutions:');
      console.error('   1. Start MongoDB locally:');
      console.error('      - Windows: net start MongoDB (or start MongoDB service)');
      console.error('      - Mac/Linux: mongod (or brew services start mongodb-community)');
      console.error('   2. Use MongoDB Atlas (cloud):');
      console.error('      - Get connection string from https://www.mongodb.com/cloud/atlas');
      console.error('      - Update MONGODB_URI in .env file');
      console.error('\n💡 The server will exit. Please fix the connection and restart.\n');
    }
    
    process.exit(1);
  }
};

export default connectDB;

