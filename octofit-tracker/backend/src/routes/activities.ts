import { Router } from 'express';

const router = Router();

const activities = [
  { id: '1', userId: '1', type: 'run', durationMinutes: 32, calories: 280, date: new Date().toISOString() },
  { id: '2', userId: '2', type: 'yoga', durationMinutes: 45, calories: 185, date: new Date().toISOString() }
];

router.get('/', (req, res) => {
  res.json(activities);
});

router.post('/', (req, res) => {
  const { userId, type, durationMinutes, calories } = req.body;
  if (!userId || !type || typeof durationMinutes !== 'number' || typeof calories !== 'number') {
    return res.status(400).json({ error: 'userId, type, durationMinutes, and calories are required' });
  }

  const newActivity = {
    id: String(activities.length + 1),
    userId,
    type,
    durationMinutes,
    calories,
    date: new Date().toISOString()
  };

  activities.push(newActivity);
  res.status(201).json(newActivity);
});

export default router;
