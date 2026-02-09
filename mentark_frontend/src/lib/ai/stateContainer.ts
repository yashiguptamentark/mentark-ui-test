/**
 * State Container for Simulation Continuity
 * Externalizes state to Redis for model hot-swapping
 */

import { getRedisClient } from '../redis/client';
import { logger } from '../utils/logger';

export interface SimulationState {
  user_id: string;
  degree: string;
  year: number;
  current_path: string;
  previous_choices: Array<{
    path: string;
    slide: string;
    timestamp: string;
  }>;
  emotional_state: 'anxious' | 'confident' | 'overwhelmed' | 'motivated' | 'neutral';
  analytics_context: any;
  timestamp: string;
}

const STATE_TTL = 3600; // 1 hour

/**
 * Get simulation state from Redis
 */
export async function getSimulationState(userId: string): Promise<SimulationState | null> {
  try {
    const redis = await getRedisClient();
    if (!redis) {
      logger.warn('[StateContainer] Redis not available, returning null');
      return null;
    }

    const stateKey = `simulation:state:${userId}`;
    const stateJson = await redis.get(stateKey);
    
    if (!stateJson) {
      return null;
    }

    return JSON.parse(stateJson) as SimulationState;
  } catch (error) {
    logger.error('[StateContainer] Failed to get state', { 
      error: error instanceof Error ? error.message : String(error),
      userId,
    });
    return null;
  }
}

/**
 * Save simulation state to Redis
 */
export async function saveSimulationState(userId: string, state: SimulationState): Promise<void> {
  try {
    const redis = await getRedisClient();
    if (!redis) {
      logger.warn('[StateContainer] Redis not available, skipping save');
      return;
    }

    const stateKey = `simulation:state:${userId}`;
    await redis.setEx(stateKey, STATE_TTL, JSON.stringify(state));
  } catch (error) {
    logger.error('[StateContainer] Failed to save state', { 
      error: error instanceof Error ? error.message : String(error),
      userId,
    });
  }
}

/**
 * Create initial simulation state
 */
export function createInitialState(
  userId: string,
  degree: string,
  year: number,
  analyticsContext: any
): SimulationState {
  return {
    user_id: userId,
    degree,
    year,
    current_path: '',
    previous_choices: [],
    emotional_state: 'neutral',
    analytics_context: analyticsContext,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Update state with new choice
 */
export async function updateStateWithChoice(
  userId: string,
  pathId: string,
  slideType: string
): Promise<void> {
  const state = await getSimulationState(userId);
  if (!state) {
    logger.warn('[StateContainer] No state found to update', { userId });
    return;
  }

  state.current_path = pathId;
  state.previous_choices.push({
    path: pathId,
    slide: slideType,
    timestamp: new Date().toISOString(),
  });
  state.timestamp = new Date().toISOString();

  await saveSimulationState(userId, state);
}

/**
 * Clear simulation state
 */
export async function clearSimulationState(userId: string): Promise<void> {
  try {
    const redis = await getRedisClient();
    if (!redis) {
      return;
    }

    const stateKey = `simulation:state:${userId}`;
    await redis.del(stateKey);
  } catch (error) {
    logger.error('[StateContainer] Failed to clear state', { 
      error: error instanceof Error ? error.message : String(error),
      userId,
    });
  }
}
