// dbConnection.js
// MongoDB Atlas Database Connection Script

const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

console.log('\n================================================');
console.log('     MONGODB ATLAS CONNECTION TEST');
console.log('================================================\n');

console.log('Configuration:');
console.log('  Database Type: MongoDB Atlas (Cloud)');
console.log('  Cluster: christosdb.c5kycqi.mongodb.net');
console.log('  Database Name: book_inventory');
console.log('  Driver: Mongoose ODM\n');

console.log('Attempting to connect to MongoDB Atlas...\n');

// MongoDB Connection
const connectDB = async () => {
  try {
    // Connect to MongoDB Atlas
    await mongoose.connect(process.env.MONGODB_URI);
    
    console.log('================================================');
    console.log('  ✅ DATABASE CONNECTION SUCCESSFUL! ✅');
    console.log('================================================\n');
    
    // Display connection details
    console.log('Connection Details:');
    console.log(`  Status: Connected`);
    console.log(`  Database: ${mongoose.connection.db.databaseName}`);
    console.log(`  Host: ${mongoose.connection.host}`);
    console.log(`  Port: ${mongoose.connection.port || 27017}`);
    console.log(`  Connection State: ${mongoose.connection.readyState === 1 ? 'Connected' : 'Not Connected'}\n`);
    
    // Check collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('Collections in Database:');
    if (collections.length > 0) {
      collections.forEach((col, index) => {
        console.log(`  ${index + 1}. ${col.name}`);
      });
      
      // Count books if collection exists
      if (collections.some(c => c.name === 'books')) {
        const bookCount = await mongoose.connection.db.collection('books').countDocuments();
        console.log(`\n  Total Books in Database: ${bookCount}`);
      }
    } else {
      console.log('  (No collections yet - database is empty)');
    }
    
    console.log('\n================================================');
    console.log('  MongoDB Atlas is ready for operations!');
    console.log('================================================\n');
    
    // Close connection
    await mongoose.connection.close();
    console.log('Connection closed.\n');
    process.exit(0);
    
  } catch (error) {
    console.log('================================================');
    console.log('  ❌ DATABASE CONNECTION FAILED! ❌');
    console.log('================================================\n');
    console.log('Error Details:');
    console.log(`  Type: ${error.name}`);
    console.log(`  Message: ${error.message}\n`);
    process.exit(1);
  }
};

// Run the connection
connectDB();
