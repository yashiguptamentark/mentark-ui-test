/**
 * JSON PARSING UTILITIES FOR AI LANGUAGE LAYERS
 * 
 * Robust JSON parsing utilities to handle various AI response formats.
 * These utilities handle:
 * - Markdown code blocks (```json ... ```)
 * - Trailing/leading whitespace
 * - Array vs Object responses
 * - Malformed JSON
 */

import { logger } from '../utils/logger';

/** Max characters of raw AI output to log on JSON parse failure */
const MAX_JSON_LOG_SNIPPET = 600;

/**
 * Parse result type - either successful with parsed data or failed with error
 */
export type ParseResult<T> =
    | { success: true; parsed: T }
    | { success: false; parsed: null; error: Error };

/**
 * Robustly parse JSON from AI responses.
 * Handles markdown code blocks, trailing text, and common malformed output.
 * 
 * @param raw - Raw string from AI response
 * @param logContext - Context string for logging (e.g., "resourceSearches", "careerClusters")
 * @returns ParseResult with either parsed data or error
 */
export function safeParseJSON<T = unknown>(
    raw: string,
    logContext: string
): ParseResult<T> {
    let cleaned = raw.trim();

    // Remove markdown code blocks
    if (cleaned.startsWith('```json')) {
        cleaned = cleaned.replace(/^```json\s*/, '').replace(/\s*```$/m, '');
    } else if (cleaned.startsWith('```')) {
        cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/m, '');
    }
    cleaned = cleaned.trim();

    const tryParse = (candidate: string): ParseResult<T> => {
        try {
            // Remove JS-style comments (// ...) which some models output
            const commentFree = candidate.replace(/\/\/.*$/gm, '');
            const parsed = JSON.parse(commentFree) as T;
            return { success: true, parsed };
        } catch (e) {
            // Try original check just in case comment stripping broke something (unlikely but safe)
            try {
                const parsed = JSON.parse(candidate) as T;
                return { success: true, parsed };
            } catch (retryErr) {
                // Ignore retry error, use original error
            }

            const err = e instanceof Error ? e : new Error(String(e));
            const snippet = candidate.length > MAX_JSON_LOG_SNIPPET
                ? candidate.slice(0, MAX_JSON_LOG_SNIPPET) + '... [truncated]'
                : candidate;

            // Downgrade to WARN since we usually have fallbacks
            logger.warn(`[AI] JSON parse failed (${logContext})`, {
                error: err.message,
                position: (e as SyntaxError & { position?: number })?.position,
                snippet,
            });

            return { success: false, parsed: null, error: err };
        }
    };

    // Try to extract JSON from surrounding text
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    const firstBracket = cleaned.indexOf('[');
    const lastBracket = cleaned.lastIndexOf(']');

    // Try object extraction first
    if (firstBrace >= 0 && lastBrace > firstBrace) {
        const extracted = cleaned.slice(firstBrace, lastBrace + 1);
        const result = tryParse(extracted);
        if (result.success) return result;
    }

    // Try array extraction if object failed or doesn't exist
    if (firstBracket >= 0 && lastBracket > firstBracket && (firstBrace < 0 || firstBracket < firstBrace)) {
        const extracted = cleaned.slice(firstBracket, lastBracket + 1);
        const result = tryParse(extracted);
        if (result.success) return result;
    }

    // Try parsing the whole string as-is
    return tryParse(cleaned);
}

/**
 * Validate and normalize resource searches structure.
 * Handles both simple array format and complex nested format.
 * 
 * @param parsed - Parsed JSON data
 * @param expectedFormat - Expected format: 'simple' (array) or 'nested' (object with career_clusters)
 * @param logContext - Context for logging
 * @returns Normalized structure or null if invalid
 */
