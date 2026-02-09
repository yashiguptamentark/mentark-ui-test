/**
 * Database Question Mappings
 * 
 * Loads question mappings from the academic_question_mappings database table.
 * This provides a persistent storage layer for question-to-subject/concept mappings.
 */

import { supabaseAdmin } from '@/lib/supabase/admin';
import { logger } from '@/lib/utils/logger';
import { QuestionMapping } from './questionMapping';
import { Branch } from './branchSubjects';
import {
  mapCategoryToSubject,
  mapCategoryToConcept,
  getDifficultyFromCategory,
} from './questionCategoryMapper';

/**
 * Load question mappings from database for a specific branch and year
 * 
 * @param branch - Engineering branch (CSE, ME, ECE, EE)
 * @param year - Academic year (1, 2, 3, or 4)
 * @returns Array of question mappings, or empty array if none found or query fails
 */
export async function getQuestionMappingsFromDatabase(
  branch: Branch,
  year: 1 | 2 | 3 | 4
): Promise<QuestionMapping[]> {
  if (!supabaseAdmin) {
    logger.warn('[databaseQuestionMappings] Supabase admin client not available, skipping database query');
    return [];
  }

  try {
    // Step 1: Get subject IDs for this branch and year
    const { data: subjects, error: subjectsError } = await supabaseAdmin
      .from('subjects')
      .select('subject_id')
      .eq('branch', branch)
      .eq('year', year);

    if (subjectsError) {
      logger.warn('[databaseQuestionMappings] Failed to fetch subjects', {
        branch,
        year,
        error: subjectsError.message,
      });
      return [];
    }

    if (!subjects || subjects.length === 0) {
      // No subjects found for this branch/year - this is normal
      return [];
    }

    const subjectIds = subjects.map(s => s.subject_id);

    // Step 2: Query mappings for these subjects
    const { data, error } = await supabaseAdmin
      .from('academic_question_mappings')
      .select('question_id, subject_id, concept_id, weight, difficulty')
      .in('subject_id', subjectIds);

    if (error) {
      logger.warn('[databaseQuestionMappings] Database query failed', {
        branch,
        year,
        error: error.message,
      });
      return [];
    }

    // Transform existing mappings from database
    const existingMappings: QuestionMapping[] = (data || []).map((row: any) => ({
      questionId: row.question_id,
      subjectId: row.subject_id,
      conceptId: row.concept_id || undefined,
      weight: typeof row.weight === 'string' ? parseFloat(row.weight) : (row.weight || 1.0),
      difficulty: (row.difficulty || 'beginner') as 'beginner' | 'intermediate' | 'advanced',
    }));

    // Step 3: Query real questions from questions table and generate mappings if needed
    const { data: questions, error: questionsError } = await supabaseAdmin
      .from('questions')
      .select('question_id, category, domain')
      .eq('domain', 'academic')
      .eq('branch', branch)
      .eq('year', year);

    if (questionsError) {
      logger.warn('[databaseQuestionMappings] Failed to fetch real questions', {
        branch,
        year,
        error: questionsError.message,
      });
      // Return existing mappings if any, otherwise empty
      return existingMappings;
    }

    if (!questions || questions.length === 0) {
      // No real questions found - return existing mappings or empty
      if (existingMappings.length > 0) {
        logger.info('[databaseQuestionMappings] Using existing mappings (no real questions found)', {
          branch,
          year,
          count: existingMappings.length,
        });
      }
      return existingMappings;
    }

    // Generate mappings from real questions
    const questionIdsFromMappings = new Set(existingMappings.map(m => m.questionId));
    const generatedMappings: QuestionMapping[] = [];

    for (const question of questions) {
      // Skip if mapping already exists
      if (questionIdsFromMappings.has(question.question_id)) {
        continue;
      }

      // Map category to subject
      const subjectId = mapCategoryToSubject(question.category, branch, year);
      if (!subjectId) {
        logger.debug('[databaseQuestionMappings] Could not map category to subject', {
          questionId: question.question_id,
          category: question.category,
          branch,
          year,
        });
        continue;
      }

      // Map category to concept (optional)
      const conceptId = mapCategoryToConcept(question.category, subjectId, branch, year);
      const difficulty = getDifficultyFromCategory(question.category, subjectId, branch, year);

      // Calculate weight (default to 1.0, can be adjusted based on question count per subject)
      const questionsForSubject = questions.filter(q => {
        const qSubjectId = mapCategoryToSubject(q.category, branch, year);
        return qSubjectId === subjectId;
      });
      const weight = questionsForSubject.length > 0 ? 1.0 / questionsForSubject.length : 1.0;

      generatedMappings.push({
        questionId: question.question_id,
        subjectId,
        conceptId: conceptId || undefined,
        weight,
        difficulty,
      });
    }

    // Combine existing and generated mappings
    const allMappings = [...existingMappings, ...generatedMappings];

    logger.info('[databaseQuestionMappings] Loaded mappings from database', {
      branch,
      year,
      existingCount: existingMappings.length,
      generatedCount: generatedMappings.length,
      totalCount: allMappings.length,
    });

    return allMappings;
  } catch (error) {
    logger.error('[databaseQuestionMappings] Error loading mappings from database', error);
    return []; // Safe fallback - return empty array
  }
}

/**
 * Load all question mappings from database for a branch (all years)
 * 
 * @param branch - Engineering branch (CSE, ME, ECE, EE)
 * @returns Array of question mappings for all years
 */
export async function getAllQuestionMappingsFromDatabase(branch: Branch): Promise<QuestionMapping[]> {
  const allMappings: QuestionMapping[] = [];

  for (let year = 1; year <= 4; year++) {
    const yearMappings = await getQuestionMappingsFromDatabase(branch, year as 1 | 2 | 3 | 4);
    allMappings.push(...yearMappings);
  }

  return allMappings;
}

/**
 * Check if database has any mappings for a branch and year
 * 
 * @param branch - Engineering branch
 * @param year - Academic year
 * @returns true if mappings exist in database, false otherwise
 */
export async function hasDatabaseMappings(
  branch: Branch,
  year: 1 | 2 | 3 | 4
): Promise<boolean> {
  const mappings = await getQuestionMappingsFromDatabase(branch, year);
  return mappings.length > 0;
}
