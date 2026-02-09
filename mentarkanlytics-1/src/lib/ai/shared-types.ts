/**
 * SHARED TYPES FOR ACADEMIC ANALYTICS AI DESCRIPTIONS
 * 
 * Centralized type definitions to prevent server-side logic (AIGateway, Redis, etc.)
 * from being bundled into client-side components.
 */

export interface StructuredDescription {
    what_this_means: string[];
    who_typically_shows_this: string[];
    what_it_typically_indicates: string[];
    what_to_be_mindful_of: string[];
    how_it_can_evolve: string[];
}

/**
 * Common structure for AI descriptions in graduate analytics dashboards.
 * Individual modules can extend this or use it directly.
 */
export interface BaseAcademicAIDescriptions {
    foundationSnapshot: StructuredDescription | null;
    categoryInsights: Record<string, string> | null;
    resourceSearches: string[] | null;
}
