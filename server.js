const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/config', (req, res) => {
  res.sendFile(path.join(__dirname, 'config.json'));
});

app.get('/api/parts', (req, res) => {
  res.sendFile(path.join(__dirname, 'data/parts.json'));
});

app.listen(PORT, () => {
  console.log(`EliteRigs server running at http://localhost:${PORT}`);
});