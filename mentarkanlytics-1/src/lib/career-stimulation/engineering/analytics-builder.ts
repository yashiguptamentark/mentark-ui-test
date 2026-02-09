/**
 * Engineering Analytics Builder
 * 
 * Builds EngineeringAnalytics from database signals and indices
 */

import { supabaseAdmin } from '@/lib/supabase/admin';
import { EngineeringAnalytics, EngineeringSignals } from './types';
import { logger } from '@/lib/utils/logger';

/**
 * Build engineering analytics from database
 */
export async function buildEngineeringAnalytics(
  userId: string,
  branch: 'CSE' | 'Electrical' | 'Electronics' | 'Mechanical',
  year: number
): Promise<{ analytics: EngineeringAnalytics; signals: EngineeringSignals }> {
  if (!supabaseAdmin) {
    throw new Error('Supabase admin client not configured');
  }

  // Fetch cognitive indices
  const { data: cognitiveIndicesData, error: cognitiveError } = await supabaseAdmin
    .from('user_signal_indices')
    .select('index_name, score')
    .eq('user_id', userId)
    .eq('version', 1)
    .in('index_name', [
      'cognitive_structuring_index',
      'exploratory_thinking_index',
      'problem_solving_index',
      'pattern_recognition_index',
      'abstract_reasoning_index',
      'analytical_thinking_index',
      'decision_confidence_index'
    ]);

  if (cognitiveError) {
    throw new Error(`Failed to fetch cognitive indices: ${cognitiveError.message}`);
  }

  // Fetch academic indices
  const { data: academicIndicesData, error: academicError } = await supabaseAdmin
    .from('user_academic_indices')
    .select('index_name, score')
    .eq('user_id', userId)
    .eq('version', 1)
    .in('index_name', [
      'academic_conceptual_readiness_index',
      'academic_problem_solving_readiness_index',
      'academic_practical_application_index',
      'academic_learning_stability_index',
      'academic_feedback_adaptability_index'
    ]);

  if (academicError) {
    throw new Error(`Failed to fetch academic indices: ${academicError.message}`);
  }

  // Build cognitive indices object
  const cognitiveIndices: EngineeringAnalytics['cognitive_indices'] = {
    cognitive_structuring_index: 0.5,
    exploratory_thinking_index: 0.5,
    problem_solving_index: 0.5,
    pattern_recognition_index: 0.5,
    abstract_reasoning_index: 0.5,
    analytical_thinking_index: 0.5,
    decision_confidence_index: 0.5,
  };

  for (const row of cognitiveIndicesData || []) {
    const indexName = row.index_name as keyof typeof cognitiveIndices;
    if (indexName in cognitiveIndices) {
      const score = Number(row.score);
      if (!isNaN(score) && score >= 0 && score <= 1) {
        cognitiveIndices[indexName] = score;
      }
    }
  }

  // Build academic indices object
  const academicIndices: EngineeringAnalytics['academic_indices'] = {
    academic_conceptual_readiness_index: 0.5,
    academic_problem_solving_readiness_index: 0.5,
    academic_practical_application_index: 0.5,
    academic_learning_stability_index: 0.5,
    academic_feedback_adaptability_index: 0.5,
  };

  for (const row of academicIndicesData || []) {
    const indexName = row.index_name as keyof typeof academicIndices;
    if (indexName in academicIndices) {
      const score = Number(row.score);
      if (!isNaN(score) && score >= 0 && score <= 1) {
        academicIndices[indexName] = score;
      }
    }
  }

  // Fetch subject scores (if available)
  let subjectScores: EngineeringAnalytics['subject_scores'] = undefined;
  try {
    const { data: subjectData } = await supabaseAdmin
      .from('user_subject_scores')
      .select('subject_name, score, readiness_level')
      .eq('user_id', userId)
      .eq('branch', branch)
      .eq('academic_year', year);

    if (subjectData && subjectData.length > 0) {
      subjectScores = subjectData.map(row => ({
        subject_name: row.subject_name,
        score: Number(row.score) || 0,
        readiness_level: (row.readiness_level as 'beginner' | 'working' | 'strong') || 'beginner'
      }));
    }
  } catch (error) {
    // Subject scores are optional
    logger.warn('[buildEngineeringAnalytics] Could not fetch subject scores', { error: error instanceof Error ? error.message : String(error) });
  }

  // Build insight cards from indices
  const insightCards: EngineeringAnalytics['insight_cards'] = [
    {
      card_id: 'problem_solving_readiness',
      score: academicIndices.academic_problem_solving_readiness_index,
      band: scoreToBand(academicIndices.academic_problem_solving_readiness_index),
      description: 'Problem-solving readiness'
    },
    {
      card_id: 'conceptual_readiness',
      score: academicIndices.academic_conceptual_readiness_index,
      band: scoreToBand(academicIndices.academic_conceptual_readiness_index),
      description: 'Conceptual understanding readiness'
    },
    {
      card_id: 'practical_application',
      score: academicIndices.academic_practical_application_index,
      band: scoreToBand(academicIndices.academic_practical_application_index),
      description: 'Practical application ability'
    },
    {
      card_id: 'analytical_thinking',
      score: cognitiveIndices.analytical_thinking_index,
      band: scoreToBand(cognitiveIndices.analytical_thinking_index),
      description: 'Analytical thinking capability'
    },
    {
      card_id: 'exploratory_thinking',
      score: cognitiveIndices.exploratory_thinking_index,
      band: scoreToBand(cognitiveIndices.exploratory_thinking_index),
      description: 'Exploratory thinking style'
    },
    {
      card_id: 'decision_confidence',
      score: cognitiveIndices.decision_confidence_index,
      band: scoreToBand(cognitiveIndices.decision_confidence_index),
      description: 'Decision-making confidence'
    },
  ];

  // Build signals object (combine indices)
  const signals: EngineeringSignals = {
    ...cognitiveIndices,
    ...academicIndices,
  };

  // Build analytics object
  const analytics: EngineeringAnalytics = {
    user_id: userId,
    branch,
    year,
    cognitive_indices: cognitiveIndices,
    academic_indices: academicIndices,
    subject_scores: subjectScores,
    insight_cards: insightCards,
    top_clusters: [], // Will be populated from career clusters if available
  };

  return { analytics, signals };
}

/**
 * Convert score to band
 */
function scoreToBand(score: number): 'high' | 'medium' | 'low' {
  if (score >= 0.67) return 'high';
  if (score >= 0.33) return 'medium';
  return 'low';
}

