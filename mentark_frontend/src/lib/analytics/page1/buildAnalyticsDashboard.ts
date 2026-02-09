/**
 * Page-1 Analytics Dashboard Builder
 * 
 * Builds a deterministic analytics payload from database indices.
 * NO business logic, NO recomputation - pure data transformation and rule application.
 */

import { supabaseAdmin } from '@/lib/supabase/admin';
import { INDEX_METADATA } from '../config/indexMetadata';
import { getReadinessLevel, SKILL_READINESS_THRESHOLDS } from '../config/skillReadinessThresholds';
import { getSupportingCognitiveIndices } from '../config/academicToCognitiveMapping';
import { getYearContext } from '../config/yearContext';
import { Page1AnalyticsPayload, IndexScore, AcademicSkill, SkillToImprove, YearContext } from '../types';
import { buildPsychologicalIndicesPayload } from '../buildPsychologicalIndicesPayload';
import { DB_TO_METADATA_INDEX_MAP } from '../config/dbToMetadataIndexMap';
import { computeIndicesFromUserSignals } from './computeIndicesFromSignals';
import { logger } from '@/lib/utils/logger';

/**
 * Fetch cognitive indices from database
 * If indices don't exist, attempts to compute them automatically
 */
async function fetchCognitiveIndices(userId: string): Promise<Record<string, number>> {
  if (!supabaseAdmin) {
    throw new Error('Supabase admin client not configured');
  }

  let { data: indices, error } = await supabaseAdmin
    .from('user_signal_indices')
    .select('index_name, score')
    .eq('user_id', userId)
    .eq('version', 1);

  if (error) {
    throw new Error(`Failed to fetch cognitive indices: ${error.message}`);
  }

  // If no indices found, try to compute them automatically
  if (!indices || indices.length === 0) {
    logger.info(`[buildAnalyticsDashboard] No cognitive indices found for user ${userId}, attempting to compute...`);
    
    // First check if user has signal scores (prerequisite for computing indices)
    const { data: signalScores, error: signalError } = await supabaseAdmin
      .from('user_signal_scores')
      .select('id')
      .eq('user_id', userId)
      .eq('version', 1)
      .limit(1);

    if (signalError) {
      throw new Error(`Failed to check signal scores: ${signalError.message}`);
    }

    if (!signalScores || signalScores.length === 0) {
      throw new Error('No signal scores found for user. Please complete the questions first.');
    }

    // Try to compute indices
    const { data: computeResult, error: computeError } = await supabaseAdmin.rpc(
      'compute_user_signal_indices',
      { p_user_id: userId }
    );

    if (computeError) {
      logger.error(`[buildAnalyticsDashboard] Failed to compute indices`, computeError);
      throw new Error(`Failed to compute cognitive indices: ${computeError.message}. Please ensure database migrations are up to date.`);
    }

    // Check the RPC result
    if (!computeResult || (typeof computeResult === 'object' && computeResult.success === false)) {
      const errorMsg = typeof computeResult === 'object' ? computeResult.error : 'Unknown error';
      logger.error(`[buildAnalyticsDashboard] RPC function returned failure`, new Error('RPC failure'), { computeResult });
      throw new Error(`Failed to compute cognitive indices: ${errorMsg}`);
    }

    const resultCount = typeof computeResult === 'object' && computeResult.count !== undefined 
      ? computeResult.count 
      : null;
    
    logger.info(`[buildAnalyticsDashboard] Indices computation result`, { 
      success: typeof computeResult === 'object' ? computeResult.success : true,
      count: resultCount,
      userId 
    });

    // If count is 0, check if user only has academic signals (valid for Commerce/B.Pharm users)
    if (resultCount === 0) {
      // Check what signals the user actually has
      const { data: userSignals, error: signalsError } = await supabaseAdmin
        .from('user_signal_scores')
        .select('signal_id, normalized_score')
        .eq('user_id', userId)
        .eq('version', 1);

      if (signalsError) {
        logger.error(`[buildAnalyticsDashboard] Failed to check signal domains`, signalsError);
        // Continue with empty indices rather than failing
        logger.info(`[buildAnalyticsDashboard] Returning empty cognitive indices due to signal check error.`);
        return {};
      }

      const signalCount = userSignals?.length || 0;

      if (signalCount === 0) {
        // No signals at all - this is an error
        throw new Error(
          `No signal scores found for user. Please ensure the user has completed the graduate analytics questions.`
        );
      }

      // Check signal domains and names by querying signal_definitions
      const signalIds = userSignals.map((s: any) => s.signal_id);
      const { data: signalDefs, error: defsError } = await supabaseAdmin
        .from('signal_definitions')
        .select('id, domain, signal_name')
        .in('id', signalIds)
        .eq('deprecated', false);

      if (!defsError && signalDefs) {
        // Check if user has B.Pharm signals
        const hasBPharmSignals = signalDefs.some((def: any) => 
          def.signal_name && def.signal_name.startsWith('bpharm_')
        );
        
        if (hasBPharmSignals) {
          // B.Pharm users: Compute indices from their signals instead of returning empty
          logger.info(`[buildAnalyticsDashboard] User has B.Pharm signals. Computing cognitive indices from signals...`);
          try {
            // Note: academicYear is not available in fetchCognitiveIndices, so we pass undefined
            // The mapping will use fallback generic mappings
            const computedIndices = await computeIndicesFromUserSignals(userId);
            return computedIndices.cognitive;
          } catch (error) {
            logger.error(`[buildAnalyticsDashboard] Failed to compute indices from signals`, error);
            return {};
          }
        }

        // Check if all signals are academic
        const allAcademic = signalDefs.every((def: any) => def.domain === 'academic');
        
        if (allAcademic && signalCount > 0) {
          // This is valid - Commerce users only have academic signals, not cognitive signals
          logger.info(`[buildAnalyticsDashboard] User has ${signalCount} academic signals only (no cognitive signals). This is expected for Commerce users. Returning empty cognitive indices.`);
          return {};
        }
      }

      // If user has signals but no cognitive indices could be computed, log warning but continue
      // This allows the analytics dashboard to still work with just academic indices
      logger.warn(`[buildAnalyticsDashboard] User has ${signalCount} signal scores, but no cognitive indices could be computed. This may indicate missing cognitive signal mappings. Returning empty cognitive indices to allow analytics to continue.`);
      return {};
    }

    // Fetch indices again after computation
    const { data: newIndices, error: fetchError } = await supabaseAdmin
      .from('user_signal_indices')
      .select('index_name, score')
      .eq('user_id', userId)
      .eq('version', 1);

    if (fetchError) {
      throw new Error(`Failed to fetch computed indices: ${fetchError.message}`);
    }

    if (!newIndices || newIndices.length === 0) {
      // This shouldn't happen if resultCount > 0, but handle it anyway
      logger.error(`[buildAnalyticsDashboard] RPC reported ${resultCount} indices, but fetch returned 0. Possible timing or transaction issue.`);
      throw new Error(
        `Indices computation reported ${resultCount} indices, but they could not be retrieved. ` +
        `This may indicate a database transaction issue. Please try again.`
      );
    }

    logger.info(`[buildAnalyticsDashboard] Successfully fetched ${newIndices.length} cognitive indices after computation.`);

    indices = newIndices;
  }

  // Map DB index names to INDEX_METADATA keys
  const cognitiveIndices: Record<string, number> = {};
  for (const row of indices) {
    if (row.index_name && !row.index_name.startsWith('academic_')) {
      // Map DB format to INDEX_METADATA key format
      const metadataKey = DB_TO_METADATA_INDEX_MAP[row.index_name] || row.index_name;
      
      // Only include if it exists in INDEX_METADATA and is not academic
      if (INDEX_METADATA[metadataKey] && !metadataKey.startsWith('academic_')) {
        const score = Number(row.score);
        if (!isNaN(score) && score >= 0 && score <= 1) {
          // Use metadata key (snake_case) as the key, not DB name
          cognitiveIndices[metadataKey] = Math.max(0.0, Math.min(1.0, score));
        }
      }
    }
  }

  return cognitiveIndices;
}

