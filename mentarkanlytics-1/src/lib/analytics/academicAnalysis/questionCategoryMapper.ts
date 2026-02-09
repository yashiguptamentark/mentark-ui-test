/**
 * Question Category to Subject/Concept Mapper
 * 
 * Maps question categories (from questions table) to subjects and concepts.
 * This enables automatic mapping generation from real questions in the database.
 */

import { Branch, getSubjectsForBranchYear } from './branchSubjects';
import { logger } from '@/lib/utils/logger';

/**
 * Map question category to subject ID
 * 
 * Categories from questions table (e.g., "Programming Basics", "Maths", "Physics")
 * are mapped to subject IDs (e.g., "CSE_Y1_PROGRAMMING", "CSE_Y1_MATHS", "CSE_Y1_PHYSICS")
 * 
 * @param category - Question category from questions table
 * @param branch - Engineering branch
 * @param year - Academic year
 * @returns Subject ID or null if no mapping found
 */
export function mapCategoryToSubject(
  category: string,
  branch: Branch,
  year: 1 | 2 | 3 | 4
): string | null {
  const subjects = getSubjectsForBranchYear(branch, year);
  
  // Normalize category for matching
  const normalizedCategory = category.toLowerCase().trim();
  
  // Direct mappings based on common category names
  const categoryMappings: Record<string, string[]> = {
    // Programming categories
    'programming basics': ['PROGRAMMING', 'PROG'],
    'programming': ['PROGRAMMING', 'PROG'],
    'oop': ['OOP', 'OBJECT_ORIENTED'],
    'object oriented': ['OOP', 'OBJECT_ORIENTED'],
    
    // Mathematics categories
    'maths': ['MATHS', 'MATHEMATICS'],
    'mathematics': ['MATHS', 'MATHEMATICS'],
    'discrete math': ['DISCRETE', 'MATHS'],
    'discrete mathematics': ['DISCRETE', 'MATHS'],
    'linear algebra': ['MATHS'],
    'calculus': ['MATHS'],
    
    // Physics categories
    'physics': ['PHYSICS'],
    'mechanics': ['PHYSICS'],
    'thermodynamics': ['PHYSICS'],
    
    // DSA categories
    'dsa': ['DSA', 'DATA_STRUCTURES'],
    'data structures': ['DSA', 'DATA_STRUCTURES'],
    'algorithms': ['DSA', 'ALGORITHMS'],
    
    // Database categories
    'dbms': ['DBMS', 'DATABASE'],
    'database': ['DBMS', 'DATABASE'],
    
    // Web categories
    'web': ['WEB', 'WEB_DEVELOPMENT'],
    'web development': ['WEB', 'WEB_DEVELOPMENT'],
    
    // Network categories
    'networks': ['CN', 'COMPUTER_NETWORKS'],
    'computer networks': ['CN', 'COMPUTER_NETWORKS'],
    'cn': ['CN', 'COMPUTER_NETWORKS'],
    
    // OS categories
    'os': ['OS', 'OPERATING_SYSTEMS'],
    'operating systems': ['OS', 'OPERATING_SYSTEMS'],
    
    // Software Engineering categories
    'se': ['SE', 'SOFTWARE_ENGINEERING'],
    'software engineering': ['SE', 'SOFTWARE_ENGINEERING'],
    
    // ML/AI categories
    'ml': ['ML', 'MACHINE_LEARNING'],
    'machine learning': ['ML', 'MACHINE_LEARNING'],
    'ai': ['ML', 'ARTIFICIAL_INTELLIGENCE'],
    
    // Drawing/CAD categories
    'drawing': ['DRAWING'],
    'cad': ['DRAWING'],
    'engineering drawing': ['DRAWING'],
    
    // General categories (map to first subject or null)
    'general': [],
  };
  
  // Find matching subject
  const possibleSubjectNames = categoryMappings[normalizedCategory] || [];
  
  if (possibleSubjectNames.length === 0 && normalizedCategory === 'general') {
    // For "General" category, try to map to first subject or return null
    if (subjects.length > 0) {
      return subjects[0].subjectId;
    }
    return null;
  }
  
  // Search for matching subject
  for (const subjectName of possibleSubjectNames) {
    const matchingSubject = subjects.find(s => 
      s.subjectId.toUpperCase().includes(subjectName.toUpperCase())
    );
    
    if (matchingSubject) {
      return matchingSubject.subjectId;
    }
  }
  
  // Fallback: try partial matching on subject names
  for (const subject of subjects) {
    const subjectNameLower = subject.subjectName.toLowerCase();
    if (subjectNameLower.includes(normalizedCategory) || 
        normalizedCategory.includes(subjectNameLower.split(' ')[0])) {
      return subject.subjectId;
    }
  }
  
  logger.debug('[questionCategoryMapper] No subject mapping found', {
    category,
    branch,
    year,
    availableSubjects: subjects.map(s => s.subjectId),
  });
  
  return null;
}

/**
 * Map question category to concept ID
 * 
 * Attempts to find a matching concept within the mapped subject.
 * 
 * @param category - Question category
 * @param subjectId - Subject ID (from mapCategoryToSubject)
 * @param branch - Engineering branch
 * @param year - Academic year
 * @returns Concept ID or null if no mapping found
 */
export function mapCategoryToConcept(
  category: string,
  subjectId: string,
  branch: Branch,
  year: 1 | 2 | 3 | 4
): string | null {
  const subjects = getSubjectsForBranchYear(branch, year);
  const subject = subjects.find(s => s.subjectId === subjectId);
  
  if (!subject || subject.concepts.length === 0) {
    return null;
  }
  
  const normalizedCategory = category.toLowerCase().trim();
  
  // Try to match category to concept name
  for (const concept of subject.concepts) {
    const conceptNameLower = concept.conceptName.toLowerCase();
    if (conceptNameLower.includes(normalizedCategory) ||
        normalizedCategory.includes(conceptNameLower.split(' ')[0])) {
      return concept.conceptId;
    }
  }
  
  // If no match, return first concept (or null if none)
  return subject.concepts.length > 0 ? subject.concepts[0].conceptId : null;
}

/**
 * Get difficulty level from question category or subject
 * 
 * @param category - Question category
 * @param subjectId - Subject ID
 * @param branch - Engineering branch
 * @param year - Academic year
 * @returns Difficulty level
 */
export function getDifficultyFromCategory(
  category: string,
  subjectId: string,
  branch: Branch,
  year: 1 | 2 | 3 | 4
): 'beginner' | 'intermediate' | 'advanced' {
  const subjects = getSubjectsForBranchYear(branch, year);
  const subject = subjects.find(s => s.subjectId === subjectId);
  
  // Use subject difficulty if available
  if (subject) {
    return subject.difficultyLevel;
  }
  
  // Default based on year
  if (year === 1) return 'beginner';
  if (year === 2) return 'intermediate';
  return 'advanced';
}
