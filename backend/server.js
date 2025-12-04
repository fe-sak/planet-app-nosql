import express from 'express';
import cors from 'cors';
import { connectToDatabase, getDB } from './database/mongodb.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

await connectToDatabase();

app.get('/api/planets', async (req, res) => {
  try {
    const db = getDB();
    const planets = await db.collection('planets').find({}).toArray();
    res.json(planets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/planets', async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection('planets').insertOne(req.body);
    res.status(201).json({
      message: 'Planet created',
      id: result.insertedId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/collections', async (req, res) => {
  try {
    const db = getDB();
    const collections = [
      'universes',
      'galaxies',
      'stars',
      'planets',
      'constellations',
      'asteroids',
    ];
    const data = {};

    for (const coll of collections) {
      const docs = await db.collection(coll).find({}).limit(10).toArray();
      data[coll] = docs;
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
