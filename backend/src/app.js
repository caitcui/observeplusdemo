import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import usersRouter from './routes/users.js';
import sessionsRouter from './routes/sessions.js';
import tagsRouter from './routes/tags.js';

export const createApp = () => {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));
  app.use(morgan('dev'));

  app.get('/health', (_req, res) => {
    res.json({ ok: true, service: 'observeplus-backend' });
  });

  app.use('/api/users', usersRouter);
  app.use('/api/sessions', sessionsRouter);
  app.use('/api/tags', tagsRouter);

  // eslint-disable-next-line no-unused-vars
  app.use((error, _req, res, _next) => {
    const status = error?.status || 500;
    res.status(status).json({
      error: error?.message || 'Internal server error',
      details: error?.issues || undefined,
    });
  });

  return app;
};
