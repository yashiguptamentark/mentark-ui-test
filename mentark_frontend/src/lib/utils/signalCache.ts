/**
 * Signal Caching Utility
 * 
 * Automatically caches computed signals to user_signal_scores for performance.
 * This ensures that signals computed from responses are saved for future use.
 */

import { supabaseAdmin } from '@/lib/supabase/admin';
import { logger } from './logger';

interface ComputedSignal {
  signal_name: string;
  aggregated_value: number;
}

/**
 * Cache computed signals to user_signal_scores table
 * This normalizes and saves signals so they can be retrieved quickly next time
 * 
 * @param userId - User ID
 * @param signals - Map of signal_name to aggregated_value
 * @param signalNames - Array of signal names to cache (filters which signals to save)
 * @returns Promise<void>
 */
export async function cacheComputedSignals(
  userId: string,
  signals: Map<string, number> | ComputedSignal[],
  signalNames: string[]
): Promise<void> {
  if (!supabaseAdmin) {
    logger.warn('[signalCache] Supabase not configured, skipping cache');
    return;
  }

  try {
    // Convert signals to array format if it's a Map
    const signalArray: ComputedSignal[] = signals instanceof Map
      ? Array.from(signals.entries()).map(([signal_name, aggregated_value]) => ({
          signal_name,
          aggregated_value
        }))
      : signals;

    // Filter to only signals we care about
    const relevantSignals = signalArray.filter(s => 
      signalNames.includes(s.signal_name) && s.aggregated_value !== undefined
    );

    if (relevantSignals.length === 0) {
      logger.info('[signalCache] No relevant signals to cache', { userId, signalCount: signalArray.length });
      return;
    }

    // Get signal definitions to map signal_name to signal_id
    const { data: signalDefs, error: defError } = await supabaseAdmin
      .from('signal_definitions')
      .select('id, signal_name')
      .in('signal_name', signalNames)
      .eq('deprecated', false);

    if (defError || !signalDefs || signalDefs.length === 0) {
      logger.warn('[signalCache] Failed to fetch signal definitions', { error: defError?.message });
      return;
    }

    const signalNameToId = new Map(signalDefs.map(sd => [sd.signal_name, sd.id]));

    // Calculate min-max for normalization
    const values = relevantSignals.map(s => s.aggregated_value);
    const minScore = Math.min(...values);
    const maxScore = Math.max(...values);
    const range = maxScore - minScore;

    // Prepare upsert data
    const upsertData = relevantSignals
      .map(signal => {
        const signalId = signalNameToId.get(signal.signal_name);
        if (!signalId) return null;

        // Normalize score (min-max normalization)
        const normalizedScore = range === 0 
          ? 0.5 // If all scores are the same, default to 0.5
          : (signal.aggregated_value - minScore) / range;

        return {
          user_id: userId,
          signal_id: signalId,
          raw_score: signal.aggregated_value,
          normalized_score: Math.max(0, Math.min(1, normalizedScore)), // Clamp to [0, 1]
          version: 1,
          last_updated: new Date().toISOString(),
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    if (upsertData.length === 0) {
      logger.warn('[signalCache] No valid signals to upsert after mapping', { userId });
      return;
    }

    // Upsert signals (insert or update if exists)
    const { error: upsertError } = await supabaseAdmin
      .from('user_signal_scores')
      .upsert(upsertData, {
        onConflict: 'user_id,signal_id,version',
        ignoreDuplicates: false,
      });

    if (upsertError) {
      logger.error('[signalCache] Failed to upsert signals', { 
        error: upsertError.message,
        userId,
        signalCount: upsertData.length 
      });
    } else {
      logger.info('[signalCache] Successfully cached signals', { 
        userId,
        signalCount: upsertData.length 
      });
    }
  } catch (error) {
    logger.error('[signalCache] Error caching signals', { 
      error: error instanceof Error ? error.message : String(error),
      userId 
    });
    // Don't throw - caching is non-critical, just log the error
  }
}
