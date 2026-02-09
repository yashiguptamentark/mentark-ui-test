/**
 * JEE ANALYTICS AI DESCRIPTIONS
 * 
 * Main entry point for generating and retrieving detailed JEE analytics descriptions.
 */

import { JEEPossibilityOutput } from '@/lib/possibility/jee/types';
import { generateJEEAnalyticsAIDescriptions, JEEAnalyticsAIDescriptions } from './jeeAnalyticsAILanguageLayer';
import { logger } from '@/lib/utils/logger';

/**
 * Main function to generate JEE Analytics AI descriptions.
 * This should be used by the analytics engine to populate the detailed views.
 */
export async function getJEEAnalyticsDescriptions(
    analytics: JEEPossibilityOutput,
    studentName: string | null = null
): Promise<JEEAnalyticsAIDescriptions> {
    try {
        // Attempt dynamic generation via AI Language Layer
        const dynamicDescriptions = await generateJEEAnalyticsAIDescriptions(analytics, studentName);

        // If dynamic generation returns values, return them
        if (Object.keys(dynamicDescriptions).length > 0) {
            return dynamicDescriptions;
        }

        // Fallback to static if dynamic fails
        logger.warn('[JEE] AI generation returned empty, using simple fallbacks');
        return getJEEStaticFallbacks(analytics);
    } catch (error) {
        logger.error('[JEE] Error in getJEEAnalyticsDescriptions', error as Error);
        return getJEEStaticFallbacks(analytics);
    }
}

/**
 * Simple static fallbacks based on existing analytics data if AI is unavailable.
 */
function getJEEStaticFallbacks(analytics: JEEPossibilityOutput): JEEAnalyticsAIDescriptions {
    const fallbacks: JEEAnalyticsAIDescriptions = {};

    if (analytics.engineeringLearningStyle) {
        fallbacks.engineeringLearningStyle = {
            summary: analytics.engineeringLearningStyle.description,
            structured: {
                what_this_means: [analytics.engineeringLearningStyle.study_approach],
                who_typically_shows_this: ['Students with similar analytical patterns'],
                what_it_typically_indicates: ['Your primary learning preference'],
                what_to_be_mindful_of: ['Balance theory with application'],
                how_it_can_evolve: ['Adapt to competitive exam requirements']
            }
        };
    }

    if (analytics.preparationRhythm) {
        fallbacks.preparationRhythm = {
            summary: analytics.preparationRhythm.description,
            structured: {
                what_this_means: [`Rhythm: ${analytics.preparationRhythm.label}`],
                who_typically_shows_this: ['Aspirants with similar preparation endurance'],
                what_it_typically_indicates: ['Your sustainable output level'],
                what_to_be_mindful_of: ['Watch for signs of burnout'],
                how_it_can_evolve: ['Build stamina through regular sessions']
            }
        };
    }

    // Add other basic fallbacks as needed...

    return fallbacks;
}
