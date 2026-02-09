/**
 * JSON Repair Agent
 * Uses gemini-2.5-flash-lite to fix malformed JSON responses
 * Faster than full regeneration (500ms vs 3s)
 */

import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '../utils/logger';
import { z } from 'zod';

export interface RepairResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Repair malformed JSON using AI
 */
export async function repairJSON<T>(
  brokenJSON: string,
  schema: z.ZodSchema<T>,
  error: string
): Promise<RepairResult<T>> {
  const prompt = `You are a JSON repair agent. Fix this broken JSON to match the required schema.

Broken JSON:
${brokenJSON}

Error: ${error}

Schema Requirements:
- Must be valid JSON
- Must contain all required fields
- All array fields must be arrays of strings
- All string fields must be non-empty

Return ONLY valid JSON, no explanations, no markdown, no code blocks. Just the JSON object.`;

  try {
    const gateway = new AIGateway();
    const response = await gateway.callAI({
      prompt,
      provider: 'gemini',
      model: 'gemini-2.5-flash-lite',
      role: 'explanation',
    });

    if (!response.success || !response.content) {
      return {
        success: false,
        error: 'Repair agent failed to generate response',
      };
    }

    // Extract JSON from response (remove markdown if present)
    let jsonString = response.content.trim();
    
    // Remove markdown code blocks if present
    if (jsonString.startsWith('```')) {
      jsonString = jsonString.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
    }

    // Parse JSON
    const parsed = JSON.parse(jsonString);
    
    // Validate against schema
    const validated = schema.parse(parsed);
    
    return {
      success: true,
      data: validated,
    };
  } catch (e) {
    logger.warn('[RepairAgent] Failed to repair JSON', { 
      error: e instanceof Error ? e.message : String(e),
      brokenJSON: brokenJSON.substring(0, 200),
    });
    
    return {
      success: false,
      error: e instanceof Error ? e.message : 'Unknown error',
    };
  }
}

/**
 * Validate and repair JSON in one step
 */
export async function validateAndRepair<T>(
  content: string,
  schema: z.ZodSchema<T>
): Promise<RepairResult<T>> {
  try {
    // Try to parse as JSON first
    let parsed: any;
    try {
      parsed = JSON.parse(content);
    } catch (parseError) {
      // Not valid JSON, try repair
      return await repairJSON(content, schema, `Invalid JSON: ${parseError instanceof Error ? parseError.message : String(parseError)}`);
    }

    // Try to validate
    try {
      const validated = schema.parse(parsed);
      return {
        success: true,
        data: validated,
      };
    } catch (validationError) {
      // Schema validation failed, try repair
      return await repairJSON(content, schema, `Schema validation failed: ${validationError instanceof Error ? validationError.message : String(validationError)}`);
    }
  } catch (e) {
    return {
      success: false,
      error: e instanceof Error ? e.message : 'Unknown error',
    };
  }
}
