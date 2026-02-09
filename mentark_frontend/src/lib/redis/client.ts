import { createClient, RedisClientType } from 'redis';
import { logger } from '../utils/logger';

let client: RedisClientType | null = null;
let connectionState: 'disconnected' | 'connecting' | 'connected' | 'error' = 'disconnected';
let retryCount = 0;
const MAX_RETRIES = 3;
const RETRY_DELAYS = [1000, 2000, 4000]; // Exponential backoff in ms

/**
 * Get Redis connection URL from environment variables
 */
function getRedisUrl(): string {
  const redisUrl = process.env.REDIS_URL;
  if (redisUrl) {
    return redisUrl;
  }

  const host = process.env.REDIS_HOST;
  const port = process.env.REDIS_PORT;
  const password = process.env.REDIS_PASSWORD;

  if (!host || !port) {
    throw new Error('Redis configuration missing: REDIS_URL or REDIS_HOST/REDIS_PORT required');
  }

  if (password) {
    return `redis://default:${password}@${host}:${port}`;
  }

  return `redis://${host}:${port}`;
}

/**
 * Create and configure Redis client
 */
function createRedisClient(): RedisClientType {
  const redisUrl = getRedisUrl();
  
  const newClient = createClient({
    url: redisUrl,
    socket: {
      reconnectStrategy: (retries) => {
        if (retries > MAX_RETRIES) {
          logger.error('Redis connection failed after max retries', { retries });
          connectionState = 'error';
          return new Error('Redis connection failed');
        }
        const delay = RETRY_DELAYS[retries - 1] || 4000;
        logger.warn('Redis reconnecting', { retry: retries, delay });
        return delay;
      },
      connectTimeout: 10000,
    },
  });

  newClient.on('error', (err) => {
    logger.error('Redis Client Error', err);
    connectionState = 'error';
  });

  newClient.on('connect', () => {
    logger.debug('Redis connecting...');
    connectionState = 'connecting';
  });

  newClient.on('ready', () => {
    logger.info('Redis client ready');
    connectionState = 'connected';
    retryCount = 0;
  });

  newClient.on('reconnecting', () => {
    logger.warn('Redis reconnecting...');
    connectionState = 'connecting';
  });

  newClient.on('end', () => {
    logger.warn('Redis connection ended');
    connectionState = 'disconnected';
  });

  return newClient as RedisClientType;
}

/**
 * Connect to Redis with retry logic
 */
async function connectWithRetry(client: RedisClientType, attempt: number = 1): Promise<void> {
  try {
    if (!client.isOpen) {
      await client.connect();
    }
    connectionState = 'connected';
    retryCount = 0;
  } catch (error) {
    if (attempt >= MAX_RETRIES) {
      connectionState = 'error';
      logger.error('Redis connection failed after max retries', { 
        attempt, 
        error: error instanceof Error ? error.message : String(error) 
      });
      throw error;
    }

    const delay = RETRY_DELAYS[attempt - 1] || 4000;
    logger.warn('Redis connection attempt failed, retrying...', { 
      attempt, 
      maxRetries: MAX_RETRIES,
      nextRetryIn: delay 
    });

    await new Promise(resolve => setTimeout(resolve, delay));
    return connectWithRetry(client, attempt + 1);
  }
}

/**
 * Get Redis client instance with connection management
 */
export async function getRedisClient(): Promise<RedisClientType> {
  // Return existing client if connected
  if (client && client.isOpen && connectionState === 'connected') {
    return client;
  }

  // Create new client if needed
  if (!client) {
    client = createRedisClient();
  }

  // Connect if not connected
  if (!client.isOpen) {
    connectionState = 'connecting';
    try {
      await connectWithRetry(client);
    } catch (error) {
      connectionState = 'error';
      // Fail open - return client anyway, but log the error
      logger.error('Redis connection failed, but continuing with degraded mode', error);
    }
  }

  return client;
}

/**
 * Check Redis connection health
 */
export async function checkRedisHealth(): Promise<{
  healthy: boolean;
  state: string;
  latency?: number;
  error?: string;
}> {
  try {
    const startTime = Date.now();
    const redisClient = await getRedisClient();
    
    if (!redisClient.isOpen) {
      return {
        healthy: false,
        state: connectionState,
        error: 'Redis client not connected',
      };
    }

    await redisClient.ping();
    const latency = Date.now() - startTime;

    return {
      healthy: true,
      state: connectionState,
      latency,
    };
  } catch (error) {
    return {
      healthy: false,
      state: connectionState,
      error: error instanceof Error ? error.message : String(error),
    };
  }
}

/**
 * Get current connection state
 */
export function getConnectionState(): string {
  return connectionState;
}

/**
 * Close Redis client connection
 */
export async function closeRedisClient(): Promise<void> {
  if (client && client.isOpen) {
    try {
      await client.quit();
      logger.info('Redis client closed');
    } catch (error) {
      logger.error('Error closing Redis client', error);
    } finally {
      client = null;
      connectionState = 'disconnected';
    }
  }
}