/**
 * Fetch psychological indices from database (for psychological_indices payload)
 */
async function fetchPsychologicalIndicesRows(userId: string): Promise<Array<{ index_name: string; score: number }>> {
  if (!supabaseAdmin) {
    throw new Error('Supabase admin client not configured');
  }

  const { data: indices, error } = await supabaseAdmin
    .from('user_signal_indices')
    .select('index_name, score')
    .eq('user_id', userId)
    .eq('version', 1);

  if (error) {
    throw new Error(`Failed to fetch psychological indices: ${error.message}`);
  }

  if (!indices || indices.length === 0) {
    return [];
  }

  // Return all indices (exclude academic indices by checking they don't start with "academic_")
  return indices.filter(row => 
    row.index_name && 
    !row.index_name.startsWith('academic_')
  );
}

/**
 * Fetch academic indices from database
 */
async function fetchAcademicIndices(userId: string, academicYear?: number): Promise<Record<string, number>> {
  if (!supabaseAdmin) {
    throw new Error('Supabase admin client not configured');
  }

  // Try user_academic_indices first (per documentation)
  const { data: academicIndices, error: academicError } = await supabaseAdmin
    .from('user_academic_indices')
    .select('index_name, score')
    .eq('user_id', userId)
    .eq('version', 1);

  if (!academicError && academicIndices && academicIndices.length > 0) {
    const result: Record<string, number> = {};
    for (const row of academicIndices) {
      if (row.index_name && row.score !== null && row.score !== undefined) {
        const score = Number(row.score);
        if (!isNaN(score) && score >= 0 && score <= 1) {
          result[row.index_name] = Math.max(0.0, Math.min(1.0, score));
        }
      }
    }
    return result;
  }

  // Fallback: Check user_signal_indices for academic indices
  let { data: allIndices, error: indicesError } = await supabaseAdmin
    .from('user_signal_indices')
    .select('index_name, score')
    .eq('user_id', userId)
    .eq('version', 1);

  if (indicesError) {
    throw new Error(`Failed to fetch academic indices: ${indicesError.message}`);
  }

  // Check if there are any academic indices in the fallback table
  // Include both generic academic indices and BA stream-specific indices
  const academicIndicesInFallback = allIndices?.filter(row => 
    row.index_name && (
      row.index_name.startsWith('academic_') ||
      row.index_name.startsWith('ba_pol_') ||
      row.index_name.startsWith('ba_soc_') ||
      row.index_name.startsWith('ba_psy_')
    )
  ) || [];

  // If no academic indices found in either table, try to compute them
  if (academicIndicesInFallback.length === 0) {
    logger.info(`[buildAnalyticsDashboard] No academic indices found for user ${userId}, checking if computation is needed...`);
    
    // Check if user has signal scores
    const { data: signalScores, error: signalError } = await supabaseAdmin
      .from('user_signal_scores')
      .select('id')
      .eq('user_id', userId)
      .eq('version', 1)
      .limit(1);

    if (signalError) {
      throw new Error(`Failed to check signal scores: ${signalError.message}`);
    }

    if (!signalScores || signalScores.length === 0) {
      throw new Error('No signal scores found for user. Please complete the questions first.');
    }

    // Before auto-computing, check if user has BA stream indices in user_academic_indices table
    // This prevents calling the wrong function for BA stream users
    const { data: existingBAIndices } = await supabaseAdmin
      .from('user_academic_indices')
      .select('index_name')
      .eq('user_id', userId)
      .eq('version', 1)
      .or('index_name.like.ba_pol_%,index_name.like.ba_soc_%,index_name.like.ba_psy_%')
      .limit(1);

    if (existingBAIndices && existingBAIndices.length > 0) {
      // User has BA stream indices - don't auto-compute with generic function
      // BA stream indices should be computed via execute route with stream parameter
      logger.info(`[buildAnalyticsDashboard] BA stream indices detected (${existingBAIndices[0].index_name}). Skipping auto-compute.`);
      // Return empty result - BA stream indices should already be in user_academic_indices
      const { data: baIndices } = await supabaseAdmin
        .from('user_academic_indices')
        .select('index_name, score')
        .eq('user_id', userId)
        .eq('version', 1);
      
      if (baIndices && baIndices.length > 0) {
        const result: Record<string, number> = {};
        for (const row of baIndices) {
          if (row.index_name && row.score !== null && row.score !== undefined) {
            const score = Number(row.score);
            if (!isNaN(score) && score >= 0 && score <= 1) {
              const metadataKey = DB_TO_METADATA_INDEX_MAP[row.index_name] || row.index_name;
              if (INDEX_METADATA[metadataKey]) {
                result[metadataKey] = Math.max(0.0, Math.min(1.0, score));
              }
            }
          }
        }
        return result;
      }
      return {};
    }

    // Try to compute academic indices using the dedicated function (for non-BA streams)
    const { data: computeResult, error: computeError } = await supabaseAdmin.rpc(
      'compute_user_academic_indices',
      { p_user_id: userId }
    );

    if (computeError) {
      logger.error(`[buildAnalyticsDashboard] Failed to compute indices`, computeError);
      throw new Error(`Failed to compute academic indices: ${computeError.message}. Please ensure database migrations are up to date.`);
    }

    // Check the RPC result
    if (!computeResult || (typeof computeResult === 'object' && computeResult.success === false)) {
      const errorMsg = typeof computeResult === 'object' ? computeResult.error : 'Unknown error';
      logger.error(`[buildAnalyticsDashboard] RPC function returned failure`, new Error('RPC failure'), { computeResult });
      throw new Error(`Failed to compute academic indices: ${errorMsg}`);
    }

    const resultCount = typeof computeResult === 'object' && computeResult.count !== undefined 
      ? computeResult.count 
      : null;
    
    logger.info(`[buildAnalyticsDashboard] Academic indices computation result`, { 
      success: typeof computeResult === 'object' ? computeResult.success : true,
      count: resultCount,
      userId 
    });

    // If count is 0, it means no indices could be computed
    if (resultCount === 0) {
      const { data: userSignals, error: signalsError } = await supabaseAdmin
        .from('user_signal_scores')
        .select('signal_id, normalized_score')
        .eq('user_id', userId)
        .eq('version', 1)
        .limit(20);

      const signalCount = userSignals?.length || 0;
      
      // Check if user has B.Pharm or other stream-specific signals
      const signalIds = userSignals?.map((s: any) => s.signal_id) || [];
      const { data: signalDefs } = await supabaseAdmin
        .from('signal_definitions')
        .select('signal_name')
        .in('id', signalIds)
        .eq('deprecated', false)
        .limit(10);

      const hasBPharmSignals = signalDefs?.some((def: any) => 
        def.signal_name && def.signal_name.startsWith('bpharm_')
      ) || false;

      if (hasBPharmSignals) {
        // B.Pharm users: Compute indices from their signals instead of returning empty
        logger.info(`[buildAnalyticsDashboard] User has B.Pharm signals. Computing academic indices from signals...`);
        try {
          // Use academicYear parameter for year-specific mappings
          const computedIndices = await computeIndicesFromUserSignals(userId, academicYear);
          // Map to INDEX_METADATA keys
          const result: Record<string, number> = {};
          for (const [indexName, score] of Object.entries(computedIndices.academic)) {
            const metadataKey = DB_TO_METADATA_INDEX_MAP[indexName] || indexName;
            if (INDEX_METADATA[metadataKey]) {
              result[metadataKey] = Math.max(0.0, Math.min(1.0, score));
            }
          }
          return result;
        } catch (error) {
          logger.error(`[buildAnalyticsDashboard] Failed to compute academic indices from signals`, error);
          return {};
        }
      }

      logger.error(`[buildAnalyticsDashboard] No academic indices computed. User has ${signalCount} signal scores.`);
      
      // For other cases, return empty instead of throwing - allows dashboard to render with empty academic indices
      logger.warn(`[buildAnalyticsDashboard] Returning empty academic indices. User may need to use a stream-specific analytics route.`);
      return {};
    }

    // Fetch academic indices again after computation (from user_academic_indices table)
    const { data: newAcademicIndices, error: newIndicesError } = await supabaseAdmin
      .from('user_academic_indices')
      .select('index_name, score')
      .eq('user_id', userId)
      .eq('version', 1);

    if (newIndicesError) {
      throw new Error(`Failed to fetch computed academic indices: ${newIndicesError.message}`);
    }

    if (!newAcademicIndices || newAcademicIndices.length === 0) {
      logger.error(`[buildAnalyticsDashboard] RPC reported ${resultCount} indices, but fetch returned 0. Possible timing or transaction issue.`);
      throw new Error(
        `Indices computation reported ${resultCount} indices, but they could not be retrieved. ` +
        `This may indicate a database transaction issue. Please try again.`
      );
    }

    logger.info(`[buildAnalyticsDashboard] Successfully fetched ${newAcademicIndices.length} academic indices after computation.`);

    // Convert to the format expected by the rest of the function
    const result: Record<string, number> = {};
    for (const row of newAcademicIndices) {
      if (row.index_name && row.score !== null && row.score !== undefined) {
        const score = Number(row.score);
        if (!isNaN(score) && score >= 0 && score <= 1) {
          // Map DB format to INDEX_METADATA key format
          const metadataKey = DB_TO_METADATA_INDEX_MAP[row.index_name] || row.index_name;
          if (INDEX_METADATA[metadataKey]) {
            result[metadataKey] = Math.max(0.0, Math.min(1.0, score));
          }
        }
      }
    }
    return result;
  }

  // Map DB index names to INDEX_METADATA keys
  const result: Record<string, number> = {};
  if (!allIndices) {
    return result;
  }
  for (const row of allIndices) {
    if (row.index_name && row.index_name.startsWith('academic_')) {
      // Map DB format to INDEX_METADATA key format
      const metadataKey = DB_TO_METADATA_INDEX_MAP[row.index_name] || row.index_name;
      
      // Only include if it exists in INDEX_METADATA
      if (INDEX_METADATA[metadataKey]) {
        const score = Number(row.score);
        if (!isNaN(score) && score >= 0 && score <= 1) {
          // Use metadata key as the key
          result[metadataKey] = Math.max(0.0, Math.min(1.0, score));
        }
      }
    }
  }

  return result;
}

