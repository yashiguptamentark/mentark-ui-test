/**
 * DB COGNITIVE MAP BUILDER
 * 
 * Converts database signal scores and indices into CognitiveMap.
 * 
 * CRITICAL: This file contains ZERO logic - only mapping.
 * All computation happens in PostgreSQL functions.
 */

import { CognitiveMap } from './types';
import { supabaseAdmin } from '../supabase/admin';

/**
 * Build CognitiveMap from database signals and indices
 * 
 * Reads from:
 * - user_signal_scores (normalized signals)
 * - user_signal_indices (10 capability indices)
 * 
 * Returns CognitiveMap with:
 * - signals: Record<signal_name, normalized_score>
 * - indices: Record<index_name, score>
 * - metadata: source, generated_at, version
 */
export async function buildCognitiveMapFromDB(userId: string): Promise<CognitiveMap> {
  if (!supabaseAdmin) {
    throw new Error('Supabase admin client not configured');
  }

  // Read normalized signal scores with signal names
  const { data: signalScores, error: signalsError } = await supabaseAdmin
    .from('user_signal_scores')
    .select(`
      normalized_score,
      signal_id,
      signal_definitions!user_signal_scores_signal_id_fkey(
        signal_name
      )
    `)
    .eq('user_id', userId)
    .eq('version', 1);

  if (signalsError) {
    throw new Error(`Failed to read signal scores: ${signalsError.message}`);
  }

  // Read capability indices
  const { data: indices, error: indicesError } = await supabaseAdmin
    .from('user_signal_indices')
    .select('index_name, score')
    .eq('user_id', userId)
    .eq('version', 1);

  if (indicesError) {
    throw new Error(`Failed to read signal indices: ${indicesError.message}`);
  }

  // Build signals map: signal_name -> normalized_score
  const signals: Record<string, number> = {};
  if (signalScores) {
    for (const row of signalScores) {
      // Handle both array and object formats from Supabase join
      const signalDef = Array.isArray(row.signal_definitions) 
        ? row.signal_definitions[0] 
        : row.signal_definitions;
      const signalName = signalDef?.signal_name;
      const normalizedScore = row.normalized_score;
      
      if (signalName && normalizedScore !== null && normalizedScore !== undefined) {
        // Ensure score is in [0.0, 1.0] range
        signals[signalName] = Math.max(0.0, Math.min(1.0, Number(normalizedScore)));
      }
    }
  }

  // Build indices map: index_name -> score
  const indicesMap: Record<string, number> = {};
  if (indices) {
    for (const row of indices) {
      if (row.index_name && row.score !== null && row.score !== undefined) {
        // Ensure score is in [0.0, 1.0] range
        indicesMap[row.index_name] = Math.max(0.0, Math.min(1.0, Number(row.score)));
      }
    }
  }

  // Determine source type
  const hasSignals = Object.keys(signals).length > 0;
  const hasIndices = Object.keys(indicesMap).length > 0;
  
  let source: 'signal_scores' | 'signal_indices' | 'hybrid';
  if (hasSignals && hasIndices) {
    source = 'hybrid';
  } else if (hasIndices) {
    source = 'signal_indices';
  } else {
    source = 'signal_scores';
  }

  // Build CognitiveMap
  const cognitiveMap: CognitiveMap = {
    version: '1.0.0',
    signals,
    indices: hasIndices ? indicesMap : undefined,
    metadata: {
      generated_at: new Date().toISOString(),
      source,
    },
  };

  return cognitiveMap;
}

