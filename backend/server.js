import express from 'express';
import cors from 'cors';
import { connectToDatabase, getDB } from './database/mongodb.js';

const app = express();
const PORT = process.env.PORT || 3000;

const corsOptions = {
  origin: process.env.CORS_ORIGIN || [
    'http://localhost:5173',
    'http://localhost:3000',
    'https://transcendent-tarsier-36a159.netlify.app',
  ],
  credentials: true,
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(express.json());

await connectToDatabase();

app.get('/api/planets', async (req, res) => {
  try {
    const db = getDB();
    const {
      search,
      minMass,
      maxMass,
      planetType,
      page = 1,
      limit = 50,
    } = req.query;

    const query = {};

    const total = await db.collection('planets').countDocuments(query);

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const planets = await db
      .collection('planets')
      .find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .toArray();

    const enrichedPlanets = await Promise.all(
      planets.map(async (planet) => {
        const star = await db
          .collection('stars')
          .findOne({ _id: planet.estrela_id });

        let galaxy = null;
        if (star && star.galaxia_id) {
          galaxy = await db
            .collection('galaxies')
            .findOne({ _id: star.galaxia_id });
        }

        let tipo_planeta = 'Desconhecido';
        if (planet.dados_gasoso) tipo_planeta = 'Gasoso';
        if (planet.dados_rochoso) tipo_planeta = 'Rochoso';
        if (planet.dados_anao) tipo_planeta = 'Anão';

        return {
          ...planet,
          estrela_nome: star ? star.nome : 'Unknown',
          galaxia_nome: galaxy ? galaxy.nome : 'Unknown',
          tipo_planeta,
        };
      })
    );

    res.json({
      data: enrichedPlanets,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    console.error('Error fetching planets:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/orbits', async (req, res) => {
  try {
    const db = getDB();

    const stars = await db
      .collection('stars')
      .find({})
      .project({
        _id: 1,
        nome: 1,
        'orbita_na_galaxia.raio_km': 1,
      })
      .sort({ nome: 1 })
      .toArray();

    const orbits = stars.map((star) => ({
      id_orbita_estrela: star._id,
      estrela_nome: star.nome,
      raio_km: star.orbita_na_galaxia?.raio_km || 0,
    }));

    res.json(orbits);
  } catch (error) {
    console.error('Error fetching orbits:', error);
    res.status(500).json({ error: 'Internal server error' });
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
