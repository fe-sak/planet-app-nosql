import { MongoClient } from 'mongodb';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const defaultDbName = process.env.MONGODB_DB || 'astronomia_db';

async function seedDatabase() {
  let client;
  
  try {
    // Read seed data
    const seedPath = join(__dirname, 'seed.json');
    const seedData = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
    
    console.log('📚 Seeding database...');
    
    const dbName = seedData.database || defaultDbName;
    
    // Connect to MongoDB
    client = new MongoClient(uri);
    await client.connect();
    const db = client.db(dbName);
    
    // Process each collection
    for (const collectionInfo of seedData.collections) {
      const collectionName = collectionInfo.name;
      const documents = collectionInfo.docs || [];
      
      console.log(`📦 ${collectionName}: ${documents.length} documents`);
      
      const collection = db.collection(collectionName);
      
      // Clear and insert
      await collection.deleteMany({});
      if (documents.length > 0) {
        await collection.insertMany(documents);
      }
    }
    
    console.log('✅ Database seeded successfully!');
    
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  } finally {
    if (client) await client.close();
  }
}

// Run it
seedDatabase();
