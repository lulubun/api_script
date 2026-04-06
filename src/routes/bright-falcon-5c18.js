const express = require('express');
const router = express.Router();

// In-memory data for quick prototyping.
const items = [];

router.post('/ai', (req, res) => {
  const { prompt = '' } = req.body;
  const response = `AI mock response for: ${prompt}`;

  res.json({
    route: 'bright-falcon-5c18',
    prompt,
    response
  });
});

// CREATE
router.post('/', (req, res) => {
  const item = {
    id: String(Date.now()),
    ...req.body
  };
  items.push(item);
  res.status(201).json(item);
});

// READ all
router.get('/', (_req, res) => {
  res.json(items);
});

// READ one
router.get('/:id', (req, res) => {
  const item = items.find((entry) => entry.id === req.params.id);
  if (!item) {
    return res.status(404).json({ error: 'bright-falcon-5c18 not found' });
  }
  res.json(item);
});

// UPDATE
router.put('/:id', (req, res) => {
  const index = items.findIndex((entry) => entry.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'bright-falcon-5c18 not found' });
  }
  items[index] = { ...items[index], ...req.body };
  res.json(items[index]);
});

// DELETE
router.delete('/:id', (req, res) => {
  const index = items.findIndex((entry) => entry.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'bright-falcon-5c18 not found' });
  }

  const [removed] = items.splice(index, 1);
  res.json({ deleted: removed });
});

module.exports = router;
