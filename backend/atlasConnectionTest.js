// atlasConnectionTest.js
// Advanced MongoDB Atlas connection test with detailed diagnostics

const mongoose = require('mongoose');
const dns = require('dns').promises;

// Color output for terminal
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m'
};

async function testAtlasConnection() {
  console.log('\n=== MongoDB Atlas Connection Test ===\n');

  // Test 1: Check if .env file exists
  require('dotenv').config({ path: require('path').join(__dirname, '.env') });
  
  const uri = process.env.MONGODB_URI;
  
  if (!uri) {
    console.log(`${colors.red}❌ MONGODB_URI not found in .env file${colors.reset}`);
    console.log('Please ensure .env file exists in backend folder with MONGODB_URI set.');
    process.exit(1);
  }

  console.log(`${colors.blue}📝 Connection URI found${colors.reset}`);
  
  // Mask password for display
  const maskedUri = uri.replace(/(:\/\/[^:]+:)([^@]+)(@)/, '$1****$3');
  console.log(`   ${maskedUri}\n`);

  // Test 2: DNS Resolution
  console.log(`${colors.blue}🔍 Testing DNS resolution...${colors.reset}`);
  
  try {
    const hostMatch = uri.match(/@([^/]+)\//);
    if (hostMatch) {
      const host = hostMatch[1].split(':')[0].split(',')[0];
      console.log(`   Resolving: ${host}`);
      
      if (host.includes('mongodb.net')) {
        try {
          const addresses = await dns.resolve4(host);
          console.log(`${colors.green}   ✓ DNS resolved: ${addresses[0]}${colors.reset}`);
        } catch (dnsError) {
          console.log(`${colors.red}   ✗ DNS resolution failed: ${dnsError.code}${colors.reset}`);
          console.log(`${colors.yellow}   → Firewall may be blocking MongoDB Atlas${colors.reset}`);
        }
      }
    }
  } catch (err) {
    console.log(`${colors.yellow}   ⚠ Could not test DNS${colors.reset}`);
  }

  // Test 3: MongoDB Connection
  console.log(`\n${colors.blue}🔌 Attempting MongoDB connection...${colors.reset}`);
  
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });

    console.log(`${colors.green}✅ MongoDB connected successfully!${colors.reset}\n`);

    // Test 4: Database Operations
    console.log(`${colors.blue}📊 Testing database operations...${colors.reset}`);
    
    const dbName = mongoose.connection.db.databaseName;
    console.log(`   Database: ${dbName}`);
    
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log(`   Collections: ${collections.length > 0 ? collections.map(c => c.name).join(', ') : 'none (database is empty)'}`);
    
    if (collections.some(c => c.name === 'books')) {
      const count = await mongoose.connection.db.collection('books').countDocuments();
      console.log(`   Books in database: ${count}`);
    }

    await mongoose.disconnect();
    console.log(`\n${colors.green}✅ All tests passed! Backend is ready.${colors.reset}\n`);
    process.exit(0);

  } catch (error) {
    console.log(`${colors.red}❌ Connection failed${colors.reset}\n`);
    
    console.log(`${colors.red}Error Type: ${error.name}${colors.reset}`);
    console.log(`${colors.red}Message: ${error.message}${colors.reset}\n`);

    // Provide specific troubleshooting
    console.log(`${colors.yellow}🔧 Troubleshooting:${colors.reset}`);
    
    if (error.message.includes('ENOTFOUND') || error.message.includes('querySrv')) {
      console.log('   • DNS/Firewall Issue:');
      console.log('     - Your network is blocking MongoDB Atlas');
      console.log('     - Try connecting from a different network (mobile hotspot)');
      console.log('     - Use standard connection string instead of SRV format');
    } else if (error.message.includes('Authentication failed') || error.message.includes('auth')) {
      console.log('   • Authentication Issue:');
      console.log('     - Check username and password in Atlas');
      console.log('     - Ensure Database User exists in Atlas → Database Access');
      console.log('     - Password special characters must be URL-encoded');
    } else if (error.message.includes('IP') || error.message.includes('not authorized')) {
      console.log('   • IP Whitelist Issue:');
      console.log('     - Add your IP in Atlas → Network Access');
      console.log('     - Or temporarily allow all IPs: 0.0.0.0/0');
    } else if (error.message.includes('timeout')) {
      console.log('   • Connection Timeout:');
      console.log('     - Network firewall blocking port 27017');
      console.log('     - Try from a different network');
    }
    
    console.log();
    process.exit(1);
  }
}

testAtlasConnection();
