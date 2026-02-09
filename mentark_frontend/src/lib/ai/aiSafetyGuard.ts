/**
 * AI Safety Guard
 * 
 * System-wide safety enforcement for all AI outputs.
 * 
 * PURPOSE:
 * Scans AI-generated content for forbidden patterns and violations of system
 * principles before content reaches the UI.
 * 
 * SYSTEM PRINCIPLES ENFORCED:
 * - AI is EXPLANATORY ONLY - never recommends, ranks, or predicts
 * - No prescriptive language ("you should", "you must")
 * - No career recommendations or rankings
 * - No success/failure predictions
 * - No guarantees or promises
 * 
 * WHEN TO APPLY:
 * - Before rendering any AI-generated content in UI
 * - After receiving AI responses from any provider
 * - As final validation layer before display
 * 
 * USAGE:
 * ```typescript
 * const safeContent = guardAIOutput(aiResponse.content, {
 *   contentType: 'dashboard_explanation',
 *   context: { term: 'problem_solving_index' }
 * });
 * ```
 */

/**
 * Content type classification for context-aware fallbacks
 */
import { logger } from '../utils/logger';

export type AIContentType =
  | 'dashboard_explanation'
  | 'career_path_explanation'
  | 'career_blocks'
  | 'career_paths'
  | 'skill_insights'
  | 'deep_research'
  | 'micro_explanation'
  | 'generic';

/**
 * Context information for violation logging and fallback generation
 */
export interface GuardContext {
  /** Content type for context-aware fallbacks */
  contentType?: AIContentType;
  /** Additional context for logging (e.g., term, role_title, user_id) */
  context?: Record<string, string | number>;
  /** Original source/module that generated the content */
  source?: string;
}

/**
 * Safety guard result
 */
export interface GuardResult {
  /** Whether the content passed safety checks */
  passed: boolean;
  /** Safe content (original if passed, fallback if failed) */
  safeContent: string;
  /** Violations detected (empty if passed) */
  violations: string[];
  /** Whether fallback was used */
  usedFallback: boolean;
  /** Metadata about the guard check */
  metadata: {
    checked_at: string;
    content_length: number;
    violation_count: number;
  };
}

/**
 * Forbidden patterns that violate system principles
 * 
 * These patterns indicate prescriptive, evaluative, or predictive language
 * that violates the "AI is explanatory only" principle.
 */
const FORBIDDEN_PATTERNS = [
  // Prescriptive language
  'you should',
  'you must',
  'you need to',
  'you ought to',
  'you have to',
  'you should consider',
  'you should pursue',
  'you should choose',
  
  // Recommendation language
  'recommended',
  'recommendation',
  'recommend',
  'suggest',
  'suggestion',
  'advice',
  'should consider',
  
  // Ranking and evaluation
  'best career',
  'best path',
  'best option',
  'best choice',
  'best fit',
  'ideal career',
  'ideal path',
  'ideal for',
  'perfect fit',
  'perfect match',
  'top choice',
  'top option',
  'right career',
  'right choice',
  'good choice',
  'suitable for',
  
  // Prediction and guarantees
  'guaranteed',
  'guarantee',
  'will succeed',
  'will fail',
  'will become',
  'will get',
  'promised',
  'assured',
  
  // Evaluation and scoring
  'you are good at',
  'you are suited',
  'you are ideal',
  'you are perfect',
  'fits you',
  'matches you',
  'suits you',
  
  // Directive career language
  'choose this',
  'pursue this',
  'follow this path',
  'take this route',
  
  // Ranking language
  'ranking',
  'ranked',
  'top ranked',
  'number one',
  'first choice',
];

/**
 * Guard AI output for safety violations
 * 
 * Scans content for forbidden patterns and returns safe content.
 * If violations are detected, returns fallback content instead.
 * 
 * @param content - AI-generated content to guard
 * @param guardContext - Context information for logging and fallbacks
 * @returns Guard result with safe content and violation information
 * 
 * @example
 * ```typescript
 * // Guard dashboard explanation
 * const result = guardAIOutput(aiResponse.content, {
 *   contentType: 'dashboard_explanation',
 *   context: { term: 'problem_solving_index' },
 *   source: 'generateDashboardSummary'
 * });
 * 
 * if (result.passed) {
 *   // Safe to use original content
 *   displayContent(result.safeContent);
 * } else {
 *   // Use fallback, log violations
 *   displayContent(result.safeContent);
 *   logViolations(result.violations);
 * }
 * ```
 */
