/**
 * Question Response Validator
 * 
 * Validates question responses and handles missing/invalid question IDs gracefully.
 */

import { logger } from '@/lib/utils/logger';
import { Branch } from './branchSubjects';
import { questionExistsInMappings, questionExistsInMappingsSync } from './questionMapping';

export interface ValidationResult {
  valid: boolean;
  validResponses: Record<string, string>;
  invalidQuestionIds: string[];
  missingMappings: string[];
  warnings: string[];
}

/**
 * Validate question responses against mappings
 * 
 * Checks:
 * 1. Question IDs exist in mappings
 * 2. Responses are in valid format
 * 3. Handles missing mappings gracefully
 * 
 * @param questionResponses - User responses (question_id -> response)
 * @param branch - Engineering branch
 * @returns Validation result with filtered valid responses
 */
export async function validateQuestionResponses(
  questionResponses: Record<string, string>,
  branch: Branch
): Promise<ValidationResult> {
  const validResponses: Record<string, string> = {};
  const invalidQuestionIds: string[] = [];
  const missingMappings: string[] = [];
  const warnings: string[] = [];

  if (!questionResponses || Object.keys(questionResponses).length === 0) {
    return {
      valid: false,
      validResponses: {},
      invalidQuestionIds: [],
      missingMappings: [],
      warnings: ['No question responses provided'],
    };
  }

  // Check each response
  for (const [questionId, response] of Object.entries(questionResponses)) {
    // Validate question ID format
    if (!questionId || typeof questionId !== 'string' || questionId.trim().length === 0) {
      invalidQuestionIds.push(questionId);
      warnings.push(`Invalid question ID format: ${questionId}`);
      continue;
    }

    // Validate response format
    if (!response || typeof response !== 'string' || response.trim().length === 0) {
      invalidQuestionIds.push(questionId);
      warnings.push(`Empty or invalid response for question: ${questionId}`);
      continue;
    }

    // Check if question exists in mappings (async - checks database)
    try {
      const exists = await questionExistsInMappings(branch, questionId);
      if (exists) {
        validResponses[questionId] = response;
      } else {
        missingMappings.push(questionId);
        warnings.push(`Question ID not found in mappings: ${questionId}`);
        // Still include it in valid responses (will use fallback scoring)
        validResponses[questionId] = response;
      }
    } catch (error) {
      logger.warn('[questionResponseValidator] Error checking question mapping', {
        questionId,
        branch,
        error,
      });
      // On error, include the response anyway (graceful degradation)
      validResponses[questionId] = response;
      warnings.push(`Error validating question ${questionId}, included anyway`);
    }
  }

  const isValid = invalidQuestionIds.length === 0 && Object.keys(validResponses).length > 0;

  if (missingMappings.length > 0) {
    logger.info('[questionResponseValidator] Some questions missing from mappings', {
      branch,
      missingCount: missingMappings.length,
      totalQuestions: Object.keys(questionResponses).length,
    });
  }

  return {
    valid: isValid,
    validResponses,
    invalidQuestionIds,
    missingMappings,
    warnings,
  };
}

/**
 * Synchronous version for backward compatibility
 * Uses in-memory mappings only (no database query)
 * 
 * @deprecated Use validateQuestionResponses() instead for database support
 */
export function validateQuestionResponsesSync(
  questionResponses: Record<string, string>,
  branch: Branch
): ValidationResult {
  const validResponses: Record<string, string> = {};
  const invalidQuestionIds: string[] = [];
  const missingMappings: string[] = [];
  const warnings: string[] = [];

  if (!questionResponses || Object.keys(questionResponses).length === 0) {
    return {
      valid: false,
      validResponses: {},
      invalidQuestionIds: [],
      missingMappings: [],
      warnings: ['No question responses provided'],
    };
  }

  for (const [questionId, response] of Object.entries(questionResponses)) {
    if (!questionId || typeof questionId !== 'string' || questionId.trim().length === 0) {
      invalidQuestionIds.push(questionId);
      continue;
    }

    if (!response || typeof response !== 'string' || response.trim().length === 0) {
      invalidQuestionIds.push(questionId);
      continue;
    }

    // Check sync version (in-memory only)
    const exists = questionExistsInMappingsSync(branch, questionId);
    if (exists) {
      validResponses[questionId] = response;
    } else {
      missingMappings.push(questionId);
      // Still include it (graceful degradation)
      validResponses[questionId] = response;
    }
  }

  return {
    valid: invalidQuestionIds.length === 0 && Object.keys(validResponses).length > 0,
    validResponses,
    invalidQuestionIds,
    missingMappings,
    warnings,
  };
}
