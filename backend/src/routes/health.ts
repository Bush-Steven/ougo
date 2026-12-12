import { Router } from 'express';
import { prisma } from '../config/prisma';

export const health = Router();

health.get('/', (_req, res) => res.json({ status: 'ok', service: 'OUgo Immigration & Relocation Services API' }));

health.get('/db', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: 'ok', database: 'connected' });
  } catch {
    res.status(503).json({ status: 'degraded', database: 'unreachable' });
  }
});
