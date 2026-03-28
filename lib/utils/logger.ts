/**
 * Standardized Central Logging Transport
 * Designed for production tracking environments isolating server traces reliably.
 */
export const logger = {
  info: (message: string, meta?: unknown) => {
    console.log(JSON.stringify({ level: 'INFO', timestamp: new Date().toISOString(), message, ...meta as Record<string, unknown> }));
  },
  warn: (message: string, meta?: unknown) => {
    console.warn(JSON.stringify({ level: 'WARN', timestamp: new Date().toISOString(), message, ...meta as Record<string, unknown> }));
  },
  error: (message: string, error?: unknown, meta?: unknown) => {
    console.error(JSON.stringify({ 
      level: 'ERROR', 
      timestamp: new Date().toISOString(), 
      message, 
      error: (error as Error)?.message || error, 
      ...meta as Record<string, unknown> 
    }));
  }
};
