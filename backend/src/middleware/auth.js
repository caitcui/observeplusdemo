import { env } from '../config/env.js';

export const requireUserContext = (req, res, next) => {
  const userId = req.header('x-user-id');
  const sharedSecret = req.header('x-api-secret');

  if (!userId) {
    return res.status(401).json({ error: 'Missing x-user-id header' });
  }

  if (env.apiSharedSecret && sharedSecret !== env.apiSharedSecret) {
    return res.status(401).json({ error: 'Invalid API secret' });
  }

  req.userId = userId;
  next();
};
