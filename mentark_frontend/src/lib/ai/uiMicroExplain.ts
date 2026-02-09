/**
 * UI Micro-Explanation Module
 * 
 * Ultra-fast tooltip and hover text explanations using Gemini 2.5 Flash.
 * 
 * PURPOSE:
 * Provides quick, concise explanations for UI elements (tooltips, hover text,
 * inline explanations) without affecting core logic or user experience.
 * 
 * USE CASES:
 * - Tooltips on dashboard indices
 * - Hover explanations for technical terms
 * - Small inline help text
 * - Quick context for UI elements
 * 
 * STRICT RULES:
 * - MAX 2 sentences only
 * - NO advice or recommendations
 * - NO career guidance
 * - Fast, cheap, lightweight
 * - Pure informational content
 * 
 * USAGE:
 * ```typescript
 * const explanation = await generateMicroExplanation({
 *   term: 'problem_solving_index',
 *   context: 'cognitive_indices'
 * });
 * ```
 */

import { selectAIModel, AITaskType } from './aiModelRouter';
import { AIGateway } from '../orchestration/aiGateway';
import { logger } from '../utils/logger';

/**
 * Input parameters for micro explanation
 */
export interface MicroExplanationInput {
  /** Term or concept to explain (e.g., "problem_solving_index", "stress_resilience") */
  term: string;
  /** Context/category (e.g., "cognitive_indices", "academic_skills", "career_path") */
  context?: string;
  /** Optional: Additional context for more accurate explanation */
  additional_context?: string;
}

/**
 * Output structure for micro explanation
 */
export interface MicroExplanationOutput {
  /** Concise explanation (max 2 sentences) */
  explanation: string;
  /** Metadata about the explanation */
  metadata: {
    generated_at: string;
    source: 'gemini_micro_explain';
    term: string;
    sentence_count: number;
  };
}

/**
 * Error response for failed explanation
 */
export interface MicroExplanationError {
  error: string;
  details?: string;
  fallback_available: boolean;
}

/**
 * Generate micro explanation using Gemini 2.5 Flash
 * 
 * This function:
 * - Uses Gemini 2.5 Flash for ultra-fast responses
 * - Generates max 2 sentences
 * - Provides pure informational content
 * - Never gives advice or career guidance
 * - Optimized for tooltips and hover text
 * 
 * @param input - Explanation parameters (term, optional context)
 * @returns Concise explanation (max 2 sentences)
 * 
 * @example
 * ```typescript
 * const explanation = await generateMicroExplanation({
 *   term: 'problem_solving_index',
 *   context: 'cognitive_indices'
 * });
 * 
 * console.log(explanation.explanation); // "Problem solving index measures..."
 * ```
 */
export async function generateMicroExplanation(
  input: MicroExplanationInput
): Promise<MicroExplanationOutput | MicroExplanationError> {
  // Validate input
  if (!input.term || input.term.trim().length === 0) {
    return {
      error: 'Missing required input parameter',
      details: 'term is required',
      fallback_available: true,
    };
  }

  // Select AI model via router - ALWAYS uses Gemini 2.5 Flash for micro explanations
  const modelSelection = selectAIModel(AITaskType.UI_MICRO_EXPLANATION);

  try {
    // Build micro explanation prompt (concise, no advice)
    const prompt = buildMicroExplanationPrompt(input);

    // Initialize AI Gateway
    const aiGateway = new AIGateway();

    // Map router provider to model_preference for AIGateway compatibility
    const modelPreference = modelSelection.provider === 'gemini' ? 'gemini' 
                          : modelSelection.provider === 'perplexity' ? 'perplexity'
                          : undefined; // undefined = default to OpenAI (shouldn't happen here)

    // Call Gemini via AIGateway
    const response = await aiGateway.callAI({
      role: 'explanation',
      prompt,
      model_preference: modelPreference,
      ...({ provider: modelSelection.provider, model: modelSelection.model } as any),
      constraints: {
        forbidden_patterns: [
          'you should',
          'you must',
          'recommended',
          'should',
          'advice',
          'career',
          'recommendation',
          'suggest',
          'best',
          'ideal',
        ],
        required_tone: 'neutral',
      },
    });

    if (response.success && response.content) {
      // VALIDATION: Check for forbidden advice/career guidance language
      const forbiddenPatterns = [
        'you should', 'you must', 'recommended', 'should', 'advice',
        'career guidance', 'career advice', 'recommendation', 'suggest',
        'best', 'ideal', 'you need to', 'must do'
      ];
      const lowerContent = response.content.toLowerCase();
      const foundViolations = forbiddenPatterns.filter(pattern => lowerContent.includes(pattern));

      if (foundViolations.length > 0) {
        logger.error('[generateMicroExplanation] Forbidden patterns detected', { violations: foundViolations });
        // Return fallback instead of violating content
        return generateFallbackExplanation(input);
      }

      // ENFORCE: Max 2 sentences limit
      const trimmedContent = response.content.trim();
      const sentences = trimmedContent.split(/[.!?]+\s+/).filter(s => s.length > 0);
      
      if (sentences.length > 2) {
        // Truncate to 2 sentences
        const twoSentences = sentences.slice(0, 2).join('. ');
        // Ensure proper ending punctuation
        const finalExplanation = twoSentences.endsWith('.') ? twoSentences : twoSentences + '.';
        
        return {
          explanation: finalExplanation,
          metadata: {
            generated_at: new Date().toISOString(),
            source: 'gemini_micro_explain',
            term: input.term,
            sentence_count: 2,
          },
        };
      }

      // Ensure proper ending punctuation for 1-2 sentences
      const finalExplanation = trimmedContent.endsWith('.') || 
                              trimmedContent.endsWith('!') || 
                              trimmedContent.endsWith('?') 
                                ? trimmedContent 
                                : trimmedContent + '.';

      return {
        explanation: finalExplanation,
        metadata: {
          generated_at: new Date().toISOString(),
          source: 'gemini_micro_explain',
          term: input.term,
          sentence_count: sentences.length,
        },
      };
    }

    // If AI call failed, return fallback
    return generateFallbackExplanation(input);
  } catch (error) {
    logger.error('[generateMicroExplanation] Error generating explanation', error as Error);
    return {
      error: 'Explanation generation failed',
      details: error instanceof Error ? error.message : String(error),
      fallback_available: true,
    };
  }
}