/**
 * Build cognitive profile overview
 */
function buildCognitiveOverview(cognitiveIndices: Record<string, number>): IndexScore[] {
  const indices: IndexScore[] = [];

  for (const [indexName, score] of Object.entries(cognitiveIndices)) {
    const metadata = INDEX_METADATA[indexName];
    if (metadata) {
      indices.push({
        name: indexName,
        score,
        label: metadata.label,
        description: metadata.description,
        tooltip: metadata.tooltip,
      });
    }
  }

  // Sort by score descending
  return indices.sort((a, b) => b.score - a.score);
}

/**
 * Build academic skill readiness
 */
function buildAcademicReadiness(academicIndices: Record<string, number>): AcademicSkill[] {
  const skills: AcademicSkill[] = [];

  for (const [indexName, score] of Object.entries(academicIndices)) {
    // Check if this is a BA stream-specific index
    const metadata = INDEX_METADATA[indexName];
    if (metadata) {
      const readinessLevel = getReadinessLevel(score);
      skills.push({
        name: indexName,
        score,
        readinessLevel,
        description: metadata.description,
        tooltip: metadata.tooltip,
      });
    } else {
      // If no metadata found, try to format the name for display
      // This handles cases where metadata might be missing
      const formattedName = indexName
        .replace(/^ba_(pol|soc|psy)_/, '') // Remove BA stream prefix
        .replace(/_/g, ' ')
        .replace(/\b\w/g, l => l.toUpperCase());
      
      const readinessLevel = getReadinessLevel(score);
      skills.push({
        name: indexName,
        score,
        readinessLevel,
        description: `Academic capability indicator: ${formattedName}`,
        tooltip: `Measures ${formattedName.toLowerCase()} in academic context`,
      });
    }
  }

  // Sort by readiness level, then by score
  const order = { beginner: 0, working: 1, strong: 2 };
  return skills.sort((a, b) => {
    if (order[a.readinessLevel] !== order[b.readinessLevel]) {
      return order[a.readinessLevel] - order[b.readinessLevel];
    }
    return b.score - a.score;
  });
}

