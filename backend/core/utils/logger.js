import winston from 'winston';
import { getCorrelationId, getContextValue } from './context.js';

const { combine, timestamp, json, printf, errors } = winston.format;

// Custom format to inject correlation ID and Org ID into every log
const injectContext = winston.format((info) => {
  info.correlationId = getCorrelationId();
  info.organizationId = getContextValue('organizationId');
  info.userId = getContextValue('userId');
  return info;
});

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: combine(
    errors({ stack: true }),
    timestamp(),
    injectContext(),
    json() // Structured JSON for CloudWatch/Datadog/Splunk
  ),
  defaultMeta: { service: 'lms-backend' },
  transports: [
    new winston.transports.Console({
      handleExceptions: true,
      handleRejections: true,
    }),
  ],
  exitOnError: false,
});

// Stream for Morgan integration
logger.stream = {
  write: (message) => logger.info(message.trim()),
};

export default logger;