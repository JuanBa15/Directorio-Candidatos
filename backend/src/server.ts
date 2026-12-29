import cors from 'cors';
import express from 'express';

const app = express();
const port = Number(process.env.PORT ?? 3001);
const candidates = [
  { id: 1, name: 'Ana' },
  { id: 2, name: 'Luis' },
];
let nextId = 3;

app.use(cors({ origin: process.env.FRONTEND_URL ?? 'http://localhost:5173' }));
app.use(express.json());

app.get('/candidates', (_req, res) => {
  res.json(candidates);
});

app.post('/candidates', (req, res) => {
  const name = req.body?.name;
  if (typeof name !== 'string' || !name.trim()) {
    res.status(400).json({ error: 'El nombre es obligatorio.' });
    return;
  }
  const candidate = { id: nextId++, name: name.trim() };
  candidates.push(candidate);
  res.status(201).json(candidate);
});

app.listen(port, () => {
  console.log(`API disponible en http://localhost:${port}`);
});
