/**
 * AI Model Router
 * 
 * Centralized routing layer for AI provider/model selection.
 * 
 * PURPOSE:
 * This module decides WHICH AI model to use based on the task type.
 * It does NOT execute API calls or contain business logic.
 * 
 * PRINCIPLES:
 * - AI is EXPLANATORY ONLY - never computes signals, indices, rankings, or predictions
 * - Routing decisions are hardcoded for consistency and auditability
 * - Model selection based on: cost, performance, safety, task requirements
 * 
 * USAGE:
 * ```typescript
 * const { provider, model } = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
 * // Then use provider/model to call appropriate AI service
 * ```
 */

import { logger } from '@/lib/utils/logger';

/**
 * AI Task Types
 * 
 * Defines the different types of AI tasks in the Career Stimulation Engine.
 * Each task type maps to a specific AI provider/model based on requirements.
 */
export enum AITaskType {
  /**
   * Dashboard Explanation
   * 
   * Brief, concise explanations for dashboard summaries.
   * Requirements: Fast, cost-effective, reliable for structured output.
   */
  DASHBOARD_EXPLANATION = 'DASHBOARD_EXPLANATION',

  /**
   * Career Path Explanation
   * 
   * Detailed, nuanced explanations for career path stages.
   * Requirements: High quality, contextual understanding, structured narratives.
   */
  CAREER_PATH_EXPLANATION = 'CAREER_PATH_EXPLANATION',

  /**
   * Career Deep Research
   * 
   * Research-intensive tasks requiring real-world industry knowledge.
   * Requirements: Up-to-date information, deep context, citation capability.
   */
  CAREER_DEEP_RESEARCH = 'CAREER_DEEP_RESEARCH',

  /**
   * UI Micro Explanation
   * 
   * Quick explanations for UI tooltips and micro-copy.
   * Requirements: Very fast, low cost, simple explanations.
   */
  UI_MICRO_EXPLANATION = 'UI_MICRO_EXPLANATION',
}

/**
 * AI Provider
 * 
 * Supported AI providers in the system.
 */
export type AIProvider = 'openai' | 'gemini' | 'perplexity';

/**
 * AI Model Selection Result
 * 
 * Result of model selection, containing the provider and specific model name.
 */
export interface AIModelSelection {
  provider: AIProvider;
  model: string;
}

/**
 * Select AI Model
 * 
 * Determines which AI provider and model to use based on the task type.
 * 
 * Routing Logic:
 * - DASHBOARD_EXPLANATION → OpenAI GPT-4o-mini
 *   Reason: Cost-effective, fast, reliable for structured JSON output
 *   Cost: ~$0.15/$0.60 per 1M tokens (input/output)
 *   Best for: Simple, structured explanations with consistent formatting
 * 
 * - CAREER_PATH_EXPLANATION → OpenAI GPT-4o
 *   Reason: Highest quality, nuanced understanding, excellent for narrative generation
 *   Cost: ~$2.50/$10 per 1M tokens (input/output)
 *   Best for: Complex, multi-stage explanations requiring depth and coherence
 *   Safety: Strong guardrails against prescriptive language
 * 
 * - CAREER_DEEP_RESEARCH → Perplexity Sonar Pro / Deep Research
 *   Reason: Real-time web access, citation capability, industry knowledge
 *   Cost: ~$0.001 per API call (varies by query complexity)
 *   Best for: Research tasks requiring up-to-date industry information
 *   Safety: Built-in fact-checking and source attribution
 * 
 * - UI_MICRO_EXPLANATION → Gemini 2.5 Flash
 *   Reason: Extremely fast, very low cost, optimized for quick responses
 *   Cost: ~$0.075/$0.30 per 1M tokens (input/output)
 *   Best for: Tooltips, short explanations, micro-copy generation
 * 
 * @param task - The type of AI task to perform
 * @returns Object containing the provider and model name to use
 * 
 * @example
 * ```typescript
 * const selection = selectAIModel(AITaskType.DASHBOARD_EXPLANATION);
 * // Returns: { provider: 'openai', model: 'gpt-4o-mini' }
 * ```
 */
/**
 * Select AI Model (Updated with new models)
 * 
 * Now uses optimized models: GPT-5 series, Gemini 3 series, Perplexity Sonar series
 */
export function selectAIModel(task: AITaskType): AIModelSelection {
  switch (task) {
    case AITaskType.DASHBOARD_EXPLANATION:
      // User's plan: Gemini gemini-2.5-flash-lite (fast, cost-efficient)
      // Will be mapped to gemini-pro (current available model) in AIGateway
      return {
        provider: 'gemini',
        model: 'gemini-2.5-flash-lite', // User's plan model - will map to gemini-pro
      };

    case AITaskType.CAREER_PATH_EXPLANATION:
      // User's plan: OpenAI gpt-5.2 (better reasoning, coding/agentic tasks)
      // Will be mapped to gpt-4o (current available model) in AIGateway
      return {
        provider: 'openai',
        model: 'gpt-5.2', // User's plan model - will map to gpt-4o
      };

    case AITaskType.CAREER_DEEP_RESEARCH:
      // User's plan: Perplexity sonar-deep-research (real-time web access, citations)
      // Best for comprehensive research with exhaustive searches
      return {
        provider: 'perplexity',
        model: 'sonar-deep-research', // Comprehensive research model with exhaustive searches
      };

    case AITaskType.UI_MICRO_EXPLANATION:
      // User's plan: Gemini gemini-2.5-flash-lite (very fast, low cost)
      // Will be mapped to gemini-pro (current available model) in AIGateway
      return {
        provider: 'gemini',
        model: 'gemini-2.5-flash-lite', // User's plan model - will map to gemini-pro
      };

    default:
      // Fallback to cost-effective option
      logger.warn(`[aiModelRouter] Unknown task type: ${task}, defaulting to GPT-4o-mini`);
      return {
        provider: 'openai',
        model: 'gpt-4o-mini', // Fastest, most cost-efficient OpenAI (currently available)
      };
  }
}

/**
 * Get all supported task types
 * 
 * Utility function to retrieve all available task types.
 * Useful for validation, documentation, or UI display.
 * 
 * @returns Array of all AITaskType enum values
 */
export function getAllTaskTypes(): AITaskType[] {
  return Object.values(AITaskType) as AITaskType[];
}

/**
 * Check if a task type is valid
 * 
 * Validates whether a given string represents a valid task type.
 * 
 * @param task - String to validate
 * @returns True if the task type is valid, false otherwise
 */
export function isValidTaskType(task: string): task is AITaskType {
  return Object.values(AITaskType).includes(task as AITaskType);
}

