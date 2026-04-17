import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { z } from 'zod';
import { requireUserContext } from '../middleware/auth.js';
import { sessionRepository } from '../repositories/sessionRepository.js';

const router = Router();

const SessionPayloadSchema = z.object({
  notes: z.string().default(''),
  tags: z.array(z.string()).default([]),
  peopleCategory: z.string().default(''),
  actionsCategory: z.string().default(''),
  signature: z.string().optional(),
  client: z.string().optional(),
  date: z.string().optional(),
});

const CreateSessionSchema = z.object({
  id: z.string().optional(),
  appointmentId: z.union([z.string(), z.number()]).optional(),
  completedAt: z.string().datetime().optional(),
  payload: SessionPayloadSchema,
});

router.get('/', requireUserContext, async (req, res, next) => {
  try {
    const limit = Number(req.query.limit || 200);
    const offset = Number(req.query.offset || 0);
    const sessions = await sessionRepository.listSessionsByUser(req.userId, { limit, offset });
    return res.json({ data: sessions });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', requireUserContext, async (req, res, next) => {
  try {
    const session = await sessionRepository.getSessionById(req.params.id);
    if (!session || session.user_id !== req.userId) {
      return res.status(404).json({ error: 'Session not found' });
    }
    return res.json({ data: session });
  } catch (error) {
    next(error);
  }
});

router.post('/', requireUserContext, async (req, res, next) => {
  try {
    const parsed = CreateSessionSchema.parse(req.body || {});
    const created = await sessionRepository.createSession({
      id: parsed.id || randomUUID(),
      userId: req.userId,
      appointmentId: parsed.appointmentId ? String(parsed.appointmentId) : null,
      completedAt: parsed.completedAt || new Date().toISOString(),
      payload: parsed.payload,
    });

    return res.status(201).json({ data: created });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', requireUserContext, async (req, res, next) => {
  try {
    const deleted = await sessionRepository.deleteSessionById(req.params.id, req.userId);
    if (!deleted) {
      return res.status(404).json({ error: 'Session not found' });
    }
    return res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