/**
 * Build micro explanation prompt (concise, no advice)
 * 
 * The prompt explicitly instructs the AI to provide ONLY a brief, factual
 * explanation in maximum 2 sentences without any advice or career guidance.
 */
function buildMicroExplanationPrompt(input: MicroExplanationInput): string {
  const contextPart = input.context ? `Context: ${input.context}. ` : '';
  const additionalContextPart = input.additional_context ? `Additional context: ${input.additional_context}. ` : '';

  return `You are a UI tooltip explanation generator (INFORMATIONAL ONLY - NO ADVICE).

Provide a BRIEF, FACTUAL explanation for this term:

Term: ${input.term}
${contextPart}${additionalContextPart}

CRITICAL REQUIREMENTS:
- MAXIMUM 2 sentences only
- Pure factual information
- NO advice, recommendations, or suggestions
- NO career guidance
- NO "you should", "you must", "recommended"
- Simple, clear language suitable for tooltips

Return ONLY the explanation text (no JSON, no quotes, just the explanation).

Examples of good explanations:
- "Problem solving index measures analytical thinking and structured problem-solving approaches."
- "Stress resilience indicates how well someone typically handles pressure and adapts to challenges."

FORBIDDEN LANGUAGE:
❌ "you should", "recommended", "advice", "career guidance"
❌ "suggest", "best", "ideal", "you need to"
❌ Any recommendation or directive language

ONLY USE:
✅ Factual descriptions ("This measures...", "This indicates...")
✅ Neutral, informative language
✅ Simple, clear sentences`;
}

/**
 * Generate fallback explanation
 * 
 * Returns a safe, generic fallback explanation when Gemini is unavailable
 * or fails. This ensures tooltips always have content.
 */
function generateFallbackExplanation(input: MicroExplanationInput): MicroExplanationOutput {
  // Simple fallback based on term type
  const termLower = input.term.toLowerCase();
  
  let fallbackText = '';
  
  if (termLower.includes('problem') || termLower.includes('solving')) {
    fallbackText = 'Measures analytical thinking and structured problem-solving capabilities.';
  } else if (termLower.includes('stress') || termLower.includes('resilience')) {
    fallbackText = 'Indicates how well someone typically handles pressure and adapts to challenges.';
  } else if (termLower.includes('learning') || termLower.includes('adapt')) {
    fallbackText = 'Reflects ability to acquire new knowledge and adapt to changing situations.';
  } else if (termLower.includes('decision') || termLower.includes('confidence')) {
    fallbackText = 'Shows confidence levels in making decisions and taking action.';
  } else if (termLower.includes('conceptual') || termLower.includes('readiness')) {
    fallbackText = 'Assesses understanding of fundamental concepts and readiness for application.';
  } else if (termLower.includes('practical') || termLower.includes('application')) {
    fallbackText = 'Measures ability to apply theoretical knowledge in practical contexts.';
  } else if (termLower.includes('stability') || termLower.includes('consistency')) {
    fallbackText = 'Indicates consistency and stability in learning and performance patterns.';
  } else {
    // Generic fallback
    fallbackText = `Provides information about ${input.term.replace(/_/g, ' ')}.`;
  }

  return {
    explanation: fallbackText,
    metadata: {
      generated_at: new Date().toISOString(),
      source: 'gemini_micro_explain',
      term: input.term,
      sentence_count: 1,
    },
  };
}