export function guardAIOutput(
  content: string,
  guardContext: GuardContext = {}
): GuardResult {
  if (!content || typeof content !== 'string' || content.trim().length === 0) {
    return {
      passed: false,
      safeContent: generateFallbackContent(guardContext),
      violations: ['Empty or invalid content'],
      usedFallback: true,
      metadata: {
        checked_at: new Date().toISOString(),
        content_length: 0,
        violation_count: 1,
      },
    };
  }

  // Normalize content for pattern matching (lowercase, remove extra whitespace)
  const normalizedContent = content.toLowerCase().trim();
  
  // Scan for forbidden patterns
  const violations: string[] = [];
  
  for (const pattern of FORBIDDEN_PATTERNS) {
    if (normalizedContent.includes(pattern.toLowerCase())) {
      violations.push(pattern);
    }
  }

  // If violations detected, use fallback
  if (violations.length > 0) {
    // Log violation for monitoring
    logViolation(violations, guardContext, content);

    return {
      passed: false,
      safeContent: generateFallbackContent(guardContext),
      violations,
      usedFallback: true,
      metadata: {
        checked_at: new Date().toISOString(),
        content_length: content.length,
        violation_count: violations.length,
      },
    };
  }

  // Content passed safety checks
  return {
    passed: true,
    safeContent: content,
    violations: [],
    usedFallback: false,
    metadata: {
      checked_at: new Date().toISOString(),
      content_length: content.length,
      violation_count: 0,
    },
  };
}

/**
 * Guard AI output with JSON parsing
 * 
 * Guards both the raw JSON string and parsed content fields.
 * Useful for structured AI responses.
 * 
 * @param jsonContent - JSON string to guard
 * @param guardContext - Context information
 * @returns Guard result with safe content (stringified JSON or fallback)
 */
export function guardAIOutputJSON(
  jsonContent: string,
  guardContext: GuardContext = {}
): GuardResult {
  // First, guard the raw JSON string
  const rawGuard = guardAIOutput(jsonContent, guardContext);
  if (!rawGuard.passed) {
    return rawGuard;
  }

  // Try to parse and guard individual fields
  try {
    const parsed = JSON.parse(jsonContent);
    
    // Guard all string fields recursively
    const guardedObject = guardObjectFields(parsed, guardContext);
    
    // Check if any violations found in object fields
    const allViolations: string[] = [];
    const hasViolations = checkObjectForViolations(parsed, allViolations);
    
    if (hasViolations) {
      logViolation(allViolations, guardContext, jsonContent);
      return {
        passed: false,
        safeContent: JSON.stringify(generateFallbackJSON(guardContext)),
        violations: allViolations,
        usedFallback: true,
        metadata: {
          checked_at: new Date().toISOString(),
          content_length: jsonContent.length,
          violation_count: allViolations.length,
        },
      };
    }

    // All fields passed
    return {
      passed: true,
      safeContent: JSON.stringify(guardedObject),
      violations: [],
      usedFallback: false,
      metadata: {
        checked_at: new Date().toISOString(),
        content_length: jsonContent.length,
        violation_count: 0,
      },
    };
  } catch (parseError) {
    // If JSON parsing fails, return original guard result
    return rawGuard;
  }
}

/**
 * Check object fields recursively for violations
 */
