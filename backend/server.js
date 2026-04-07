const express = require('express');
const cors = require('cors');
const { suggestions, questions } = require('./data');

const app = express();

app.use(cors());
app.use(express.json());

// ─── Suggestions ──────────────────────────────────────────────────────────────

app.get('/api/suggestions', (req, res) => {
  try {
    const { search, category, difficulty, year } = req.query;
    let result = [...suggestions];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.content.toLowerCase().includes(q)
      );
    }
    if (category) result = result.filter((s) => s.category === category);
    if (difficulty) result = result.filter((s) => s.difficulty === difficulty);
    if (year) result = result.filter((s) => s.year === parseInt(year));

    // Match SQLite ORDER BY createdAt DESC — reverse insertion order
    result = result.reverse();

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/suggestions/:id', (req, res) => {
  const suggestion = suggestions.find((s) => s.id === parseInt(req.params.id));
  if (!suggestion) return res.status(404).json({ message: 'Suggestion not found' });
  res.json(suggestion);
});

// ─── Questions ────────────────────────────────────────────────────────────────

app.get('/api/questions/:chapter', (req, res) => {
  const chapter = decodeURIComponent(req.params.chapter);
  const result = questions.filter((q) => q.chapter === chapter);
  res.json(result);
});

// ─── Write routes (no-ops in production — data is read-only) ──────────────────

app.post('/api/suggestions', (req, res) => {
  res.status(501).json({ message: 'Write operations are disabled in this deployment.' });
});

app.put('/api/suggestions/:id', (req, res) => {
  res.status(501).json({ message: 'Write operations are disabled in this deployment.' });
});

app.delete('/api/suggestions/:id', (req, res) => {
  res.status(501).json({ message: 'Write operations are disabled in this deployment.' });
});

// ─── Start server (local dev only) ───────────────────────────────────────────

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

// Export for Vercel serverless
module.exports = app;
