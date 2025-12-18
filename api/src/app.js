const express = require('express');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const newsRoutes = require('./routes/news.routes');
app.use('/api', newsRoutes);

module.exports = app;

