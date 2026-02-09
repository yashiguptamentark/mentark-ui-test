/**
 * AI HEALTH MONITORING
 * 
 * Tracks AI failures, fallback usage, and system health.
 * Enables observability and alerting for AI system issues.
 */

import { logger } from '@/lib/utils/logger';

export interface AIFailureRecord {
  route: string;
  reason: string;
  branch?: string;
  year?: number;
  timestamp: string;
}

export interface AIHealthMetrics {
  totalRequests: number;
  successfulRequests: number;
  fallbackRequests: number;
  failureRate: number;
  failuresByRoute: Record<string, number>;
  failuresByReason: Record<string, number>;
  failuresByBranch: Record<string, number>;
  lastFailure?: AIFailureRecord;
}

/**
 * In-memory metrics store
 * In production, this should be replaced with a proper metrics service
 * (e.g., Prometheus, DataDog, CloudWatch)
 */
class AIHealthStore {
  private metrics: AIHealthMetrics = {
    totalRequests: 0,
    successfulRequests: 0,
    fallbackRequests: 0,
    failureRate: 0,
    failuresByRoute: {},
    failuresByReason: {},
    failuresByBranch: {},
  };

  private failureHistory: AIFailureRecord[] = [];
  private readonly MAX_HISTORY = 1000;

  recordSuccess(route: string): void {
    this.metrics.totalRequests++;
    this.metrics.successfulRequests++;
    this.updateFailureRate();
  }

  recordFailure(record: AIFailureRecord): void {
    this.metrics.totalRequests++;
    this.metrics.fallbackRequests++;
    
    // Track by route
    this.metrics.failuresByRoute[record.route] = 
      (this.metrics.failuresByRoute[record.route] || 0) + 1;
    
    // Track by reason
    this.metrics.failuresByReason[record.reason] = 
      (this.metrics.failuresByReason[record.reason] || 0) + 1;
    
    // Track by branch
    if (record.branch) {
      this.metrics.failuresByBranch[record.branch] = 
        (this.metrics.failuresByBranch[record.branch] || 0) + 1;
    }
    
    this.metrics.lastFailure = record;
    this.updateFailureRate();
    
    // Add to history
    this.failureHistory.push(record);
    if (this.failureHistory.length > this.MAX_HISTORY) {
      this.failureHistory.shift();
    }
    
    // Log for observability
    logger.warn('[AIHealthMonitor] Failure recorded', {
      route: record.route,
      reason: record.reason,
      branch: record.branch,
      year: record.year,
      timestamp: record.timestamp,
    });
    
    // Alert if failure rate is high
    if (this.metrics.failureRate > 0.5) {
      logger.error('[AIHealthMonitor] HIGH FAILURE RATE DETECTED', {
        failureRate: this.metrics.failureRate,
        totalRequests: this.metrics.totalRequests,
        fallbackRequests: this.metrics.fallbackRequests,
      });
    }
  }

  private updateFailureRate(): void {
    if (this.metrics.totalRequests === 0) {
      this.metrics.failureRate = 0;
    } else {
      this.metrics.failureRate = 
        this.metrics.fallbackRequests / this.metrics.totalRequests;
    }
  }

  getMetrics(): AIHealthMetrics {
    return { ...this.metrics };
  }

  getFailureHistory(limit: number = 100): AIFailureRecord[] {
    return this.failureHistory.slice(-limit);
  }

  reset(): void {
    this.metrics = {
      totalRequests: 0,
      successfulRequests: 0,
      fallbackRequests: 0,
      failureRate: 0,
      failuresByRoute: {},
      failuresByReason: {},
      failuresByBranch: {},
    };
    this.failureHistory = [];
  }
}

// Singleton instance
const healthStore = new AIHealthStore();

/**
 * AI Health Monitor
 * 
 * Public API for tracking AI system health
 */
export class AIHealthMonitor {
  /**
   * Record a successful AI request
   */
  static recordSuccess(route: string): void {
    healthStore.recordSuccess(route);
  }

  /**
   * Record an AI failure
   */
  static recordFailure(record: {
    route: string;
    reason: string;
    branch?: string;
    year?: number;
  }): void {
    healthStore.recordFailure({
      ...record,
      timestamp: new Date().toISOString(),
    });
  }

  /**
   * Get current health metrics
   */
  static getMetrics(): AIHealthMetrics {
    return healthStore.getMetrics();
  }

  /**
   * Get recent failure history
   */
  static getFailureHistory(limit: number = 100): AIFailureRecord[] {
    return healthStore.getFailureHistory(limit);
  }

  /**
   * Check if system is healthy
   * 
   * Returns true if failure rate is below threshold
   */
  static isHealthy(threshold: number = 0.3): boolean {
    const metrics = this.getMetrics();
    return metrics.failureRate < threshold;
  }

  /**
   * Get health status summary
   */
  static getHealthStatus(): {
    healthy: boolean;
    failureRate: number;
    totalRequests: number;
    recentFailures: number;
    topFailureReasons: Array<{ reason: string; count: number }>;
  } {
    const metrics = this.getMetrics();
    const recentFailures = this.getFailureHistory(50);
    
    const topReasons = Object.entries(metrics.failuresByReason)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([reason, count]) => ({ reason, count }));

    return {
      healthy: this.isHealthy(),
      failureRate: metrics.failureRate,
      totalRequests: metrics.totalRequests,
      recentFailures: recentFailures.length,
      topFailureReasons: topReasons,
    };
  }

  /**
   * Reset metrics (for testing)
   */
  static reset(): void {
    healthStore.reset();
  }
}

