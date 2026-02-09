/**
 * Unified AI Payload Builder
 * 
 * Builds a simplified payload from existing computed backend outputs.
 * 
 * RULES:
 * - NO recomputation
 * - NO AI calls
 * - NO DB writes
 * - ONLY read, map, format, compose
 */

import { supabaseAdmin } from '@/lib/supabase/admin';
import { PSYCH_INDEX_MAP, ACADEMIC_INDEX_MAP } from './config/indexNameMap';
import { formatCareerEnvironment } from './utils/formatCareerEnvironment';
import { UnifiedAIPayload } from './types';
import { AffinityOutput } from '../affinity/types';
import { logger } from '@/lib/utils/logger';

export interface BuildUnifiedAIPayloadParams {
  userId: string;
  branch: string;
  year: number;
  affinityOutput: AffinityOutput;
  affinityOutputs?: AffinityOutput[]; // New: Array of all affinity outputs (preferred)
}

/**
 * Build unified AI payload from existing computed sources
 * 
 * Sources:
 * - branch, year: from request context
 * - psychological_indices: from user_signal_indices table
 * - academic_indices: from user_academic_indices table (or user_signal_indices fallback)
 * - career_environment: from AffinityOutput.alignment_classification.alignment_band
 * 
 * If affinityOutputs array is provided, builds payloads for ALL environments.
 * Otherwise, falls back to single affinityOutput for backward compatibility.
 */
