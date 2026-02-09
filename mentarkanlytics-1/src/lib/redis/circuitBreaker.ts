/**
 * Circuit Breaker Pattern Implementation
 * 
 * Prevents cascading failures when Redis is down by:
 * - Tracking failure rate
 * - Opening circuit after threshold
 * - Half-open state for recovery
 * - Fail-fast when circuit is open
 */

import { logger } from '../utils/logger';

export type CircuitState = 'closed' | 'open' | 'half-open';

export interface CircuitBreakerOptions {
  failureThreshold?: number; // Number of failures before opening (default: 5)
  successThreshold?: number; // Number of successes in half-open to close (default: 2)
  timeout?: number; // Time in ms before attempting half-open (default: 60000 = 1 minute)
  resetTimeout?: number; // Time in ms before resetting failure count (default: 60000)
}

export interface CircuitBreakerStats {
  state: CircuitState;
  failures: number;
  successes: number;
  lastFailureTime: number | null;
  lastSuccessTime: number | null;
}

class CircuitBreaker {
  private state: CircuitState = 'closed';
  private failures: number = 0;
  private successes: number = 0;
  private lastFailureTime: number | null = null;
  private lastSuccessTime: number | null = null;
  private stateChangeTime: number = Date.now();

  constructor(
    private name: string,
    private options: CircuitBreakerOptions = {}
  ) {
    const {
      failureThreshold = 5,
      successThreshold = 2,
      timeout = 60000,
      resetTimeout = 60000,
    } = options;

    this.options = {
      failureThreshold,
      successThreshold,
      timeout,
      resetTimeout,
    };
  }

  /**
   * Record a successful operation
   */
  recordSuccess(): void {
    this.lastSuccessTime = Date.now();
    this.successes++;

    if (this.state === 'half-open') {
      // If we have enough successes in half-open, close the circuit
      if (this.successes >= (this.options.successThreshold || 2)) {
        this.transitionTo('closed');
        logger.info('[CircuitBreaker] Circuit closed after successful recovery', {
          name: this.name,
          successes: this.successes,
        });
      }
    } else if (this.state === 'closed') {
      // Reset failure count on success in closed state
      this.failures = 0;
    }
  }

  /**
   * Record a failed operation
   */
  recordFailure(): void {
    this.lastFailureTime = Date.now();
    this.failures++;

    if (this.state === 'half-open') {
      // Any failure in half-open opens the circuit
      this.transitionTo('open');
      logger.warn('[CircuitBreaker] Circuit opened after failure in half-open state', {
        name: this.name,
      });
    } else if (this.state === 'closed') {
      // Check if we've exceeded the failure threshold
      if (this.failures >= (this.options.failureThreshold || 5)) {
        this.transitionTo('open');
        logger.warn('[CircuitBreaker] Circuit opened due to failure threshold', {
          name: this.name,
          failures: this.failures,
        });
      }
    }
  }

  /**
   * Check if operation should be allowed
   */
  canExecute(): boolean {
    // Reset failure count if enough time has passed
    if (this.state === 'closed' && this.lastFailureTime) {
      const timeSinceLastFailure = Date.now() - this.lastFailureTime;
      if (timeSinceLastFailure >= (this.options.resetTimeout || 60000)) {
        this.failures = 0;
        this.lastFailureTime = null;
      }
    }

    // Check if we should transition from open to half-open
    if (this.state === 'open') {
      const timeSinceStateChange = Date.now() - this.stateChangeTime;
      if (timeSinceStateChange >= (this.options.timeout || 60000)) {
        this.transitionTo('half-open');
        logger.info('[CircuitBreaker] Circuit entering half-open state', {
          name: this.name,
        });
      } else {
        return false; // Circuit is open, reject request
      }
    }

    return true; // Circuit is closed or half-open, allow request
  }

  /**
   * Transition to a new state
   */
  private transitionTo(newState: CircuitState): void {
    this.state = newState;
    this.stateChangeTime = Date.now();

    if (newState === 'half-open') {
      this.successes = 0; // Reset success count for half-open
    } else if (newState === 'closed') {
      this.failures = 0;
      this.successes = 0;
    }
  }

  /**
   * Get current circuit breaker statistics
   */
  getStats(): CircuitBreakerStats {
    return {
      state: this.state,
      failures: this.failures,
      successes: this.successes,
      lastFailureTime: this.lastFailureTime,
      lastSuccessTime: this.lastSuccessTime,
    };
  }

  /**
   * Reset circuit breaker to closed state
   */
  reset(): void {
    this.transitionTo('closed');
    logger.info('[CircuitBreaker] Circuit reset', { name: this.name });
  }
}

// Global circuit breaker instances
const circuitBreakers = new Map<string, CircuitBreaker>();

/**
 * Get or create a circuit breaker instance
 */
export function getCircuitBreaker(
  name: string,
  options?: CircuitBreakerOptions
): CircuitBreaker {
  if (!circuitBreakers.has(name)) {
    circuitBreakers.set(name, new CircuitBreaker(name, options));
  }
  return circuitBreakers.get(name)!;
}

/**
 * Execute a function with circuit breaker protection
 */
export async function withCircuitBreaker<T>(
  name: string,
  fn: () => Promise<T>,
  fallback?: () => T | Promise<T>,
  options?: CircuitBreakerOptions
): Promise<T> {
  const breaker = getCircuitBreaker(name, options);

  // Check if we can execute
  if (!breaker.canExecute()) {
    logger.warn('[CircuitBreaker] Circuit is open, using fallback', { name });
    if (fallback) {
      return await fallback();
    }
    throw new Error(`Circuit breaker is open for ${name}`);
  }

  try {
    const result = await fn();
    breaker.recordSuccess();
    return result;
  } catch (error) {
    breaker.recordFailure();
    logger.error('[CircuitBreaker] Operation failed', error as Error, { name });
    
    if (fallback) {
      return await fallback();
    }
    throw error;
  }
}

/**
 * Get circuit breaker statistics
 */
export function getCircuitBreakerStats(name: string): CircuitBreakerStats | null {
  const breaker = circuitBreakers.get(name);
  return breaker ? breaker.getStats() : null;
}

/**
 * Reset a circuit breaker
 */
export function resetCircuitBreaker(name: string): void {
  const breaker = circuitBreakers.get(name);
  if (breaker) {
    breaker.reset();
  }
}