export function normalizeResourceSearches<T>(
    parsed: unknown,
    expectedFormat: 'simple' | 'nested',
    logContext: string
): T | null {
    if (!parsed) {
        logger.warn(`[AI] ${logContext}: Parsed data is null or undefined`);
        return null;
    }

    if (expectedFormat === 'simple') {
        // Expected: Array<{ query: string; description: string }>
        if (Array.isArray(parsed)) {
            // Validate array items
            const isValid = parsed.every(
                item =>
                    typeof item === 'object' &&
                    item !== null &&
                    'query' in item &&
                    'description' in item &&
                    typeof item.query === 'string' &&
                    typeof item.description === 'string'
            );

            if (isValid) {
                return parsed as T;
            }

            logger.warn(`[AI] ${logContext}: Array items have invalid structure`);
            return null;
        }

        logger.warn(`[AI] ${logContext}: Expected array but got ${typeof parsed}`);
        return null;
    }

    if (expectedFormat === 'nested') {
        // Expected: { career_clusters: Array<{ cluster_id: string; resources: [...] }> }

        // Check if it's the expected object structure
        if (
            parsed &&
            typeof parsed === 'object' &&
            'career_clusters' in parsed &&
            Array.isArray((parsed as any).career_clusters)
        ) {
            return parsed as T;
        }

        // Handle case where AI returns just the array directly
        if (Array.isArray(parsed)) {
            logger.warn(`[AI] ${logContext}: Received array instead of object, wrapping in expected structure`);
            return { career_clusters: parsed } as T;
        }

        logger.warn(`[AI] ${logContext}: Unexpected structure`, {
            type: typeof parsed,
            hasCareerClusters: parsed && typeof parsed === 'object' && 'career_clusters' in parsed
        });
        return null;
    }

    return null;
}

/**
 * Validate structured description format (5-section format)
 */
export interface StructuredDescription {
    what_this_means: string[];
    who_typically_shows_this: string[];
    what_it_typically_indicates: string[];
    what_to_be_mindful_of: string[];
    how_it_can_evolve: string[];
}

export function validateStructuredDescription(data: unknown): data is StructuredDescription {
    if (!data || typeof data !== 'object') return false;

    const candidate = data as Record<string, unknown>;
    const requiredFields: (keyof StructuredDescription)[] = [
        'what_this_means',
        'who_typically_shows_this',
        'what_it_typically_indicates',
        'what_to_be_mindful_of',
        'how_it_can_evolve'
    ];

    for (const field of requiredFields) {
        const value = candidate[field];
        if (!Array.isArray(value) || value.length === 0) {
            return false;
        }
        if (!value.every((item: unknown) => typeof item === 'string' && item.trim().length > 0)) {
            return false;
        }
    }

    return true;
}

/**
 * Parse and validate AI response with automatic structure normalization
 * 
 * @param raw - Raw AI response string
 * @param options - Parsing options
 * @returns Parsed and validated data or null
 */
export interface ParseOptions<T> {
    logContext: string;
    expectedFormat?: 'simple' | 'nested' | 'object';
    validator?: (data: unknown) => data is T;
    fallback?: T;
}

/**
 * Simple wrapper to extract and parse a JSON object from a string
 */
export function extractJsonObject<T>(raw: string): T | null {
    const result = safeParseJSON<T>(raw, 'extractJsonObject');
    return result.success ? result.parsed : null;
}

export function parseAIResponse<T>(
    raw: string,
    options: ParseOptions<T>
): T | null {
    const { logContext, expectedFormat, validator, fallback } = options;

    // Step 1: Parse JSON
    const parseResult = safeParseJSON<T>(raw, logContext);

    if (!parseResult.success) {
        logger.warn(`[AI] ${logContext}: JSON parsing failed, using fallback`);
        return fallback ?? null;
    }

    const parsed = parseResult.parsed;

    // Step 2: Normalize structure if needed
    if (expectedFormat === 'simple' || expectedFormat === 'nested') {
        const normalized = normalizeResourceSearches<T>(parsed, expectedFormat, logContext);
        if (!normalized) {
            logger.warn(`[AI] ${logContext}: Structure normalization failed, using fallback`);
            return fallback ?? null;
        }
        return normalized;
    }

    // Step 3: Validate if validator provided
    if (validator && !validator(parsed)) {
        logger.warn(`[AI] ${logContext}: Validation failed, using fallback`);
        return fallback ?? null;
    }

    return parsed;
}
