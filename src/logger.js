import winston from 'winston';

const { combine, timestamp, printf, errors } = winston.format;

const lineFormat = printf(({ level, message, timestamp: ts, stack, ...meta }) => {
  const extra = Object.keys(meta).length ? ' ' + JSON.stringify(meta) : '';
  return `${ts} [${level.toUpperCase()}] ${stack || message}${extra}`;
});

/**
 * Создаёт логгер winston с двумя транспортами:
 * консоль и файл logs/gradebook.log.
 */
export function createLogger({ level = process.env.LOG_LEVEL || 'info', file = 'logs/gradebook.log' } = {}) {
  return winston.createLogger({
    level,
    format: combine(timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), errors({ stack: true }), lineFormat),
    transports: [new winston.transports.Console(), new winston.transports.File({ filename: file })],
  });
}
