/**
 * JSON Parsing Helper for AI Responses
 * 
 * robustly parses JSON from AI responses, handling markdown blocks,
 * truncation, and common formatting issues.
 */

import { logger } from '../utils/logger';

export function parseAIJSON<T>(content: string): T | null {
  try {
    let cleaned = content.trim();

    // 1. Remove markdown code blocks
    if (cleaned.startsWith('```json')) {
      cleaned = cleaned.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    } else if (cleaned.startsWith('```')) {
      cleaned = cleaned.replace(/^```\s*/, '').replace(/\s*```$/, '');
    }

    // 2. Find the first '{' and last '}' to handle preamble/postamble text
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');

    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      cleaned = cleaned.substring(firstBrace, lastBrace + 1);
    } else {
      // If no braces found, it's likely not a valid JSON object
      logger.warn('[JSONHelper] No JSON object braces found in content');
      return null;
    }

    // 3. Attempt parsing
    return JSON.parse(cleaned) as T;
  } catch (error) {
    logger.error('[JSONHelper] JSON parsing failed', { error, contentSnippet: content.substring(0, 100) });
    return null;
  }
}

/**
 * Validates the structure of the parsed object against a schema or check function
 */
export function validateAIResponse<T>(data: any, validator: (obj: any) => boolean): T | null {
  if (!data) return null;
  if (validator(data)) {
    return data as T;
  }
  logger.warn('[JSONHelper] Validation failed for parsed JSON');
  return null;
}
