import pino from 'pino';
import { env } from './env';

// Redact anything sensitive that could ever reach a log line.
export const logger = pino({
  level: env.NODE_ENV === 'production' ? 'info' : 'debug',
  redact: {
    paths: ['req.headers.authorization', 'req.headers.cookie', '*.password', '*.passwordHash',
      '*.passportNumber', '*.token', '*.refreshToken', '*.accessToken'],
    censor: '[REDACTED]',
  },
});
