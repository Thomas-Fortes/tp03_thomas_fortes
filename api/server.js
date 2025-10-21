const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let pollutions = [
  {
    id: 1,
    titre: 'Déchets sur la plage',
    type: 'Déchets sauvages',
    description: 'Accumulation importante de déchets plastiques sur la plage',
    dateObservation: '2025-01-15',
    lieu: 'Plage de Nice',
    latitude: 43.6951,
    longitude: 7.2658,
    photoUrl: 'https://images.unsplash.com/photo-1621451537084-482c73073a0f'
  },
  {
    id: 2,
    titre: 'Pollution de l\'eau',
    type: 'Pollution de l\'eau',
    description: 'Présence de substances toxiques dans la rivière',
    dateObservation: '2025-01-18',
    lieu: 'Rivière Seine, Paris',
    latitude: 48.8566,
    longitude: 2.3522
  }
];

let nextId = 3;

app.get('/api/pollutions', (req, res) => {
  res.json(pollutions);
});

app.get('/api/pollutions/:id', (req, res) => {
  const pollution = pollutions.find(p => p.id === parseInt(req.params.id));
  if (pollution) {
    res.json(pollution);
  } else {
    res.status(404).json({ message: 'Pollution non trouvée' });
  }
});

app.post('/api/pollutions', (req, res) => {
  const newPollution = {
    id: nextId++,
    ...req.body
  };
  pollutions.push(newPollution);
  res.status(201).json(newPollution);
});

app.put('/api/pollutions/:id', (req, res) => {
  const index = pollutions.findIndex(p => p.id === parseInt(req.params.id));
  if (index !== -1) {
    pollutions[index] = { id: parseInt(req.params.id), ...req.body };
    res.json(pollutions[index]);
  } else {
    res.status(404).json({ message: 'Pollution non trouvée' });
  }
});

app.delete('/api/pollutions/:id', (req, res) => {
  const index = pollutions.findIndex(p => p.id === parseInt(req.params.id));
  if (index !== -1) {
    pollutions.splice(index, 1);
    res.status(204).send();
  } else {
    res.status(404).json({ message: 'Pollution non trouvée' });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});