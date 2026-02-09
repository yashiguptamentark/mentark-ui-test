/**
 * MENTARK — BA GENERAL YEAR 3 (INDEX)
 * 
 * Export all BA Y3 analytics modules.
 */

// Types
export * from './types';

// Questions
export { baY3Questions, BA_Y3_MULTI_SELECT_IDS } from './questions';

// Signals
export { SIGNAL_TO_DOMAIN, SIGNAL_WEIGHTS, scoreToBand, DOMAIN_LABELS } from './signals';

// Engine
export { calculateSignals, calculateDomainScores, computeBAY3Analytics } from './engine';

// Categories
export { CATEGORY_LABELS, computeCategories, getRecommendedCategories } from './categories';

// Content
export {
  BA_SIMULATIONS,
  getSimulationForCategory,
  getRelevantSimulations,
  WHAT_I_WISH_I_KNEW,
  getNext30DaysActions,
  BOUNDARY_STATEMENT,
  CTA_CONTENT,
} from './content';

// AI Discovery
export {
  buildBADiscoveryContext,
  generateAIDiscoveryPrompt,
  parseAIDiscoveryResponse,
  getDiscoveryOrFallback,
  filterAIDiscovery,
  FALLBACK_DISCOVERIES,
  type BAAICategoryDiscovery,
  type BADiscoveryContext,
} from './ai-discovery';


