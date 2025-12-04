db = db.getSiblingDB('astronomia_db');

print('🔧 Initializing MongoDB database...');

const collections = [
  'universes',
  'galaxies',
  'stars',
  'planets',
  'constellations',
  'asteroids',
];

collections.forEach((collName) => {
  if (!db.getCollectionNames().includes(collName)) {
    db.createCollection(collName);
    print(`✅ Created collection: ${collName}`);
  }
});

print('📊 Creating indexes...');

db.universes.createIndex({ nome: 1 }, { unique: true });

db.galaxies.createIndex({ universo_id: 1 });
db.galaxies.createIndex({ nome: 1 }, { unique: true });

db.stars.createIndex({ galaxia_id: 1 });
db.stars.createIndex({ nome: 1 }, { unique: true });

db.planets.createIndex({ estrela_id: 1 });
db.planets.createIndex({ nome: 1 }, { unique: true });

db.constellations.createIndex({ nome: 1 }, { unique: true });

db.asteroids.createIndex({ nome: 1 }, { unique: true });
db.asteroids.createIndex({ classe: 1 });

print('🎉 MongoDB initialization completed!');
