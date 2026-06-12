import express from 'express';
import path from 'path';

const app = express();
const PORT = 3000;

// serve frontend
app.use(express.static('public'));

// test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Server working' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});