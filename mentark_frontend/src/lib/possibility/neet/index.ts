/**
 * MENTARK — NEET POSSIBILITY LAYER (EXPORTS)
 */

export * from './types';
export * from './content';
export * from './engine';

import { neetPossibilityQuestionsRepeater } from './questions-repeater';
import { neetPossibilityQuestions12th } from './questions-12th';
import { processNEETPossibility } from './engine';
import type { NEETPossibilityResponses, NEETAttemptType, NEETPossibilityOutput } from './types';

export { neetPossibilityQuestionsRepeater, neetPossibilityQuestions12th, processNEETPossibility };

export function buildNEETPossibilityOutput(
  responses: NEETPossibilityResponses,
  attemptType: NEETAttemptType
): NEETPossibilityOutput {
  return processNEETPossibility(responses, attemptType);
}

