import express from 'express';
import { connectDatabase } from './db.js';
import usersRouter from './routes/users.js';
import teamsRouter from './routes/teams.js';
import activitiesRouter from './routes/activities.js';
import leaderboardRouter from './routes/leaderboard.js';
import workoutsRouter from './routes/workouts.js';

const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    frontendPort: 5173,
    backendPort: 8000,
    mongoPort: 27017,
    codespace: process.env.CODESPACE_NAME ?? null
  });
});

app.get('/api/ping', (req, res) => {
  res.json({ message: 'OctoFit Tracker backend is alive' });
});

app.use('/api/users', usersRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/activities', activitiesRouter);
app.use('/api/leaderboard', leaderboardRouter);
app.use('/api/workouts', workoutsRouter);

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