/**
 * Compute skills to improve (rule-based)
 * 
 * A skill is flagged ONLY IF:
 * - Academic readiness = beginner OR working
 * - AND at least one mapped cognitive index ≥ strong (0.7)
 */
function computeSkillsToImprove(
  academicIndices: Record<string, number>,
  cognitiveIndices: Record<string, number>
): SkillToImprove[] {
  const skillsToImprove: SkillToImprove[] = [];

  for (const [academicIndexName, academicScore] of Object.entries(academicIndices)) {
    const readinessLevel = getReadinessLevel(academicScore);
    
    // Only flag if academic skill is beginner or working
    if (readinessLevel === 'beginner' || readinessLevel === 'working') {
      const supportingCognitiveIndices = getSupportingCognitiveIndices(academicIndexName);
      const strongSupportingIndices: string[] = [];

      for (const cognitiveIndexName of supportingCognitiveIndices) {
        const cognitiveScore = cognitiveIndices[cognitiveIndexName];
        if (cognitiveScore !== undefined && cognitiveScore >= SKILL_READINESS_THRESHOLDS.strong.min) {
          strongSupportingIndices.push(cognitiveIndexName);
        }
      }

      // If at least one supporting cognitive index is strong, flag for improvement
      if (strongSupportingIndices.length > 0) {
        const metadata = INDEX_METADATA[academicIndexName];
        skillsToImprove.push({
          academicSkill: academicIndexName,
          reason: "Cognitive strength present but academic readiness lagging",
          supportingCognitiveIndices: strongSupportingIndices,
        });
      }
    }
  }

  return skillsToImprove;
}

