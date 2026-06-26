import { Router } from 'express';

const router = Router();

const workouts = [
  { id: '1', name: 'Morning Cardio', durationMinutes: 20, difficulty: 'easy' },
  { id: '2', name: 'Strength Circuit', durationMinutes: 40, difficulty: 'medium' }
];

router.get('/', (req, res) => {
  res.json(workouts);
});

router.post('/', (req, res) => {
  const { name, durationMinutes, difficulty } = req.body;
  if (!name || typeof durationMinutes !== 'number' || !difficulty) {
    return res.status(400).json({ error: 'name, durationMinutes, and difficulty are required' });
  }

  const newWorkout = {
    id: String(workouts.length + 1),
    name,
    durationMinutes,
    difficulty
  };

  workouts.push(newWorkout);
  res.status(201).json(newWorkout);
});

export default router;
