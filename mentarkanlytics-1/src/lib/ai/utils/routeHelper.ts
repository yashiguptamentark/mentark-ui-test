/**
 * ROUTE HELPER UTILITIES
 * 
 * Helper functions for fixing analytics routes to use AIBlock contract.
 * This ensures consistent AI error handling across all routes.
 */

import { AIBlock, createAISuccessBlock } from '../contracts/AIBlock';
import { FallbackManager } from '../fallbackManager';
import { AIHealthMonitor } from '@/lib/monitoring/aiHealth';

export interface RouteContext {
  route: string;
  degree: string;
  branch: string;
  year: number;
  userId: string;
  analytics: any;
  signals?: Record<string, number>;
  indices?: Record<string, number>;
}

/**
 * Generate AI with proper error handling and fallback
 * 
 * This is the standard pattern for all analytics routes.
 * Never returns null - always returns AIBlock with status.
 */
export async function generateAIWithFallback<T>(
  aiGenerator: () => Promise<T>,
  context: RouteContext,
  modelUsed: string = 'openai+gemini'
): Promise<AIBlock<T>> {
  try {
    const aiData = await aiGenerator();
    const ai = createAISuccessBlock(aiData, modelUsed);
    AIHealthMonitor.recordSuccess(context.route);
    return ai;
  } catch (aiError) {
    return await FallbackManager.handleAIFailure(aiError, {
      route: context.route,
      degree: context.degree,
      branch: context.branch,
      year: context.year,
      userId: context.userId,
      analytics: context.analytics,
      signals: context.signals,
      indices: context.indices,
    });
  }
}

