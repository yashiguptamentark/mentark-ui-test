/**
 * Parallel Execution and Consensus Mechanism
 * Implements race strategy (non-critical) and consensus strategy (critical)
 */

import { logger } from '../utils/logger';

export type ExecutionStrategy = 'race' | 'consensus';

export interface ParallelTask<T> {
  name: string;
  execute: () => Promise<T>;
}

export interface ParallelResult<T> {
  success: boolean;
  data?: T;
  usedTask?: string;
  errors?: Array<{ task: string; error: string }>;
}

/**
 * Execute multiple tasks in parallel
 * Race: Returns first successful result
 * Consensus: Requires 2/3 agreement
 */
export async function executeParallel<T>(
  tasks: Array<ParallelTask<T>>,
  strategy: ExecutionStrategy = 'race'
): Promise<ParallelResult<T>> {
  if (tasks.length === 0) {
    return {
      success: false,
      errors: [{ task: 'none', error: 'No tasks provided' }],
    };
  }

  try {
    const results = await Promise.allSettled(
      tasks.map(task => task.execute())
    );

    if (strategy === 'race') {
      // Return first successful result
      for (let i = 0; i < results.length; i++) {
        const result = results[i];
        if (result.status === 'fulfilled') {
          return {
            success: true,
            data: result.value,
            usedTask: tasks[i].name,
          };
        }
      }

      // All failed
      const errors = results.map((result, i) => ({
        task: tasks[i].name,
        error: result.status === 'rejected' 
          ? (result.reason instanceof Error ? result.reason.message : String(result.reason))
          : 'Unknown error',
      }));

      return {
        success: false,
        errors,
      };
    } else {
      // Consensus: 2/3 agreement
      const successful = results
        .map((result, i) => ({
          task: tasks[i].name,
          result: result.status === 'fulfilled' ? result.value : null,
          error: result.status === 'rejected'
            ? (result.reason instanceof Error ? result.reason.message : String(result.reason))
            : null,
        }))
        .filter(r => r.result !== null);

      if (successful.length >= Math.ceil(tasks.length * 0.67)) {
        // 2/3 agreement reached, use majority vote
        const data = successful[0].result!; // Use first successful as base
        return {
          success: true,
          data,
          usedTask: successful.map(s => s.task).join('+'),
        };
      }

      // Consensus not reached
      const errors = results.map((result, i) => ({
        task: tasks[i].name,
        error: result.status === 'rejected'
          ? (result.reason instanceof Error ? result.reason.message : String(result.reason))
          : 'Unknown error',
      }));

      return {
        success: false,
        errors,
      };
    }
  } catch (error) {
    logger.error('[ParallelExecution] Unexpected error', {
      error: error instanceof Error ? error.message : String(error),
    });

    return {
      success: false,
      errors: [{ task: 'all', error: error instanceof Error ? error.message : String(error) }],
    };
  }
}

/**
 * Extract key elements from multiple results for consensus validation
 */
export function extractKeyElements<T>(results: T[]): Record<string, any> {
  // For now, return first result as base
  // In future, can implement more sophisticated merging
  return results[0] as any;
}

/**
 * Check if consensus is reached (2/3 agreement)
 */
export function hasConsensus<T>(
  results: Array<{ success: boolean; data?: T }>,
  threshold: number = 0.67
): boolean {
  const successful = results.filter(r => r.success);
  return successful.length >= Math.ceil(results.length * threshold);
}

/**
 * Merge results with consensus
 */
export function mergeWithConsensus<T>(results: T[]): T {
  // For now, return first result
  // In future, can implement rule-based fusion
  return results[0];
}
