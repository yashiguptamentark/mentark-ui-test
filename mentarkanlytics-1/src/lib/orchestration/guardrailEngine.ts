/**
 * GUARDRAIL ENGINE
 * 
 * Pre and post-execution validation.
 * Ensures inputs/outputs conform to schemas and safety constraints.
 */

import { CognitiveMap, GuardrailResult } from './types';

/**
 * Guardrail Engine
 */
export class GuardrailEngine {
  /**
   * Validate input
   */
  validateInput(cognitiveMap: CognitiveMap, signalMetadata?: unknown): GuardrailResult {
    const violations: string[] = [];
    const warnings: string[] = [];

    // Validate cognitive map structure
    if (!cognitiveMap.version) {
      violations.push('Cognitive map missing version');
    }

    if (!cognitiveMap.signals || typeof cognitiveMap.signals !== 'object') {
      violations.push('Cognitive map missing or invalid signals object');
    }

    // Validate signal values are in [0.0, 1.0] range
    if (cognitiveMap.signals) {
      for (const [signalName, value] of Object.entries(cognitiveMap.signals)) {
        if (typeof value !== 'number' || value < 0 || value > 1) {
          violations.push(`Signal ${signalName} has invalid value: ${value} (must be in [0.0, 1.0])`);
        }
      }
    }

    // Check for empty signals
    if (cognitiveMap.signals && Object.keys(cognitiveMap.signals).length === 0) {
      warnings.push('Cognitive map has no signals');
    }

    return {
      passed: violations.length === 0,
      violations,
      warnings,
    };
  }

  /**
   * Validate output
   */
  validateOutput(output: unknown, context?: { module?: string }): GuardrailResult {
    const violations: string[] = [];
    const warnings: string[] = [];

    // Basic structure validation
    if (!output || typeof output !== 'object') {
      violations.push('Output is not an object');
      return { passed: false, violations, warnings };
    }

    // Check for forbidden patterns in string values
    const checkForForbiddenPatterns = (obj: unknown, path = ''): void => {
      if (typeof obj === 'string') {
        const lowerStr = obj.toLowerCase();
        const forbiddenPatterns = [
          'best career',
          'you should',
          'you must',
          'guaranteed',
          'will succeed',
          'will fail',
          'personality type',
        ];

        for (const pattern of forbiddenPatterns) {
          if (lowerStr.includes(pattern)) {
            violations.push(`Forbidden pattern "${pattern}" found in output at ${path}`);
          }
        }
      } else if (Array.isArray(obj)) {
        obj.forEach((item, index) => {
          checkForForbiddenPatterns(item, `${path}[${index}]`);
        });
      } else if (obj && typeof obj === 'object') {
        for (const [key, value] of Object.entries(obj)) {
          checkForForbiddenPatterns(value, path ? `${path}.${key}` : key);
        }
      }
    };

    checkForForbiddenPatterns(output);

    return {
      passed: violations.length === 0,
      violations,
      warnings,
    };
  }

  /**
   * Scan for forbidden patterns
   */
  scanForForbiddenPatterns(content: string): string[] {
    const found: string[] = [];
    const lowerContent = content.toLowerCase();

    const forbiddenPatterns = [
      'best career',
      'you should',
      'you must',
      'recommended career',
      'perfect fit',
      'guaranteed success',
      'will succeed',
      'will fail',
      'personality type',
      'diagnosis',
      'disorder',
    ];

    for (const pattern of forbiddenPatterns) {
      if (lowerContent.includes(pattern)) {
        found.push(pattern);
      }
    }

    return found;
  }
}












