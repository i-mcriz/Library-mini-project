// showConnectionStatus.js
// Display Express server and MongoDB Atlas connection status

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

console.log('\n========================================');
console.log('   BOOK INVENTORY BACKEND SERVER');
console.log('========================================\n');

// Load environment variables
require('dotenv').config({ path: path.join(__dirname, '.env') });

console.log('📋 Configuration:');
console.log('   - Port: 5000');
console.log('   - Database: MongoDB Atlas');
console.log('   - Cluster: christosdb.c5kycqi.mongodb.net');
console.log('   - Database Name: book_inventory\n');

console.log('🔌 Connecting to MongoDB Atlas...\n');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ SUCCESS: MongoDB Atlas Connected!');
    console.log('   Status: Connected');
    console.log(`   Database: ${mongoose.connection.db.databaseName}`);
    console.log(`   Host: ${mongoose.connection.host}\n`);

    // Create Express app
    const app = express();
    
    // Start server
    const server = app.listen(5001, () => {
      console.log('🚀 SUCCESS: Express Server Started!');
      console.log('   Server running on: http://localhost:5001');
      console.log('   Status: Active\n');
      
      console.log('========================================');
      console.log('   ✅ ALL SYSTEMS OPERATIONAL');
      console.log('========================================\n');
      
      console.log('Press Ctrl+C to stop...\n');
    });

    // Handle graceful shutdown
    process.on('SIGINT', () => {
      console.log('\n\n🛑 Shutting down gracefully...');
      server.close(() => {
        mongoose.connection.close();
        console.log('✅ Server and database connection closed');
        process.exit(0);
      });
    });
  })
  .catch((error) => {
    console.log('❌ ERROR: Could not connect to MongoDB Atlas');
    console.log('   Error:', error.message);
    process.exit(1);
  });
