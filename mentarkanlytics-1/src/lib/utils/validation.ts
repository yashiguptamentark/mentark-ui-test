/**
 * Validation utilities for possibility layer
 */

export interface ValidationResult {
  isValid: boolean;
  missingQuestions: string[];
  errors: string[];
}

export function validatePossibilityResponses(
  responses: Record<string, any>,
  questionIds: string[]
): ValidationResult {
  const missingQuestions: string[] = [];
  const errors: string[] = [];

  // Check if all questions are answered
  for (const qId of questionIds) {
    const response = responses[qId];
    
    if (!response) {
      missingQuestions.push(qId);
      continue;
    }

    // For multi-select, ensure it's an array with at least one item
    if (Array.isArray(response)) {
      if (response.length === 0) {
        missingQuestions.push(qId);
        errors.push(`Question ${qId}: Multi-select must have at least one option selected`);
      }
    } else if (typeof response === 'string') {
      // Single select should be a valid option (A, B, C, or D)
      const validOptions = ['A', 'B', 'C', 'D'];
      if (!validOptions.includes(response)) {
        errors.push(`Question ${qId}: Invalid option value "${response}"`);
      }
    } else {
      // Unknown response type
      errors.push(`Question ${qId}: Invalid response type`);
    }
  }

  return {
    isValid: missingQuestions.length === 0 && errors.length === 0,
    missingQuestions,
    errors,
  };
}

export function getValidationMessage(validation: ValidationResult): string {
  if (validation.isValid) {
    return '';
  }

  if (validation.missingQuestions.length > 0) {
    return `Please answer all questions before submitting. ${validation.missingQuestions.length} question(s) remaining.`;
  }

  if (validation.errors.length > 0) {
    return validation.errors[0];
  }

  return 'Please complete all questions before submitting.';
}

