import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '../utils/logger';
import { getCached, setCached } from '../redis/cache';
import { parseAIResponse } from './jsonParsingUtils';

/**
 * Shared utility for Perplexity research calls with caching and robust parsing
 */
export async function fetchResearchData<T>(options: {
    cacheKey: string;
    prompt: string;
    ttl?: number; // Default 7 days
    fallback: T;
    logContext: string;
    skip_validation?: boolean;
    model?: string;
}): Promise<T> {
    const { cacheKey, prompt, ttl = 604800, fallback, logContext, skip_validation = true, model = 'sonar-pro' } = options;

    // 1. Try Cache
    try {
        const cached = await getCached<T>(cacheKey);
        if (cached) {
            logger.info(`[${logContext}] Returning cached data`);
            return cached;
        }
    } catch (e) {
        logger.warn(`[${logContext}] Cache fetch error`, { error: e });
    }

    // 2. Call AI
    try {
        const gateway = new AIGateway();
        const response = await gateway.callAI({
            role: 'explanation',
            prompt,
            provider: 'perplexity',
            model,
            skip_validation,
        } as any);

        if (!response.success || !response.content) {
            logger.error(`[${logContext}] AI call failed`, response.error);
            return fallback;
        }

        // 3. Parse Response
        const parsed = parseAIResponse<T>(response.content, {
            logContext,
            fallback
        });

        if (parsed && Object.keys(parsed as any).length > 0) {
            // 4. Set Cache
            try {
                await setCached(cacheKey, parsed, ttl);
            } catch (e) {
                logger.warn(`[${logContext}] Cache set error`, { error: e });
            }
            return parsed;
        }

        return fallback;
    } catch (error) {
        logger.error(`[${logContext}] Error in research request`, error);
        return fallback;
    }
}
