import { env, isProd } from '../config/env';

type LogLevel = 'info' | 'warn' | 'error';

class LoggerService {
  init() {
    if (env.VITE_SENTRY_DSN && isProd) {
      // Sentry.init({ dsn: env.VITE_SENTRY_DSN });
      console.log('Initializing Sentry...');
    }
  }

  log(level: LogLevel, message: string, context?: any) {
    if (!isProd) {
      const style = level === 'error' ? 'color: red' : level === 'warn' ? 'color: orange' : 'color: blue';
      console.log(`%c[${level.toUpperCase()}] ${message}`, style, context || '');
      return;
    }

    // if (level === 'error') Sentry.captureException(new Error(message), { extra: context });
  }

  info(message: string, context?: any) {
    this.log('info', message, context);
  }

  warn(message: string, context?: any) {
    this.log('warn', message, context);
  }

  error(message: string, context?: any) {
    this.log('error', message, context);
  }
}

export const logger = new LoggerService();
