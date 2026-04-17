import { Router } from 'express';
import { requireUserContext } from '../middleware/auth.js';
import { getSuggestedTagsForUser } from '../services/tagSuggestionService.js';

const router = Router();

router.get('/suggestions', requireUserContext, async (req, res, next) => {
  try {
    const limit = Number(req.query.limit || 6);
    const tags = await getSuggestedTagsForUser(req.userId, limit);
    return res.json({ data: tags });
  } catch (error) {
    next(error);
  }
});

export default router;
