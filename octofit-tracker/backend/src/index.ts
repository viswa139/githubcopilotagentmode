import express from 'express';
import { connectDatabase } from './db.js';

const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    frontendPort: 5173,
    backendPort: 8000,
    mongoPort: 27017
  });
});

app.get('/api/ping', (req, res) => {
  res.json({ message: 'OctoFit Tracker backend is alive' });
});

const PORT = Number(process.env.PORT ?? 8000);

connectDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`OctoFit Tracker backend is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Database connection failed', error);
    process.exit(1);
  });
