// database/seed-full.js
console.log('🚀 Starting seed script...');

import { MongoClient } from 'mongodb';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const uri = 'mongodb://mongo:27017'; // Hardcode for now
const dbName = 'astronomia_db';

async function seed() {
  console.log('📦 Loading seed data...');

  const seedPath = join(__dirname, 'seed.json');
  const data = JSON.parse(readFileSync(seedPath, 'utf8'));

  console.log(`Database: ${data.database}`);
  console.log(`Collections: ${data.collections.length}`);

  const client = new MongoClient(uri);

  try {
    console.log('🔌 Connecting to MongoDB...');
    await client.connect();

    const db = client.db(dbName);
    console.log(`✅ Connected to database: ${dbName}`);

    let total = 0;

    for (const coll of data.collections) {
      const collection = db.collection(coll.name);
      const docs = coll.docs || [];

      console.log(`\n📋 ${coll.name}: ${docs.length} documents`);

      // Clear existing
      await collection.deleteMany({});

      // Insert new
      if (docs.length > 0) {
        const result = await collection.insertMany(docs);
        console.log(`   ✅ Inserted ${result.insertedCount}`);
        total += result.insertedCount;
      }
    }

    console.log(`\n🎉 DONE! Inserted ${total} total documents`);
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error.stack);
    process.exit(1);
  } finally {
    await client.close();
    console.log('🔌 Connection closed');
  }
}

// Run it
seed();