export async function buildUnifiedAIPayload(
  params: BuildUnifiedAIPayloadParams
): Promise<UnifiedAIPayload | UnifiedAIPayload[]> {
  const { userId, branch, year, affinityOutput, affinityOutputs } = params;

  if (!supabaseAdmin) {
    throw new Error('Supabase admin client not configured');
  }

  // Step 1: Fetch psychological indices from DB
  const { data: psychIndicesData, error: psychError } = await supabaseAdmin
    .from('user_signal_indices')
    .select('index_name, score')
    .eq('user_id', userId)
    .eq('version', 1)
    .in('index_name', Object.keys(PSYCH_INDEX_MAP));

  if (psychError) {
    throw new Error(`Failed to fetch psychological indices: ${psychError.message}`);
  }

  if (!psychIndicesData || psychIndicesData.length === 0) {
    throw new Error('No psychological indices found for user');
  }

  // Step 2: Map psychological indices to simplified names
  const psychological_indices: Record<string, number> = {};
  for (const row of psychIndicesData) {
    const dbIndexName = row.index_name;
    const simplifiedName = PSYCH_INDEX_MAP[dbIndexName];
    
    if (simplifiedName && row.score !== null && row.score !== undefined) {
      const score = Number(row.score);
      if (!isNaN(score) && score >= 0 && score <= 1) {
        psychological_indices[simplifiedName] = Math.max(0.0, Math.min(1.0, score));
      }
    }
  }

  // Step 3: Fetch academic indices from DB
  // Try user_academic_indices first
  const { data: academicIndicesData, error: academicError } = await supabaseAdmin
    .from('user_academic_indices')
    .select('index_name, score')
    .eq('user_id', userId)
    .eq('version', 1)
    .in('index_name', Object.keys(ACADEMIC_INDEX_MAP));

  let academicIndices: Array<{ index_name: string; score: number }> = [];

  if (!academicError && academicIndicesData && academicIndicesData.length > 0) {
    academicIndices = academicIndicesData;
  } else {
    // Fallback: Check user_signal_indices for academic indices
    const { data: fallbackData, error: fallbackError } = await supabaseAdmin
      .from('user_signal_indices')
      .select('index_name, score')
      .eq('user_id', userId)
      .eq('version', 1)
      .in('index_name', Object.keys(ACADEMIC_INDEX_MAP));

    if (!fallbackError && fallbackData && fallbackData.length > 0) {
      academicIndices = fallbackData;
    }
    // If both queries fail or return no data, academicIndices will remain empty
    // This will be caught in Step 5 verification and marked as insufficient_data
  }

  // Step 4: Map academic indices to simplified names
  const academic_indices: Record<string, number> = {};
  for (const row of academicIndices) {
    const dbIndexName = row.index_name;
    const simplifiedName = ACADEMIC_INDEX_MAP[dbIndexName];
    
    if (simplifiedName && row.score !== null && row.score !== undefined) {
      const score = Number(row.score);
      if (!isNaN(score) && score >= 0 && score <= 1) {
        academic_indices[simplifiedName] = Math.max(0.0, Math.min(1.0, score));
      }
    }
  }

  // Step 5: STRICT ACADEMIC INDEX VERIFICATION
  // System requirement: Academic indices must exist and be valid before AI explanation
  // AI must NEVER infer missing academic data
  let academic_data_status: 'insufficient_data' | undefined;
  
  // Check 1: At least 1 academic index must exist
  const academicIndexCount = Object.keys(academic_indices).length;
  if (academicIndexCount === 0) {
    logger.warn('[buildUnifiedAIPayload] No academic indices found - marking as insufficient_data');
    academic_data_status = 'insufficient_data';
  } else {
    // Check 2: All academic index values must be in range [0.0, 1.0]
    const invalidIndices: string[] = [];
    for (const [indexName, score] of Object.entries(academic_indices)) {
      if (typeof score !== 'number' || isNaN(score) || score < 0.0 || score > 1.0) {
        invalidIndices.push(indexName);
      }
    }
    
    if (invalidIndices.length > 0) {
      logger.warn(`[buildUnifiedAIPayload] Invalid academic index values found: ${invalidIndices.join(', ')} - marking as insufficient_data`);
      academic_data_status = 'insufficient_data';
    }
  }

  // Step 6: Validate required psychological indices (still required)
  const requiredPsychIndices = ['problem_solving', 'stress_resilience', 'learning_adaptability', 'decision_confidence'];
  const missingPsych = requiredPsychIndices.filter(name => !(name in psychological_indices));

  if (missingPsych.length > 0) {
    throw new Error(`Missing required psychological indices: ${missingPsych.join(', ')}`);
  }

  // Step 7: Handle multiple environments (FIX 1)
  // If affinityOutputs array is provided, build payloads for ALL environments
  if (affinityOutputs && affinityOutputs.length > 0) {
    const payloads: UnifiedAIPayload[] = [];
    
    for (const ao of affinityOutputs) {
      const alignmentBand = ao.alignment_classification.alignment_band;
      const career_environment = formatCareerEnvironment(alignmentBand);
      
      if (!career_environment) {
        logger.warn(`[buildUnifiedAIPayload] Invalid alignment band for environment ${ao.environment_id}: ${alignmentBand}`);
        continue; // Skip invalid environments
      }
      
      const payload: UnifiedAIPayload = {
        branch,
        year,
        psychological_indices,
        academic_indices, // May be empty if insufficient_data
        career_environment,
        ...(academic_data_status ? { academic_data_status } : {}), // Only include if insufficient_data
      };
      
      payloads.push(payload);
    }
    
    // Log all payloads
    logger.debug('[buildUnifiedAIPayload] Built payloads for all environments', {
      userId,
      branch,
      year,
      environmentCount: payloads.length,
      environments: payloads.map(p => p.career_environment),
      psychIndicesCount: Object.keys(psychological_indices).length,
      academicIndicesCount: Object.keys(academic_indices).length,
      academic_data_status: academic_data_status || 'complete',
    });
    
    return payloads;
  }
  
  // Fallback: Single environment (backward compatibility)
  const alignmentBand = affinityOutput.alignment_classification.alignment_band;
  const career_environment = formatCareerEnvironment(alignmentBand);

  if (!career_environment) {
    throw new Error('Career environment not available from affinity output');
  }

  // Step 8: Build and return single payload
  // If academic_data_status is "insufficient_data", academic_indices may be empty
  // but the payload structure is preserved for safe handling downstream
  const payload: UnifiedAIPayload = {
    branch,
    year,
    psychological_indices,
    academic_indices, // May be empty if insufficient_data
    career_environment,
    ...(academic_data_status ? { academic_data_status } : {}), // Only include if insufficient_data
  };

  // Log payload once (debug level)
  logger.debug('[buildUnifiedAIPayload] Payload built (single)', {
    userId,
    branch,
    year,
    psychIndicesCount: Object.keys(psychological_indices).length,
    academicIndicesCount: Object.keys(academic_indices).length,
    academic_data_status: academic_data_status || 'complete',
    career_environment,
  });

  return payload;
}




