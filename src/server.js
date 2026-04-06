const express = require('express');
const apiRouter = require('./routes/bright-falcon-5c18');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/bright-falcon-5c18', apiRouter);

app.get('/', (_req, res) => {
  res.json({ status: 'ok', message: 'API is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
