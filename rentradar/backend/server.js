import express from 'express';
import { properties } from './data.js';

const app = express();

app.get('/api/properties', (req, res) => {
  const { locality, type, min, max, furnishing, beds, sort } = req.query;
  const list = properties.filter(p =>
    (!locality || p.locality === locality) &&
    (!type || p.type === type) &&
    (!min || p.rent >= Number(min)) &&
    (!max || p.rent <= Number(max)) &&
    (!furnishing || p.furnishing === furnishing) &&
    (!beds || p.beds >= Number(beds)));
  if (sort === 'low') list.sort((a, b) => a.rent - b.rent);
  if (sort === 'high') list.sort((a, b) => b.rent - a.rent);
  res.json(list);
});

app.get('/api/properties/:id', (req, res) => {
  const p = properties.find(x => x.id === Number(req.params.id));
  if (!p) return res.status(404).json({ message: 'Property not found' });
  res.json(p);
});

app.listen(5000, () => console.log('API running on port 5000'));
