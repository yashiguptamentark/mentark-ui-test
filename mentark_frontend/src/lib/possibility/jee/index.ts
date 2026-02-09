/**
 * MENTARK — JEE POSSIBILITY LAYER (INDEX)
 * 
 * Main exports for JEE Possibility Layer
 */

export * from './types';
export * from './questions-repeater';
export * from './questions-12th';
export * from './engine';
export * from './content';
export * from './ai-discovery';

// Export 12th-specific builders and generators
export * from './jee12thPossibilityContextBuilder';
export * from './jee12thCategoryContextBuilder';

// Export repeater-specific builders and generators
export * from './jeeRepeaterPossibilityContextBuilder';
export * from './jeeRepeaterCategoryContextBuilder';

import { jeePossibilityQuestionsRepeater } from './questions-repeater';
import { jeePossibilityQuestions12th } from './questions-12th';
import { processJEEPossibility } from './engine';
import type { JEEPossibilityResponses, JEEAttemptType, JEEPossibilityOutput } from './types';

export { jeePossibilityQuestionsRepeater, jeePossibilityQuestions12th, processJEEPossibility };
export { JEE_CATEGORY_LABELS, JEE_CATEGORY_DEEP_DIVE, JEE_SIMULATIONS } from './content';
export { buildEngineeringPossibilityContext, generateAICategoryDiscovery, filterAIDiscovery } from './ai-discovery';

export function buildJEEPossibilityOutput(
  responses: JEEPossibilityResponses,
  attemptType: JEEAttemptType
): JEEPossibilityOutput {
  return processJEEPossibility(responses, attemptType);
}

