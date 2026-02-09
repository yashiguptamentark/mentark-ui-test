/**
 * FALLBACK MANAGER
 * 
 * Centralized system for handling AI failures with personalized fallbacks.
 * 
 * Rules:
 * - NEVER return null or generic text
 * - ALWAYS use real user data to generate fallback
 * - ALWAYS log failures for observability
 * - ALWAYS classify error type
 */

import { AIBlock, createAIFallbackBlock, AIFailureReason } from './contracts/AIBlock';
import { logger } from '@/lib/utils/logger';
import { AIHealthMonitor } from '@/lib/monitoring/aiHealth';

export interface FallbackContext {
  route: string;
  degree?: string;
  branch?: string;
  year?: number;
  userId?: string;
  analytics?: any;
  signals?: Record<string, number>;
  indices?: Record<string, number>;
}

/**
 * Classify error type from exception
 */
function classifyError(error: unknown): AIFailureReason {
  if (!(error instanceof Error)) {
    return 'unknown';
  }

  const message = error.message.toLowerCase();
  const stack = error.stack?.toLowerCase() || '';

  // Rate limit errors
  if (message.includes('rate limit') || message.includes('429')) {
    return 'rate_limit';
  }

  // Timeout errors
  if (message.includes('timeout') || message.includes('timed out')) {
    return 'timeout';
  }

  // Parse errors
  if (message.includes('parse') || message.includes('json') || message.includes('invalid json')) {
    return 'parse_error';
  }

  // API key errors
  if (message.includes('api key') || message.includes('authentication') || message.includes('401') || message.includes('403')) {
    return 'invalid_key';
  }

  // Token limit errors
  if (message.includes('token') && (message.includes('limit') || message.includes('exceeded') || message.includes('too long'))) {
    return 'token_limit';
  }

  // Network errors
  if (message.includes('network') || message.includes('fetch') || message.includes('connection') || message.includes('econnrefused')) {
    return 'network_error';
  }

  // API errors (4xx, 5xx)
  if (message.includes('api error') || message.includes('500') || message.includes('502') || message.includes('503')) {
    return 'api_error';
  }

  return 'unknown';
}

/**
 * Generate personalized fallback content based on real user data
 * 
 * This ensures fallback content is:
 * - Personalized to user's actual analytics
 * - Specific to their degree/branch/year
 * - Not generic or repeated across users
 */
function generatePersonalizedFallback(context: FallbackContext): any {
  const { analytics, signals, indices, branch, year, degree } = context;

  // Extract real values from analytics
  const topIndices = indices 
    ? Object.entries(indices)
        .sort(([, a], [, b]) => (b as number) - (a as number))
        .slice(0, 3)
        .map(([key, value]) => ({ key, value: value as number }))
    : [];

  const topSignals = signals
    ? Object.entries(signals)
        .sort(([, a], [, b]) => (b as number) - (a as number))
        .slice(0, 3)
        .map(([key, value]) => ({ key, value: value as number }))
    : [];

  // Generate personalized summary
  const branchLabel = branch || degree || 'program';
  const yearLabel = year ? `Year ${year}` : 'your program';
  
  const summary = topIndices.length > 0
    ? `Based on your ${branchLabel} ${yearLabel} analytics, your top areas are ${topIndices.map(i => i.key).join(', ')}. AI-generated insights are temporarily unavailable, but your analytics data shows clear patterns.`
    : `Your ${branchLabel} ${yearLabel} analytics are available. AI-generated insights are temporarily unavailable, but you can review your computed analytics below.`;

  // Generate structured description using real data
  const structured = {
    what_this_means: [
      topIndices[0] 
        ? `Your ${topIndices[0].key} index is ${(topIndices[0].value * 100).toFixed(0)}%`
        : `Your ${branchLabel} analytics show patterns in your academic engagement`,
      topSignals[0]
        ? `You show strength in ${topSignals[0].key} (${(topSignals[0].value * 100).toFixed(0)}%)`
        : `Your signal patterns indicate engagement levels`,
      `Year ${year || 'N/A'} analytics reflect patterns based on your responses`,
    ],
    who_typically_shows_this: [
      `Students with similar ${branchLabel} profiles`,
      `Those in ${yearLabel} of their program`,
      `Students with comparable academic engagement patterns`,
    ],
    what_it_typically_indicates: [
      `Analytics suggest patterns based on your specific responses`,
      `These indices reflect your academic engagement levels`,
      `Your data shows ${topIndices.length > 0 ? 'clear patterns' : 'developing patterns'} in key areas`,
    ],
    what_to_be_mindful_of: [
      `AI-generated insights are temporarily unavailable`,
      `This is a simplified summary based on your actual data`,
      `For detailed AI insights, please try again later`,
    ],
    how_it_can_evolve: [
      `As you progress, these patterns may shift based on your responses`,
      `Regular analytics updates will show changes over time`,
      `Your ${branchLabel} journey will continue to evolve`,
    ],
  };

  // Return structure matching typical AI description format
  return {
    summary,
    structured,
    metadata: {
      generated_at: new Date().toISOString(),
      fallback: true,
      personalized: true,
      branch: branchLabel,
      year: year || null,
    },
  };
}

/**
 * Fallback Manager
 * 
 * Handles all AI failures with personalized fallbacks
 */
export class FallbackManager {
  /**
   * Handle AI failure and generate personalized fallback
   * 
   * This is the ONLY way to handle AI failures in the system.
   * Never return null or generic text directly.
   */
  static async handleAIFailure(
    error: unknown,
    context: FallbackContext
  ): Promise<AIBlock<any>> {
    // Classify error
    const reason = classifyError(error);
    const errorMessage = error instanceof Error ? error.message : String(error);

    // Log failure for observability
    logger.error('[FallbackManager] AI failure detected', {
      route: context.route,
      reason,
      error: errorMessage,
      userId: context.userId,
      branch: context.branch,
      year: context.year,
      timestamp: new Date().toISOString(),
    });

    // Track in monitoring
    AIHealthMonitor.recordFailure({
      route: context.route,
      reason,
      branch: context.branch,
      year: context.year,
    });

    // Generate personalized fallback using real user data
    const fallbackData = generatePersonalizedFallback(context);

    // Return AIBlock with fallback status
    return createAIFallbackBlock(
      fallbackData,
      reason,
      errorMessage
    );
  }

  /**
   * Generate fallback for specific analytics type
   * 
   * This allows type-specific fallback generation
   */
  static generateTypedFallback<T>(
    context: FallbackContext,
    type: 'descriptions' | 'insights' | 'recommendations'
  ): T {
    const baseFallback = generatePersonalizedFallback(context);

    switch (type) {
      case 'descriptions':
        return baseFallback as T;
      
      case 'insights':
        return {
          summary: baseFallback.summary,
          structured: baseFallback.structured,
          insights: [],
          metadata: baseFallback.metadata,
        } as T;
      
      case 'recommendations':
        return {
          summary: baseFallback.summary,
          recommendations: [],
          metadata: baseFallback.metadata,
        } as T;
      
      default:
        return baseFallback as T;
    }
  }
}

