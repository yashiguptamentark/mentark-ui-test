/**
 * Real Question Mappings
 * 
 * This file contains actual question-to-subject/concept mappings.
 * As questions are added to the system, they should be mapped here.
 * 
 * Structure:
 * - Each mapping links a question ID to a subject and optionally a concept
 * - Weights indicate how much a question contributes to a subject/concept score
 * - Difficulty levels help with analysis
 */

import { QuestionMapping } from './questionMapping';
import { Branch } from './branchSubjects';

/**
 * Real question mappings by branch and year
 * 
 * Format: { branch: { year: { questionId: QuestionMapping } } }
 * 
 * Example:
 *   CSE_Y1_Q1 -> CSE_Y1_PROGRAMMING -> CSE_Y1_PROG_BASICS
 */
export const REAL_QUESTION_MAPPINGS: Record<Branch, Record<number, Record<string, QuestionMapping>>> = {
  CSE: {
    1: {
      // Example mappings - replace with actual question IDs as they are added
      // 'CSE_Y1_Q1': {
      //   questionId: 'CSE_Y1_Q1',
      //   subjectId: 'CSE_Y1_PROGRAMMING',
      //   conceptId: 'CSE_Y1_PROG_BASICS',
      //   weight: 1.0,
      //   difficulty: 'beginner'
      // },
    },
    2: {},
    3: {},
    4: {},
  },
  ME: {
    1: {},
    2: {},
    3: {},
    4: {},
  },
  ECE: {
    1: {},
    2: {},
    3: {},
    4: {},
  },
  EE: {
    1: {},
    2: {},
    3: {},
    4: {},
  },
};

/**
 * Get real question mappings for a branch and year
 * Falls back to placeholder mappings if no real mappings exist
 */
export function getRealQuestionMappings(
  branch: Branch,
  year: 1 | 2 | 3 | 4
): QuestionMapping[] {
  const branchMappings = REAL_QUESTION_MAPPINGS[branch];
  if (!branchMappings) {
    return [];
  }

  const yearMappings = branchMappings[year];
  if (!yearMappings) {
    return [];
  }

  return Object.values(yearMappings);
}

/**
 * Check if a question has a real mapping
 */
export function hasRealMapping(
  branch: Branch,
  year: 1 | 2 | 3 | 4,
  questionId: string
): boolean {
  const branchMappings = REAL_QUESTION_MAPPINGS[branch];
  if (!branchMappings) return false;

  const yearMappings = branchMappings[year];
  if (!yearMappings) return false;

  return questionId in yearMappings;
}

/**
 * Add a new question mapping
 * This is a helper function for programmatically adding mappings
 */
export function addQuestionMapping(
  branch: Branch,
  year: 1 | 2 | 3 | 4,
  mapping: QuestionMapping
): void {
  if (!REAL_QUESTION_MAPPINGS[branch]) {
    REAL_QUESTION_MAPPINGS[branch] = { 1: {}, 2: {}, 3: {}, 4: {} };
  }

  if (!REAL_QUESTION_MAPPINGS[branch][year]) {
    REAL_QUESTION_MAPPINGS[branch][year] = {};
  }

  REAL_QUESTION_MAPPINGS[branch][year][mapping.questionId] = mapping;
}

/**
 * Get all real question mappings for a branch (all years)
 */
export function getAllRealQuestionMappingsForBranch(branch: Branch): QuestionMapping[] {
  const branchMappings = REAL_QUESTION_MAPPINGS[branch];
  if (!branchMappings) {
    return [];
  }

  const allMappings: QuestionMapping[] = [];
  for (let year = 1; year <= 4; year++) {
    const yearMappings = branchMappings[year];
    if (yearMappings) {
      allMappings.push(...Object.values(yearMappings));
    }
  }

  return allMappings;
}




