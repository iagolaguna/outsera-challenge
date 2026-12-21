import { type DestinationStream, type Level, type Logger, pino } from 'pino';

export type CreateLoggerOptions = {
  level?: Level;
  destination?: DestinationStream;
};

export const createLogger = ({ level = 'info', destination }: CreateLoggerOptions = {}): Logger =>
  pino(
    {
      level,
      base: null,
      messageKey: 'message',
      timestamp: pino.stdTimeFunctions.isoTime,
      formatters: {
        level: (label) => ({ level: label.toUpperCase() }),
      },
    },
    destination,
  );
