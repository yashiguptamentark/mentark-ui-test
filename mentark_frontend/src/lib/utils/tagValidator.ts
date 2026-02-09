/**
 * TAG VALIDATOR UTILITY
 * 
 * Validates that all tags in questions exist in the tag dictionary
 * and ensures data consistency.
 */

import { Question } from '../data/jee-11th-diagnostic-questions';
import { TAG_DICTIONARY, isValidTag, getTagDefinition } from '../data/tagDictionary';

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
}

export interface ValidationError {
  type: 'invalid_tag' | 'missing_tag' | 'duplicate_tag' | 'invalid_format';
  message: string;
  questionId?: string;
  tag?: string;
}

export interface ValidationWarning {
  type: 'ambiguous_tag' | 'unused_tag';
  message: string;
  tag?: string;
}

/**
 * Validate all tags in a question array
 */
export function validateQuestionTags(questions: Question[]): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationWarning[] = [];
  const allTags = new Set<string>();
  const tagOccurrences = new Map<string, number>();

  for (const question of questions) {
    // Check if question has options
    if (!question.options || question.options.length === 0) {
      errors.push({
        type: 'missing_tag',
        message: `Question ${question.id} has no options`,
        questionId: question.id
      });
      continue;
    }

    // Validate each option
    for (const option of question.options) {
      // Check if option has tags
      if (!option.tags || option.tags.length === 0) {
        errors.push({
          type: 'missing_tag',
          message: `Question ${question.id}, option "${option.value}" has no tags`,
          questionId: question.id,
          tag: option.value
        });
        continue;
      }

      // Validate each tag
      for (const tag of option.tags) {
        // Check tag format (lowercase, snake_case)
        if (!/^[a-z][a-z0-9_]*$/.test(tag)) {
          errors.push({
            type: 'invalid_format',
            message: `Question ${question.id}, option "${option.value}": Tag "${tag}" has invalid format (must be lowercase snake_case)`,
            questionId: question.id,
            tag
          });
        }

        // Check if tag exists in dictionary
        if (!isValidTag(tag)) {
          errors.push({
            type: 'invalid_tag',
            message: `Question ${question.id}, option "${option.value}": Tag "${tag}" does not exist in tag dictionary`,
            questionId: question.id,
            tag
          });
        }

        // Track tag occurrences
        allTags.add(tag);
        tagOccurrences.set(tag, (tagOccurrences.get(tag) || 0) + 1);
      }
    }
  }

  // Check for tags in dictionary that are never used (warning, not error)
  const usedTags = new Set(allTags);
  const dictionaryTags = Object.keys(TAG_DICTIONARY);
  for (const dictTag of dictionaryTags) {
    if (!usedTags.has(dictTag)) {
      warnings.push({
        type: 'unused_tag',
        message: `Tag "${dictTag}" exists in dictionary but is never used in questions`,
        tag: dictTag
      });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
}

/**
 * Extract all tags from a response object
 */
export function extractTagsFromResponse(
  responses: Record<string, string>,
  questions: Question[]
): string[] {
  const extractedTags: string[] = [];

  for (const [questionId, selectedValue] of Object.entries(responses)) {
    // Find the question
    const question = questions.find(q => q.id === questionId);
    if (!question) continue;

    // Find the selected option
    const selectedOption = question.options.find(opt => opt.value === selectedValue);
    if (!selectedOption || !selectedOption.tags) continue;

    // Add all tags from the selected option
    extractedTags.push(...selectedOption.tags);
  }

  return extractedTags;
}

/**
 * Count tag occurrences from extracted tags
 */
export function countTagOccurrences(tags: string[]): Record<string, number> {
  const counts: Record<string, number> = {};

  for (const tag of tags) {
    counts[tag] = (counts[tag] || 0) + 1;
  }

  return counts;
}

/**
 * Get tags grouped by category
 */
export function groupTagsByCategory(tags: string[]): Record<string, string[]> {
  const grouped: Record<string, string[]> = {
    academic: [],
    cognitive: [],
    mindset: [],
    habits: [],
    rank: []
  };

  for (const tag of tags) {
    const definition = getTagDefinition(tag);
    if (definition) {
      grouped[definition.category].push(tag);
    }
  }

  return grouped;
}

/**
 * Get tags grouped by affected module
 */
export function groupTagsByModule(tags: string[]): Record<string, string[]> {
  const grouped: Record<string, string[]> = {
    academic: [],
    cognitive: [],
    mindset: [],
    habits: [],
    rank: []
  };

  for (const tag of tags) {
    const definition = getTagDefinition(tag);
    if (definition) {
      for (const moduleName of definition.affectedModules) {
        if (!grouped[moduleName]) {
          grouped[moduleName] = [];
        }
        grouped[moduleName].push(tag);
      }
    }
  }

  return grouped;
}

/**
 * Validate a single tag
 */
export function validateTag(tag: string): { isValid: boolean; error?: string } {
  // Check format
  if (!/^[a-z][a-z0-9_]*$/.test(tag)) {
    return {
      isValid: false,
      error: `Tag "${tag}" has invalid format. Must be lowercase snake_case (e.g., "strong_math")`
    };
  }

  // Check if exists in dictionary
  if (!isValidTag(tag)) {
    return {
      isValid: false,
      error: `Tag "${tag}" does not exist in tag dictionary`
    };
  }

  return { isValid: true };
}

/**
 * Get summary statistics about tag usage
 */
export function getTagUsageStats(questions: Question[]): {
  totalTags: number;
  uniqueTags: number;
  tagsByCategory: Record<string, number>;
  tagsByModule: Record<string, number>;
} {
  const allTags = new Set<string>();
  const tagsByCategory: Record<string, number> = {};
  const tagsByModule: Record<string, number> = {};

  for (const question of questions) {
    for (const option of question.options || []) {
      for (const tag of option.tags || []) {
        allTags.add(tag);
        const definition = getTagDefinition(tag);
        if (definition) {
          tagsByCategory[definition.category] = (tagsByCategory[definition.category] || 0) + 1;
          for (const moduleName of definition.affectedModules) {
            tagsByModule[moduleName] = (tagsByModule[moduleName] || 0) + 1;
          }
        }
      }
    }
  }

  return {
    totalTags: Array.from(allTags).reduce((sum, tag) => {
      const count = questions.reduce((acc, q) => {
        return acc + (q.options || []).reduce((optAcc, opt) => {
          return optAcc + (opt.tags || []).filter(t => t === tag).length;
        }, 0);
      }, 0);
      return sum + count;
    }, 0),
    uniqueTags: allTags.size,
    tagsByCategory,
    tagsByModule
  };
}

