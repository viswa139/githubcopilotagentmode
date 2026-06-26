import { Router } from 'express';

const router = Router();

const teams = [
  { id: '1', name: 'Team Octo', members: ['1', '2'] },
  { id: '2', name: 'Team Pulse', members: ['3'] }
];

router.get('/', (req, res) => {
  res.json(teams);
});

router.post('/', (req, res) => {
  const { name, members } = req.body;
  if (!name || !Array.isArray(members)) {
    return res.status(400).json({ error: 'name and members array are required' });
  }

  const newTeam = {
    id: String(teams.length + 1),
    name,
    members
  };

  teams.push(newTeam);
  res.status(201).json(newTeam);
});

export default router;
