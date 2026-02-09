/**
 * BA PSYCHOLOGY YEAR 1 - INDEX
 * 
 * Central export for all BA Psychology Year 1 analytics modules.
 */

// Types
export * from './types';

// Categories
export { computeCategories, getParentConversationPoints, CATEGORY_DEFINITIONS } from './categories';

// Content
export { BA_PSYCH_Y1_SIMULATIONS } from './content';

// Engine
export { computeBAPsychY1Analytics } from './engine';
export type { SignalScores } from './engine';


