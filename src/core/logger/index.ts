type LogLevel = 'debug' | 'info' | 'warn' | 'error';

class Logger {
  private formatMessage(level: LogLevel, message: string, context?: Record<string, unknown>): string {
    const timestamp = new Date().toISOString();
    const contextStr = context ? ` | ${JSON.stringify(context)}` : '';
    return `[${timestamp}] [${level.toUpperCase()}] ${message}${contextStr}`;
  }

  debug(message: string, context?: Record<string, unknown>): void {
    if (__DEV__) {
      console.log(this.formatMessage('debug', message, context));
    }
  }

  info(message: string, context?: Record<string, unknown>): void {
    console.info(this.formatMessage('info', message, context));
  }

  warn(message: string, error?: unknown, context?: Record<string, unknown>): void {
    console.warn(this.formatMessage('warn', message, { ...context, error: error instanceof Error ? error.message : error }));
  }

  error(message: string, error?: unknown, context?: Record<string, unknown>): void {
    console.error(this.formatMessage('error', message, { ...context, error }));
  }
}

export const logger = new Logger();
