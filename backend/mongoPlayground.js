// mongoPlayground.js
// Simple script to test MongoDB connection for this project.

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/book_inventory';

(async () => {
  try {
    console.log('Attempting to connect to MongoDB URI:', uri);

    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ MongoDB connected successfully');

    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Collections found:', collections.map(c => c.name));

    // Show count for `books` collection if present
    const hasBooks = collections.some(c => c.name === 'books');
    if (hasBooks) {
      const count = await mongoose.connection.db.collection('books').countDocuments();
      console.log(`books collection count: ${count}`);
    } else {
      console.log('No `books` collection found yet.');
    }

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  } catch (err) {
    console.error('❌ MongoDB connection error:');
    console.error(err);
    // Helpful troubleshooting hints
    console.error('\nHints:');
    console.error('- If you use a local MongoDB, ensure the service is running (e.g., mongod).');
    console.error('- If you use MongoDB Atlas, check the connection string, database user, password, and IP whitelist.');
    console.error('- Put your connection string in a `.env` file as MONGODB_URI or update the .env.example.');
    process.exit(1);
  }
})();