/**
 * Subject Score Calculator
 * 
 * Calculates subject scores by combining:
 * 1. Academic indices (e.g., problem_solving_readiness_index)
 * 2. Subject-specific question responses (if available)
 * 
 * Formula: 
 * subject_score = (academic_index_score * index_weight) + (question_scores * question_weight)
 */

import { SubjectIndexMapping, getSubjectIndexMapping } from './subjectIndexMapping';
import { getReadinessLevel } from './academicWeights';
import { getQuestionMappingsForSubject, getQuestionMappingsForSubjectSync } from './questionMapping';
import { Branch } from './branchSubjects';
import { logger } from '@/lib/utils/logger';
import { validateQuestionResponses } from './questionResponseValidator';

export interface SubjectScoreInput {
  subjectId: string;
  academicIndices: Record<string, number>;
  questionResponses?: Record<string, string>; // question_id -> response
  branch: Branch;
}

export interface CalculatedSubjectScore {
  subjectId: string;
  score: number; // 0-100
  readinessLevel: 'beginner' | 'working' | 'strong';
  indexScore: number; // Score from academic indices (0-100)
  questionScore?: number; // Score from questions (0-100, if questions available)
  components: {
    primaryIndex: string;
    primaryScore: number;
    secondaryScores?: Array<{ index: string; score: number }>;
    questionScore?: number;
  };
}

/**
 * Calculate score for a single subject (async version with database support)
 * 
 * @param input - Subject score input parameters
 * @returns Calculated subject score
 */
export async function calculateSubjectScore(input: SubjectScoreInput): Promise<CalculatedSubjectScore> {
  const mapping = getSubjectIndexMapping(input.subjectId);
  
  if (!mapping) {
    // Fallback: use generic calculation
    return calculateGenericSubjectScore(input);
  }
  
  const weights = mapping.weights || { primary: 0.6, secondary: 0.2, questions: 0.3 };
  
  // 1. Calculate index-based score
  const primaryIndexScore = (input.academicIndices[mapping.primaryIndex] || 0) * 100;
  
  let secondaryScore = 0;
  if (mapping.secondaryIndices && mapping.secondaryIndices.length > 0) {
    const secondarySum = mapping.secondaryIndices.reduce((sum, index) => {
      return sum + (input.academicIndices[index] || 0);
    }, 0);
    secondaryScore = (secondarySum / mapping.secondaryIndices.length) * 100;
  }
  
  // Combine index scores
  const indexScore = 
    (primaryIndexScore * weights.primary) +
    (secondaryScore * (weights.secondary || 0));
  
  // 2. Calculate question-based score (if questions available)
  let questionScore: number | undefined;
  if (input.questionResponses && Object.keys(input.questionResponses).length > 0) {
    // Validate responses first
    const validation = await validateQuestionResponses(input.questionResponses, input.branch);
    
    if (validation.valid || Object.keys(validation.validResponses).length > 0) {
      // Use validated responses for scoring
      questionScore = await calculateQuestionScore(
        input.subjectId,
        validation.validResponses,
        input.branch
      );
      
      // Log warnings if any
      if (validation.warnings.length > 0) {
        logger.debug('[subjectScoreCalculator] Response validation warnings', {
          subjectId: input.subjectId,
          warnings: validation.warnings,
        });
      }
      
      // If questionScore is undefined, it means we should use index-based score only
      // This is expected behavior when mappings/responses are missing
    } else {
      logger.warn('[subjectScoreCalculator] No valid question responses, will use index-based score only', {
        subjectId: input.subjectId,
        branch: input.branch,
        invalidCount: validation.invalidQuestionIds.length,
      });
    }
  }
  
  // 3. Combine index and question scores
  let finalScore: number;
  if (questionScore !== undefined) {
    // Normalize weights so they sum to 1.0
    const indexWeightTotal = weights.primary + (weights.secondary || 0);
    const normalizedIndexWeight = indexWeightTotal / (indexWeightTotal + weights.questions);
    const normalizedQuestionWeight = weights.questions / (indexWeightTotal + weights.questions);
    
    finalScore = (indexScore * normalizedIndexWeight) + (questionScore * normalizedQuestionWeight);
  } else {
    // Only index-based score (scale to 100)
    finalScore = indexScore / (weights.primary + (weights.secondary || 0));
  }
  
  // Ensure score is in [0, 100] range
  finalScore = Math.max(0, Math.min(100, finalScore));
  
  const readinessLevel = getReadinessLevel(finalScore / 100);
  
  return {
    subjectId: input.subjectId,
    score: Math.round(finalScore * 10) / 10,
    readinessLevel,
    indexScore: Math.round(indexScore * 10) / 10,
    questionScore: questionScore ? Math.round(questionScore * 10) / 10 : undefined,
    components: {
      primaryIndex: mapping.primaryIndex,
      primaryScore: Math.round(primaryIndexScore * 10) / 10,
      secondaryScores: mapping.secondaryIndices?.map(index => ({
        index,
        score: Math.round((input.academicIndices[index] || 0) * 100 * 10) / 10,
      })),
      questionScore: questionScore ? Math.round(questionScore * 10) / 10 : undefined,
    },
  };
}

