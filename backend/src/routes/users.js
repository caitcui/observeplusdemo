import { Router } from 'express';
import { z } from 'zod';
import { userRepository } from '../repositories/userRepository.js';
import { requireUserContext } from '../middleware/auth.js';

const router = Router();

const UpsertUserSchema = z.object({
  email: z.string().email().optional(),
  displayName: z.string().min(1).max(120).optional(),
  role: z.string().min(1).max(60).optional(),
  preferences: z.record(z.any()).optional(),
});

router.get('/me', requireUserContext, async (req, res, next) => {
  try {
    const user = await userRepository.findByExternalId(req.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    return res.json({ data: user });
  } catch (error) {
    next(error);
  }
});

router.put('/me', requireUserContext, async (req, res, next) => {
  try {
    const payload = UpsertUserSchema.parse(req.body || {});
    const user = await userRepository.upsertByExternalId(req.userId, payload);
    return res.json({ data: user });
  } catch (error) {
    next(error);
  }
});

router.patch('/me', requireUserContext, async (req, res, next) => {
  try {
    const payload = UpsertUserSchema.partial().parse(req.body || {});
    const user = await userRepository.patchByExternalId(req.userId, payload);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    return res.json({ data: user });
  } catch (error) {
    next(error);
  }
});

export default router;
