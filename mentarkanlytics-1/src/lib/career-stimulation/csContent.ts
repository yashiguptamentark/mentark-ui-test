/**
 * B.Sc Computer Science Content and Helper Functions
 * 
 * Provides helper functions for checking template availability and eligibility
 * Similar to BBA pattern for efficient UX flow
 */

import { getBScCsTemplates } from './pathTemplates/getBScCsTemplates';
import type { PathTemplate } from './bscCsPathGenerator';
import type { BScCsY1Analytics } from '@/lib/analytics/bsc-cs-y1-analytics';
import type { BScCsY2Analytics } from '@/lib/analytics/bsc-cs-y2-analytics';
import type { BScCsY3Analytics } from '@/lib/analytics/bsc-cs-y3-analytics';
import { getTop3RecommendedCsPaths } from './csPathRecommendation';
import { transformCsY1Analytics, transformCsY2Analytics, transformCsY3Analytics } from './bscCsAnalyticsTransformer';
import type { BScMathAnalytics } from './bscMathPathGenerator';
import { logger } from '@/lib/utils/logger';

/**
 * Check if career stimulation templates are available for a given year
 * This is a synchronous check to avoid loading components unnecessarily
 */
export function hasCsCareerStimulationTemplates(year: 1 | 2 | 3): boolean {
  const templates = getBScCsTemplates(year);
  return templates.length > 0;
}

/**
 * Get eligible career stimulation paths for Year 1
 * Returns top 3 recommended paths based on analytics
 */
export function getEligibleCsCareerStimulationsY1(
  analytics: BScCsY1Analytics,
  userId: string,
  age: number = 19
): PathTemplate[] {
  // Check if templates exist
  const templates = getBScCsTemplates(1);
  if (templates.length === 0) {
    return [];
  }

  // Transform analytics for path recommendation
  const pathAnalytics = transformCsY1Analytics(analytics, userId, age);
  
  // Get top 3 recommended paths
  try {
    return getTop3RecommendedCsPaths(pathAnalytics, analytics);
  } catch (error) {
    logger.error('[CS] Error getting recommended paths for Y1', error as Error);
    return [];
  }
}

/**
 * Get eligible career stimulation paths for Year 2
 * Returns top 3 recommended paths based on analytics
 */
export function getEligibleCsCareerStimulationsY2(
  analytics: BScCsY2Analytics,
  userId: string,
  age: number = 20
): PathTemplate[] {
  // Check if templates exist
  const templates = getBScCsTemplates(2);
  if (templates.length === 0) {
    return [];
  }

  // Transform analytics for path recommendation
  const pathAnalytics = transformCsY2Analytics(analytics, userId, age);
  
  // Get top 3 recommended paths
  try {
    return getTop3RecommendedCsPaths(pathAnalytics, analytics);
  } catch (error) {
    logger.error('[CS] Error getting recommended paths for Y2', error as Error);
    return [];
  }
}

/**
 * Get eligible career stimulation paths for Year 3
 * Returns top 3 recommended paths based on analytics
 */
export function getEligibleCsCareerStimulationsY3(
  analytics: BScCsY3Analytics,
  userId: string,
  age: number = 21
): PathTemplate[] {
  // Check if templates exist
  const templates = getBScCsTemplates(3);
  if (templates.length === 0) {
    return [];
  }

  // Transform analytics for path recommendation
  const pathAnalytics = transformCsY3Analytics(analytics, userId, age);
  
  // Get top 3 recommended paths
  try {
    return getTop3RecommendedCsPaths(pathAnalytics, analytics);
  } catch (error) {
    logger.error('[CS] Error getting recommended paths for Y3', error as Error);
    return [];
  }
}

/**
 * Get eligible career stimulation paths for a given year
 * Generic function that routes to year-specific handlers
 */
export function getEligibleCsCareerStimulations(
  analytics: BScCsY1Analytics | BScCsY2Analytics | BScCsY3Analytics,
  year: 1 | 2 | 3,
  userId: string,
  age?: number
): PathTemplate[] {
  if (year === 1) {
    return getEligibleCsCareerStimulationsY1(
      analytics as BScCsY1Analytics,
      userId,
      age || 19
    );
  } else if (year === 2) {
    return getEligibleCsCareerStimulationsY2(
      analytics as BScCsY2Analytics,
      userId,
      age || 20
    );
  } else if (year === 3) {
    return getEligibleCsCareerStimulationsY3(
      analytics as BScCsY3Analytics,
      userId,
      age || 21
    );
  }
  
  return [];
}



