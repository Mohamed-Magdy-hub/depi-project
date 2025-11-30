const express = require('express');
const morgan = require('morgan');
const { nanoid } = require('nanoid');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(morgan('combined'));

const store = new Map();

app.post('/shorten', (req, res) => {
  const { url } = req.body;
  try {
    new URL(url);
  } catch {
    return res.status(400).json({ error: 'Invalid URL' });
  }
  const id = nanoid(7);
  store.set(id, url);
  res.json({ id, short: `/r/${id}`, original: url });
});

app.get('/r/:id', (req, res) => {
  const target = store.get(req.params.id);
  if (!target) return res.status(404).json({ error: 'Not found' });
  res.redirect(target);
});

app.get('/health', (_, res) => res.json({ ok: true }));

app.listen(port, () => {
  console.log(`URL Shortener listening on ${port}`);
});

