const express = require('express');
const cors = require('cors');
const { nanoid } = require('nanoid');
const pool = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/shorten', async (req, res) => {
  const { url } = req.body;
  const shortCode = nanoid(6);
  
  const result = await pool.query(
    'INSERT INTO urls (original_url, short_code) VALUES ($1, $2) RETURNING *',
    [url, shortCode]
  );
  
  res.json(result.rows[0]);
});

app.get('/api/urls', async (req, res) => {
  const result = await pool.query('SELECT * FROM urls ORDER BY created_at DESC');
  res.json(result.rows);
});

app.get('/:code', async (req, res) => {
  const { code } = req.params;
  
  const result = await pool.query(
    'UPDATE urls SET clicks = clicks + 1 WHERE short_code = $1 RETURNING original_url',
    [code]
  );
  
  if (result.rows.length === 0) return res.status(404).send('URL not found');
  res.redirect(result.rows[0].original_url);
});

app.delete('/api/urls/:id', async (req, res) => {
  await pool.query('DELETE FROM urls WHERE id = $1', [req.params.id]);
  res.json({ success: true });
});

app.listen(5000, () => console.log('Server running on port 5000'));