/**
 * Apply year-specific presentation logic
 */
function applyYearContext(
  payload: Page1AnalyticsPayload,
  year: 1 | 2 | 3 | 4
): Page1AnalyticsPayload {
  const yearConfig = getYearContext(year);
  
  // Update year context in payload
  payload.yearContext = {
    year: yearConfig.year,
    emphasis: yearConfig.emphasis,
    focusAreas: yearConfig.focusAreas,
  };

  // Reorder cognitive indices based on year priority
  if (yearConfig.priorityIndices && yearConfig.priorityIndices.length > 0) {
    const prioritySet = new Set(yearConfig.priorityIndices);
    payload.cognitiveOverview.indices.sort((a, b) => {
      const aPriority = prioritySet.has(a.name);
      const bPriority = prioritySet.has(b.name);
      if (aPriority && !bPriority) return -1;
      if (!aPriority && bPriority) return 1;
      return b.score - a.score; // Within same priority, sort by score
    });
  }

  // Reorder academic skills based on year priority
  if (yearConfig.priorityIndices && yearConfig.priorityIndices.length > 0) {
    const prioritySet = new Set(yearConfig.priorityIndices);
    payload.academicReadiness.skills.sort((a, b) => {
      const aPriority = prioritySet.has(a.name);
      const bPriority = prioritySet.has(b.name);
      if (aPriority && !bPriority) return -1;
      if (!aPriority && bPriority) return 1;
      const order = { beginner: 0, working: 1, strong: 2 };
      if (order[a.readinessLevel] !== order[b.readinessLevel]) {
        return order[a.readinessLevel] - order[b.readinessLevel];
      }
      return b.score - a.score;
    });
  }

  return payload;
}

