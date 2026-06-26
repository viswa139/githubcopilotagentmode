import { Router } from 'express';

const router = Router();

const users = [
  { id: '1', name: 'Ada Lovelace', email: 'ada@octofit.app', joinedAt: new Date().toISOString() },
  { id: '2', name: 'Grace Hopper', email: 'grace@octofit.app', joinedAt: new Date().toISOString() }
];

router.get('/', (req, res) => {
  res.json(users);
});

router.post('/', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'name and email are required' });
  }

  const newUser = {
    id: String(users.length + 1),
    name,
    email,
    joinedAt: new Date().toISOString()
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

export default router;
