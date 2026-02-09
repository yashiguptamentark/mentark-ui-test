/**
 * BA POLITICAL SCIENCE YEAR 1 - INDEX
 *
 * Central export for all BA Political Science Year 1 analytics modules.
 */

// Types
export * from './types';

// Categories
export { computeCategories, getParentConversationPoints, CATEGORY_DEFINITIONS } from './categories';

// Content
export { BA_POLSCI_Y1_SIMULATIONS } from './content';

// Engine
export { computeBAPolSciY1Analytics } from './engine';
export type { SignalScores } from './engine';