/**
 * Calculate question-based score for a subject
 * 
 * This function calculates a score based on question responses and mappings.
 * Since academic questions are Likert-scale (not right/wrong), the scoring
 * is based on response patterns and mapping weights rather than correctness.
 * 
 * @param subjectId - Subject identifier
 * @param questionResponses - User responses (question_id -> option_id or value)
 * @param branch - Engineering branch
 * @returns Score from 0-100, or undefined if mappings/responses are missing (will use index-based score only)
 */
async function calculateQuestionScore(
  subjectId: string,
  questionResponses: Record<string, string>,
  branch: Branch
): Promise<number | undefined> {
  try {
    // Get question mappings for this subject (with database support)
    const mappings = await getQuestionMappingsForSubject(branch, subjectId);
    
    if (mappings.length === 0) {
      // No questions mapped yet - return undefined to use index-based score only
      logger.warn('[subjectScoreCalculator] No mappings found for subject, will use index-based score only', {
        subjectId,
        branch,
        action: 'Consider adding question mappings to academic_question_mappings table',
      });
      return undefined; // Use index-based score instead of fallback
    }

    // Validate that we have responses for mapped questions
    const mappedQuestionIds = new Set(mappings.map(m => m.questionId));
    const responseQuestionIds = Object.keys(questionResponses);
    const validResponseIds = responseQuestionIds.filter(id => mappedQuestionIds.has(id));

    if (validResponseIds.length === 0) {
      // No valid responses for mapped questions - return undefined to use index-based score only
      logger.warn('[subjectScoreCalculator] No valid responses for mapped questions, will use index-based score only', {
        subjectId,
        branch,
        mappedCount: mappings.length,
        responseCount: responseQuestionIds.length,
        mappedQuestionIds: Array.from(mappedQuestionIds),
        responseQuestionIds: responseQuestionIds,
        action: 'Ensure question IDs in responses match mapped question IDs',
      });
      return undefined; // Use index-based score instead of fallback
    }

    // Calculate weighted score based on responses
    // For Likert-scale questions, we use the response value and mapping weight
    // This is a simplified scoring - can be enhanced based on actual question structure
    let totalWeight = 0;
    let weightedSum = 0;

    for (const mapping of mappings) {
      const response = questionResponses[mapping.questionId];
      
      if (response) {
        // Convert response to numeric value for scoring
        // Likert responses are typically A/B/C/D or 1/2/3/4
        // For now, use a simple conversion (can be enhanced)
        const responseValue = convertResponseToScore(response);
        const questionWeight = mapping.weight || 1.0;
        
        weightedSum += responseValue * questionWeight;
        totalWeight += questionWeight;
      }
    }

    if (totalWeight === 0) {
      // No weights calculated - return undefined to use index-based score only
      logger.warn('[subjectScoreCalculator] No weights calculated, will use index-based score only', {
        subjectId,
        branch,
        mappingsCount: mappings.length,
        action: 'Check question mappings have valid weights',
      });
      return undefined; // Use index-based score instead of fallback
    }

    // Calculate average weighted score (0-100 scale)
    const calculatedScore = (weightedSum / totalWeight) * 100;
    
    // Ensure score is in valid range
    const finalScore = Math.max(0, Math.min(100, calculatedScore));
    
    logger.debug('[subjectScoreCalculator] Calculated question score', {
      subjectId,
      branch,
      score: finalScore,
      mappedQuestions: mappings.length,
      validResponses: validResponseIds.length,
    });

    return Math.round(finalScore * 10) / 10; // Round to 1 decimal
  } catch (error) {
    // Error occurred - log and return undefined to use index-based score only
    logger.error('[subjectScoreCalculator] Error calculating question score, will use index-based score only', error, {
      subjectId,
      branch,
      action: 'Check database connectivity and question mappings',
    });
    return undefined; // Use index-based score instead of fallback
  }
}

