import { Router } from 'express';

const router = Router();

const leaderboard = [
  { rank: 1, user: 'Ada Lovelace', points: 1240 },
  { rank: 2, user: 'Grace Hopper', points: 980 },
  { rank: 3, user: 'Octo Runner', points: 760 }
];

router.get('/', (req, res) => {
  res.json(leaderboard);
});

export default router;
