/**
 * BA PSYCHOLOGY YEAR 2 - INDEX
 * 
 * Central export for all BA Psychology Year 2 analytics modules.
 */

// Types
export * from './types';

// Categories
export { computeCategories, getParentConversationPoints, CATEGORY_DEFINITIONS } from './categories';

// Content
export { BA_PSYCH_Y2_SIMULATIONS } from './content';

// Engine
export { computeBAPsychY2Analytics } from './engine';
export type { SignalScores } from './engine';