/**
 * Convert response value to numeric score (0-1 scale)
 * 
 * Handles various response formats:
 * - Likert scale: A/B/C/D -> 0.25/0.5/0.75/1.0
 * - Numeric: "1"/"2"/"3"/"4" -> 0.25/0.5/0.75/1.0
 * - Option IDs: Convert based on option value
 * 
 * @param response - Response value from user
 * @returns Numeric score from 0-1
 */
function convertResponseToScore(response: string): number {
  // Handle Likert scale responses (A, B, C, D)
  const upperResponse = response.toUpperCase().trim();
  
  if (upperResponse === 'A' || upperResponse === '1') return 0.25;
  if (upperResponse === 'B' || upperResponse === '2') return 0.5;
  if (upperResponse === 'C' || upperResponse === '3') return 0.75;
  if (upperResponse === 'D' || upperResponse === '4') return 1.0;
  
  // Try to parse as number (0-1 scale)
  const numericValue = parseFloat(response);
  if (!isNaN(numericValue)) {
    // If already 0-1, return as-is; if 0-100, normalize; if 1-4, convert
    if (numericValue >= 0 && numericValue <= 1) return numericValue;
    if (numericValue >= 0 && numericValue <= 100) return numericValue / 100;
    if (numericValue >= 1 && numericValue <= 4) return (numericValue - 1) / 3;
  }
  
  // Default: assume middle value if unknown format
  logger.debug('[subjectScoreCalculator] Unknown response format, using default score', { response });
  return 0.5;
}

/**
 * Fallback calculation when no mapping exists
 */
function calculateGenericSubjectScore(input: SubjectScoreInput): CalculatedSubjectScore {
  // Use average of all academic indices
  const indexValues = Object.values(input.academicIndices);
  const averageScore = indexValues.length > 0
    ? (indexValues.reduce((sum, val) => sum + val, 0) / indexValues.length) * 100
    : 50;
  
  const readinessLevel = getReadinessLevel(averageScore / 100);
  
  return {
    subjectId: input.subjectId,
    score: Math.round(averageScore * 10) / 10,
    readinessLevel,
    indexScore: Math.round(averageScore * 10) / 10,
    components: {
      primaryIndex: 'academic_conceptual_readiness_index',
      primaryScore: Math.round(averageScore * 10) / 10,
    },
  };
}

/**
 * Calculate scores for multiple subjects (async version)
 * 
 * @param subjectIds - Array of subject IDs to calculate scores for
 * @param academicIndices - Academic index values
 * @param questionResponses - Question responses (optional)
 * @param branch - Engineering branch
 * @returns Map of subject ID to calculated score
 */
