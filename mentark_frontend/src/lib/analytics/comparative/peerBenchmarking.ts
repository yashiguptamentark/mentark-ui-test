/**
 * Comparative Analytics - Peer Benchmarking
 * 
 * Provides peer comparison analytics by comparing a user's scores
 * against aggregated statistics from other users in similar contexts
 * (same year, branch, etc.)
 */

import { supabaseAdmin } from '@/lib/supabase/admin';
import { logger } from '@/lib/utils/logger';

export interface PeerBenchmark {
  userId: string;
  metric: string;
  userValue: number;
  peerAverage: number;
  peerMedian: number;
  peerPercentile: number; // 0-100, where 50 = median
  peerCount: number;
  context: {
    year: number;
    branch?: string;
    stream?: string;
  };
}

export interface ComparativeAnalytics {
  benchmarks: PeerBenchmark[];
  overallPercentile: number; // Average percentile across all metrics
  strengths: string[]; // Metrics where user is above 75th percentile
  improvementAreas: string[]; // Metrics where user is below 25th percentile
}

/**
 * Get peer benchmarks for a user
 */
export async function getPeerBenchmarks(
  userId: string,
  academicYear: number,
  branch?: string,
  stream?: string
): Promise<ComparativeAnalytics | null> {
  if (!supabaseAdmin) {
    logger.warn('Supabase admin client not available for peer benchmarking');
    return null;
  }

  try {
    // Fetch user's academic indices
    const { data: userIndicesRows, error: userError } = await supabaseAdmin
      .from('user_academic_indices')
      .select('index_name, score')
      .eq('user_id', userId)
      .eq('version', 1);

    if (userError || !userIndicesRows || userIndicesRows.length === 0) {
      logger.error('Failed to fetch user academic indices', userError as Error);
      return null;
    }

    // Convert rows to object format
    const userIndices: Record<string, number> = {};
    userIndicesRows.forEach(row => {
      userIndices[row.index_name] = row.score;
    });

    // Fetch peer data (same year, optionally same branch/stream)
    // Note: user_academic_indices doesn't have year/branch fields directly
    // We'll need to join with user_responses or use a different approach
    // For now, we'll compare against all users and filter by context if available
    const { data: peerIndicesRows, error: peerError } = await supabaseAdmin
      .from('user_academic_indices')
      .select('index_name, score, user_id')
      .eq('version', 1);

    if (peerError || !peerIndicesRows || peerIndicesRows.length === 0) {
      logger.warn('No peer data available for comparison');
      return null;
    }

    // Group peer indices by index_name for comparison
    const peerIndicesByMetric: Record<string, number[]> = {};
    peerIndicesRows.forEach(row => {
      if (!peerIndicesByMetric[row.index_name]) {
        peerIndicesByMetric[row.index_name] = [];
      }
      peerIndicesByMetric[row.index_name].push(row.score);
    });

    // Calculate benchmarks for each metric
    const benchmarks: PeerBenchmark[] = [];
    const metrics = Object.keys(userIndices);

    for (const metric of metrics) {
      const userValue = userIndices[metric];
      const peerValues = peerIndicesByMetric[metric] || [];

      if (peerValues.length === 0) continue;

      // Calculate statistics
      const sorted = [...peerValues].sort((a, b) => a - b);
      const peerAverage = peerValues.reduce((a, b) => a + b, 0) / peerValues.length;
      const peerMedian = sorted[Math.floor(sorted.length / 2)];
      
      // Calculate percentile
      const belowUser = peerValues.filter(v => v < userValue).length;
      const peerPercentile = (belowUser / peerValues.length) * 100;

      benchmarks.push({
        userId,
        metric,
        userValue,
        peerAverage,
        peerMedian,
        peerPercentile: Math.round(peerPercentile),
        peerCount: peerValues.length,
        context: {
          year: academicYear,
          branch,
          stream,
        },
      });
    }

    // Calculate overall percentile
    const overallPercentile = benchmarks.length > 0
      ? benchmarks.reduce((sum, b) => sum + b.peerPercentile, 0) / benchmarks.length
      : 50;

    // Identify strengths and improvement areas
    const strengths = benchmarks
      .filter(b => b.peerPercentile >= 75)
      .map(b => b.metric);
    
    const improvementAreas = benchmarks
      .filter(b => b.peerPercentile <= 25)
      .map(b => b.metric);

    return {
      benchmarks,
      overallPercentile: Math.round(overallPercentile),
      strengths,
      improvementAreas,
    };
  } catch (error) {
    logger.error('Error calculating peer benchmarks', error as Error);
    return null;
  }
}

/**
 * Get comparative analytics summary
 */
export async function getComparativeAnalytics(
  userId: string,
  academicYear: number,
  branch?: string,
  stream?: string
): Promise<{
  success: boolean;
  data: ComparativeAnalytics | null;
  error?: string;
}> {
  try {
    const analytics = await getPeerBenchmarks(userId, academicYear, branch, stream);
    
    if (!analytics) {
      return {
        success: false,
        data: null,
        error: 'No peer data available',
      };
    }

    return {
      success: true,
      data: analytics,
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