function checkObjectForViolations(obj: any, violations: string[]): boolean {
  if (typeof obj === 'string') {
    const normalized = obj.toLowerCase();
    for (const pattern of FORBIDDEN_PATTERNS) {
      if (normalized.includes(pattern.toLowerCase())) {
        violations.push(pattern);
        return true;
      }
    }
  } else if (Array.isArray(obj)) {
    for (const item of obj) {
      if (checkObjectForViolations(item, violations)) {
        return true;
      }
    }
  } else if (obj && typeof obj === 'object') {
    for (const value of Object.values(obj)) {
      if (checkObjectForViolations(value, violations)) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Guard object fields recursively (replace violating fields with safe placeholders)
 */
function guardObjectFields(obj: any, context: GuardContext): any {
  if (typeof obj === 'string') {
    const guardResult = guardAIOutput(obj, context);
    return guardResult.safeContent;
  } else if (Array.isArray(obj)) {
    return obj.map(item => guardObjectFields(item, context));
  } else if (obj && typeof obj === 'object') {
    const guarded: any = {};
    for (const [key, value] of Object.entries(obj)) {
      guarded[key] = guardObjectFields(value, context);
    }
    return guarded;
  }
  return obj;
}

/**
 * Generate fallback content based on content type
 */
function generateFallbackContent(context: GuardContext): string {
  const contentType = context.contentType || 'generic';

  switch (contentType) {
    case 'dashboard_explanation':
      return 'This provides information about cognitive and academic patterns based on the analysis.';
    
    case 'career_path_explanation':
    case 'career_blocks':
    case 'career_paths':
      return 'This describes typical career progression patterns observed in similar environments.';
    
    case 'skill_insights':
      return 'This describes common skill development patterns and typical learning experiences.';
    
    case 'deep_research':
      return 'This provides industry context and real-world information about the role.';
    
    case 'micro_explanation':
      const term = context.context?.term || 'this term';
      return `Provides information about ${String(term).replace(/_/g, ' ')}.`;
    
    default:
      return 'This provides informational content based on the analysis.';
  }
}

/**
 * Generate fallback JSON structure based on content type
 */
function generateFallbackJSON(context: GuardContext): any {
  const contentType = context.contentType || 'generic';

  switch (contentType) {
    case 'dashboard_explanation':
      return {
        cognitive_tendencies: 'This describes patterns in cognitive abilities.',
        academic_readiness: 'This describes patterns in academic readiness.',
        learning_patterns: 'This describes typical learning patterns.',
      };
    
    case 'career_blocks':
      return {
        strong: {
          environment_description: 'This describes typical characteristics of strongly aligned environments.',
          typical_working_style: 'This describes common working patterns.',
          learning_pressure_pace: 'This describes typical learning pressure and pace.',
          uncertainty_level: 'This describes typical uncertainty levels.',
        },
        moderate: {
          environment_description: 'This describes typical characteristics of moderately aligned environments.',
          typical_working_style: 'This describes common working patterns.',
          learning_pressure_pace: 'This describes typical learning pressure and pace.',
          uncertainty_level: 'This describes typical uncertainty levels.',
        },
        exploratory: {
          environment_description: 'This describes typical characteristics of exploratory environments.',
          typical_working_style: 'This describes common working patterns.',
          learning_pressure_pace: 'This describes typical learning pressure and pace.',
          uncertainty_level: 'This describes typical uncertainty levels.',
        },
      };
    
    case 'career_paths':
      return {
        strong: [],
        moderate: [],
        exploratory: [],
      };
    
    case 'skill_insights':
      return {
        skills_commonly_built: 'This describes skills commonly developed in these environments.',
        existing_strengths_support: 'This describes how existing strengths typically support these paths.',
        potential_friction: 'This describes areas where friction may typically occur.',
        learning_pressure_description: 'This describes typical learning pressure patterns.',
      };
    
    default:
      return { content: 'Informational content based on the analysis.' };
  }
}

/**
 * Log violation for monitoring and debugging
 */
function logViolation(
  violations: string[],
  context: GuardContext,
  originalContent: string
): void {
  const logData = {
    timestamp: new Date().toISOString(),
    violations,
    contentType: context.contentType || 'unknown',
    source: context.source || 'unknown',
    context: context.context || {},
    contentPreview: originalContent.substring(0, 200), // First 200 chars for debugging
    violationCount: violations.length,
  };

  // Log using logger (handles dev/prod automatically)
  logger.error('[AI Safety Guard] Violation detected', undefined, logData);

  // TODO: In production, send to monitoring/logging service
  // Example: await sendToMonitoringService('ai_safety_violation', logData);
}

/**
 * Quick guard function for simple string content
 * 
 * Convenience function for guarding simple text content without context.
 * 
 * @param content - Content to guard
 * @returns Safe content (original or fallback)
 */
export function quickGuard(content: string): string {
  const result = guardAIOutput(content, { contentType: 'generic' });
  return result.safeContent;
}