export async function calculateSubjectScores(
  subjectIds: string[],
  academicIndices: Record<string, number>,
  questionResponses: Record<string, string> | undefined,
  branch: Branch
): Promise<Map<string, CalculatedSubjectScore>> {
  const scores = new Map<string, CalculatedSubjectScore>();
  
  // Calculate all scores in parallel for better performance
  const scorePromises = subjectIds.map(async (subjectId) => {
    const score = await calculateSubjectScore({
      subjectId,
      academicIndices,
      questionResponses,
      branch,
    });
    return { subjectId, score };
  });
  
  const results = await Promise.all(scorePromises);
  results.forEach(({ subjectId, score }) => {
    scores.set(subjectId, score);
  });
  
  return scores;
}

/**
 * Synchronous version for backward compatibility
 * Uses in-memory mappings only (no database query)
 * 
 * @deprecated Use calculateSubjectScore() instead for database support
 */
export function calculateSubjectScoreSync(input: SubjectScoreInput): CalculatedSubjectScore {
  const mapping = getSubjectIndexMapping(input.subjectId);
  
  if (!mapping) {
    return calculateGenericSubjectScore(input);
  }
  
  const weights = mapping.weights || { primary: 0.6, secondary: 0.2, questions: 0.3 };
  
  // Calculate index-based score (same as async version)
  const primaryIndexScore = (input.academicIndices[mapping.primaryIndex] || 0) * 100;
  
  let secondaryScore = 0;
  if (mapping.secondaryIndices && mapping.secondaryIndices.length > 0) {
    const secondarySum = mapping.secondaryIndices.reduce((sum, index) => {
      return sum + (input.academicIndices[index] || 0);
    }, 0);
    secondaryScore = (secondarySum / mapping.secondaryIndices.length) * 100;
  }
  
  const indexScore = 
    (primaryIndexScore * weights.primary) +
    (secondaryScore * (weights.secondary || 0));
  
  // Question score (using sync version)
  // Note: Sync version doesn't calculate question scores - use async version for that
  let questionScore: number | undefined;
  if (input.questionResponses && Object.keys(input.questionResponses).length > 0) {
    const mappings = getQuestionMappingsForSubjectSync(input.branch, input.subjectId);
    if (mappings.length === 0) {
      logger.debug('[subjectScoreCalculator] Sync version: No mappings found, using index-based score only', {
        subjectId: input.subjectId,
        branch: input.branch,
      });
    }
    // Sync version doesn't calculate question scores - use async version
    // questionScore remains undefined to use index-based score only
  }
  
  // Combine scores
  let finalScore: number;
  if (questionScore !== undefined) {
    const indexWeightTotal = weights.primary + (weights.secondary || 0);
    const normalizedIndexWeight = indexWeightTotal / (indexWeightTotal + weights.questions);
    const normalizedQuestionWeight = weights.questions / (indexWeightTotal + weights.questions);
    finalScore = (indexScore * normalizedIndexWeight) + (questionScore * normalizedQuestionWeight);
  } else {
    finalScore = indexScore / (weights.primary + (weights.secondary || 0));
  }
  
  finalScore = Math.max(0, Math.min(100, finalScore));
  const readinessLevel = getReadinessLevel(finalScore / 100);
  
  return {
    subjectId: input.subjectId,
    score: Math.round(finalScore * 10) / 10,
    readinessLevel,
    indexScore: Math.round(indexScore * 10) / 10,
    questionScore: questionScore ? Math.round(questionScore * 10) / 10 : undefined,
    components: {
      primaryIndex: mapping.primaryIndex,
      primaryScore: Math.round(primaryIndexScore * 10) / 10,
      secondaryScores: mapping.secondaryIndices?.map(index => ({
        index,
        score: Math.round((input.academicIndices[index] || 0) * 100 * 10) / 10,
      })),
      questionScore: questionScore ? Math.round(questionScore * 10) / 10 : undefined,
    },
  };
}