/**
 * Build Page-1 Analytics Dashboard payload
 */
export async function buildPage1AnalyticsDashboard(
  userId: string,
  academicYear: 1 | 2 | 3 | 4
): Promise<Page1AnalyticsPayload> {
  // Step 1: Fetch data from DB
  const cognitiveIndices = await fetchCognitiveIndices(userId);
  const academicIndices = await fetchAcademicIndices(userId, academicYear);
  
  // Step 1a: Fetch psychological indices rows and build payload with simplified keys
  const psychologicalIndicesRows = await fetchPsychologicalIndicesRows(userId);
  const psychologicalIndicesPayload = buildPsychologicalIndicesPayload(psychologicalIndicesRows);

  // Step 2: Build cognitive profile overview
  const cognitiveOverview = {
    indices: buildCognitiveOverview(cognitiveIndices),
  };

  // Step 3: Build academic skill readiness
  const academicReadiness = {
    skills: buildAcademicReadiness(academicIndices),
  };

  // Step 4: Compute skills to improve (rule-based)
  const skillsToImprove = computeSkillsToImprove(academicIndices, cognitiveIndices);

  // Step 5: Build initial payload
  const payload: Page1AnalyticsPayload = {
    cognitiveOverview,
    academicReadiness,
    skillsToImprove,
    yearContext: {
      year: academicYear,
      emphasis: '', // Will be set by applyYearContext
    },
    metadata: {
      generatedAt: new Date().toISOString(),
      userId,
      dataVersion: '1.0.0',
    },
    // Add psychological_indices with simplified keys
    psychological_indices: psychologicalIndicesPayload.psychological_indices,
  };

  // Step 6: Apply year-specific presentation logic
  return applyYearContext(payload, academicYear);
}

