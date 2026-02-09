/**
 * Academic Question to Subject/Concept Mapping
 * 
 * Maps academic questions to subjects and concepts for analysis.
 * 
 * Priority Order:
 * 1. Database mappings (academic_question_mappings table) - includes auto-generated from real questions
 * 2. In-memory real mappings (realQuestionMappings.ts)
 * 3. Placeholder mappings (fallback only - deprecated)
 * 
 * Real Questions:
 * - Questions exist in questions table with domain='academic'
 * - Question IDs follow pattern: {BRANCH}_Y{YEAR}_Q{QUESTION_NUMBER}
 * - Categories are automatically mapped to subjects/concepts
 */

import { Branch, getSubjectsForBranchYear } from './branchSubjects';
import { getRealQuestionMappings, hasRealMapping } from './realQuestionMappings';
import { getQuestionMappingsFromDatabase } from './databaseQuestionMappings';
import { logger } from '@/lib/utils/logger';

export interface QuestionMapping {
  questionId: string;
  subjectId: string;
  conceptId?: string;  // Optional - if null, maps to entire subject
  weight: number;      // 0.0 to 1.0 - how much this question contributes to subject/concept score
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

/**
 * Placeholder mapping for academic questions
 * 
 * @deprecated This function is deprecated. Real questions should be used from the database.
 * This is kept only as a last-resort fallback when:
 * - No database mappings exist
 * - No real questions exist in the database
 * - No in-memory mappings exist
 * 
 * This creates a mapping structure that assumes:
 * - Questions exist in format: {BRANCH}_Y{YEAR}_Q{1-10}
 * - 10 questions per year per branch
 * - Questions are distributed across subjects for that year
 */
export function getPlaceholderQuestionMappings(
  branch: Branch,
  year: 1 | 2 | 3 | 4
): QuestionMapping[] {
  const mappings: QuestionMapping[] = [];
  
  // Get subjects for this branch and year
  const subjects = getSubjectsForBranchYear(branch, year);
  
  if (subjects.length === 0) {
    return mappings;
  }
  
  // Distribute 10 questions across subjects
  // Each subject gets approximately equal representation
  const questionsPerSubject = Math.floor(10 / subjects.length);
  const remainingQuestions = 10 % subjects.length;
  
  let questionIndex = 1;
  
  subjects.forEach((subject, subjectIndex) => {
    const numQuestions = questionsPerSubject + (subjectIndex < remainingQuestions ? 1 : 0);
    
    for (let i = 0; i < numQuestions && questionIndex <= 10; i++) {
      const questionId = `${branch}_Y${year}_Q${questionIndex}`;
      
      // Distribute across concepts if available, otherwise map to subject
      if (subject.concepts.length > 0) {
        // Map question to a concept (round-robin distribution)
        const conceptIndex = i % subject.concepts.length;
        const concept = subject.concepts[conceptIndex];
        
        mappings.push({
          questionId,
          subjectId: subject.subjectId,
          conceptId: concept.conceptId,
          weight: 1.0 / numQuestions, // Distribute weight evenly
          difficulty: subject.difficultyLevel,
        });
      } else {
        // Map question to entire subject
        mappings.push({
          questionId,
          subjectId: subject.subjectId,
          weight: 1.0 / numQuestions,
          difficulty: subject.difficultyLevel,
        });
      }
      
      questionIndex++;
    }
  });
  
  return mappings;
}

/**
 * Get all question mappings for a branch (all years)
 * 
 * Priority order:
 * 1. Database mappings (academic_question_mappings table)
 * 2. In-memory real mappings (realQuestionMappings.ts)
 * 3. Placeholder mappings (fallback)
 * 
 * @param branch - Engineering branch (CSE, ME, ECE, EE)
 * @returns Array of question mappings with fallback chain
 */
export async function getAllQuestionMappingsForBranch(branch: Branch): Promise<QuestionMapping[]> {
  const allMappings: QuestionMapping[] = [];
  let usedPlaceholders = false;
  
  for (let year = 1; year <= 4; year++) {
    let yearMappings: QuestionMapping[] = [];
    
    // Priority 1: Try database mappings
    try {
      const dbMappings = await getQuestionMappingsFromDatabase(branch, year as 1 | 2 | 3 | 4);
      if (dbMappings.length > 0) {
        yearMappings = dbMappings;
        logger.debug('[questionMapping] Using database mappings', { branch, year, count: dbMappings.length });
      }
    } catch (error) {
      logger.warn('[questionMapping] Database query failed, trying fallback', { branch, year, error });
      // Continue to next fallback
    }
    
    // Priority 2: Try in-memory real mappings (if database had none)
    if (yearMappings.length === 0) {
      const realMappings = getRealQuestionMappings(branch, year as 1 | 2 | 3 | 4);
      if (realMappings.length > 0) {
        yearMappings = realMappings;
        logger.debug('[questionMapping] Using in-memory real mappings', { branch, year, count: realMappings.length });
      }
    }
    
    // Priority 3: Fall back to placeholder mappings (DEPRECATED - only if no real questions exist)
    if (yearMappings.length === 0) {
      const placeholderMappings = getPlaceholderQuestionMappings(branch, year as 1 | 2 | 3 | 4);
      yearMappings = placeholderMappings;
      usedPlaceholders = true;
      logger.warn('[questionMapping] Using deprecated placeholder mappings - no real questions found in database', {
        branch,
        year,
        count: placeholderMappings.length,
        action: 'Consider adding real questions to questions table or mappings to academic_question_mappings table',
      });
    }
    
    allMappings.push(...yearMappings);
  }
  
  // Log when placeholders are used (for monitoring)
  if (usedPlaceholders) {
    logger.info('[questionMapping] Placeholder mappings used', {
      branch,
      reason: 'No database or in-memory mappings found',
      totalMappings: allMappings.length,
    });
  }
  
  return allMappings;
}

/**
 * Synchronous version for backward compatibility
 * Uses in-memory mappings only (no database query)
 * 
 * @deprecated Use getAllQuestionMappingsForBranch() instead for database support
 */
export function getAllQuestionMappingsForBranchSync(branch: Branch): QuestionMapping[] {
  const allMappings: QuestionMapping[] = [];
  
  for (let year = 1; year <= 4; year++) {
    // Try real mappings first
    const realMappings = getRealQuestionMappings(branch, year as 1 | 2 | 3 | 4);
    if (realMappings.length > 0) {
      allMappings.push(...realMappings);
    } else {
      // Fall back to placeholder mappings
      const placeholderMappings = getPlaceholderQuestionMappings(branch, year as 1 | 2 | 3 | 4);
      allMappings.push(...placeholderMappings);
    }
  }
  
  return allMappings;
}

/**
 * Get question mappings for a specific subject
 * 
 * @param branch - Engineering branch
 * @param subjectId - Subject identifier
 * @returns Array of question mappings for the subject
 */
export async function getQuestionMappingsForSubject(
  branch: Branch,
  subjectId: string
): Promise<QuestionMapping[]> {
  const allMappings = await getAllQuestionMappingsForBranch(branch);
  return allMappings.filter(m => m.subjectId === subjectId);
}

/**
 * Synchronous version for backward compatibility
 * 
 * @deprecated Use getQuestionMappingsForSubject() instead
 */
export function getQuestionMappingsForSubjectSync(
  branch: Branch,
  subjectId: string
): QuestionMapping[] {
  const allMappings = getAllQuestionMappingsForBranchSync(branch);
  return allMappings.filter(m => m.subjectId === subjectId);
}

/**
 * Get question mappings for a specific concept
 * 
 * @param branch - Engineering branch
 * @param conceptId - Concept identifier
 * @returns Array of question mappings for the concept
 */
export async function getQuestionMappingsForConcept(
  branch: Branch,
  conceptId: string
): Promise<QuestionMapping[]> {
  const allMappings = await getAllQuestionMappingsForBranch(branch);
  return allMappings.filter(m => m.conceptId === conceptId);
}

/**
 * Synchronous version for backward compatibility
 * 
 * @deprecated Use getQuestionMappingsForConcept() instead
 */
export function getQuestionMappingsForConceptSync(
  branch: Branch,
  conceptId: string
): QuestionMapping[] {
  const allMappings = getAllQuestionMappingsForBranchSync(branch);
  return allMappings.filter(m => m.conceptId === conceptId);
}

/**
 * Check if a question ID exists in mappings
 * 
 * @param branch - Engineering branch
 * @param questionId - Question identifier to check
 * @returns true if question exists in mappings
 */
export async function questionExistsInMappings(
  branch: Branch,
  questionId: string
): Promise<boolean> {
  const allMappings = await getAllQuestionMappingsForBranch(branch);
  return allMappings.some(m => m.questionId === questionId);
}

/**
 * Synchronous version for backward compatibility
 * 
 * @deprecated Use questionExistsInMappings() instead
 */
export function questionExistsInMappingsSync(
  branch: Branch,
  questionId: string
): boolean {
  const allMappings = getAllQuestionMappingsForBranchSync(branch);
  return allMappings.some(m => m.questionId === questionId);
}

/**
 * Get subject IDs for a question
 * 
 * @param branch - Engineering branch
 * @param questionId - Question identifier
 * @returns Array of subject IDs this question maps to
 */
export async function getSubjectsForQuestion(
  branch: Branch,
  questionId: string
): Promise<string[]> {
  const allMappings = await getAllQuestionMappingsForBranch(branch);
  const mappings = allMappings.filter(m => m.questionId === questionId);
  return [...new Set(mappings.map(m => m.subjectId))];
}

/**
 * Synchronous version for backward compatibility
 * 
 * @deprecated Use getSubjectsForQuestion() instead
 */
export function getSubjectsForQuestionSync(
  branch: Branch,
  questionId: string
): string[] {
  const allMappings = getAllQuestionMappingsForBranchSync(branch);
  const mappings = allMappings.filter(m => m.questionId === questionId);
  return [...new Set(mappings.map(m => m.subjectId))];
}

/**
 * Get concept IDs for a question
 * 
 * @param branch - Engineering branch
 * @param questionId - Question identifier
 * @returns Array of concept IDs this question maps to
 */
export async function getConceptsForQuestion(
  branch: Branch,
  questionId: string
): Promise<string[]> {
  const allMappings = await getAllQuestionMappingsForBranch(branch);
  const mappings = allMappings
    .filter(m => m.questionId === questionId && m.conceptId)
    .map(m => m.conceptId!);
  return [...new Set(mappings)];
}

/**
 * Synchronous version for backward compatibility
 * 
 * @deprecated Use getConceptsForQuestion() instead
 */
export function getConceptsForQuestionSync(
  branch: Branch,
  questionId: string
): string[] {
  const allMappings = getAllQuestionMappingsForBranchSync(branch);
  const mappings = allMappings
    .filter(m => m.questionId === questionId && m.conceptId)
    .map(m => m.conceptId!);
  return [...new Set(mappings)];
}

/**
 * Create actual question mapping (for when real questions are added)
 * 
 * This is a helper function to create mappings when questions are actually defined.
 * Example usage:
 *   createQuestionMapping('CSE_Y1_Q1', 'CSE_Y1_PROGRAMMING', 'CSE_Y1_PROG_BASICS', 1.0, 'beginner')
 */
export function createQuestionMapping(
  questionId: string,
  subjectId: string,
  conceptId: string | null,
  weight: number = 1.0,
  difficulty: 'beginner' | 'intermediate' | 'advanced' = 'beginner'
): QuestionMapping {
  return {
    questionId,
    subjectId,
    conceptId: conceptId || undefined,
    weight: Math.max(0, Math.min(1, weight)),
    difficulty,
  };
}

/**
 * Batch create question mappings
 */
export function createQuestionMappings(
  mappings: Array<{
    questionId: string;
    subjectId: string;
    conceptId?: string | null;
    weight?: number;
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
  }>
): QuestionMapping[] {
  return mappings.map(m =>
    createQuestionMapping(
      m.questionId,
      m.subjectId,
      m.conceptId || null,
      m.weight || 1.0,
      m.difficulty || 'beginner'
    )
  );
}

/**
 * Validate question mapping
 */
export function validateQuestionMapping(mapping: QuestionMapping): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  
  if (!mapping.questionId) {
    errors.push('questionId is required');
  }
  
  if (!mapping.subjectId) {
    errors.push('subjectId is required');
  }
  
  if (mapping.weight < 0 || mapping.weight > 1) {
    errors.push('weight must be between 0 and 1');
  }
  
  if (!['beginner', 'intermediate', 'advanced'].includes(mapping.difficulty)) {
    errors.push('difficulty must be beginner, intermediate, or advanced');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}

