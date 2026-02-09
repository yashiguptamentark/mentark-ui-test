/**
 * AI Model Strategy
 * 
 * Comprehensive model selection strategy with task-specific fallback chains.
 * Optimized for cost-effectiveness, quality, and reliability across all providers.
 */

export type AIProvider = 'openai' | 'gemini' | 'perplexity';

export interface ModelConfig {
  provider: AIProvider;
  model: string;
  description?: string;
}

export enum TaskComplexity {
  /** Simple JSON generation, structured outputs */
  SIMPLE = 'SIMPLE',
  /** Complex explanations, narratives, multi-stage content */
  COMPLEX = 'COMPLEX',
  /** Structured insights with arrays and nested data */
  STRUCTURED = 'STRUCTURED',
  /** Research tasks requiring real-world knowledge */
  RESEARCH = 'RESEARCH',
  /** Dashboard summaries, simple explanations */
  DASHBOARD = 'DASHBOARD',
  /** UI tooltips, micro-copy, short text */
  UI_MICRO = 'UI_MICRO',
}

/**
 * Model chains optimized for each task complexity
 * Order: Primary (cost-effective) → Fallback 1 → Fallback 2
 */
/**
 * MODEL_STRATEGY - Uses exact models from user's plan
 * These models will be mapped to currently available models in AIGateway
 */
export const MODEL_STRATEGY: Record<TaskComplexity, ModelConfig[]> = {
  // Simple JSON Generation (role descriptions, path names, alignment explanations)
  // User's plan: OpenAI gpt-5-nano, Gemini gemini-2.5-flash-lite (Perplexity sonar removed temporarily)
  [TaskComplexity.SIMPLE]: [
    { provider: 'openai', model: 'gpt-5-nano', description: 'Fastest, cheapest, excellent JSON compliance' },
    { provider: 'gemini', model: 'gemini-2.5-flash-lite', description: 'Ultra-fast, cost-efficient, structured outputs' },
    { provider: 'openai', model: 'gpt-5-nano', description: 'Fallback: Fastest OpenAI model' },
  ],

  // Complex Explanations (multi-stage narratives, career paths)
  // User's plan: OpenAI gpt-5.2, Gemini gemini-3-pro-preview, gemini-2.5-pro
  // Perplexity sonar-reasoning-pro for multi-step reasoning tasks
  [TaskComplexity.COMPLEX]: [
    { provider: 'openai', model: 'gpt-5.2', description: 'Best for coding/agentic tasks, superior reasoning' },
    { provider: 'gemini', model: 'gemini-3-pro-preview', description: 'Most intelligent multimodal, powerful agentic' },
    { provider: 'gemini', model: 'gemini-2.5-pro', description: 'State-of-the-art thinking, complex reasoning' },
    { provider: 'perplexity', model: 'sonar-reasoning-pro', description: 'Precise reasoning offering with Chain of Thought (CoT) - for multi-step analysis' },
  ],

  // Structured Insights (actionable insights with arrays)
  // User's plan: OpenAI gpt-5-mini, Gemini gemini-2.5-flash
  // Perplexity sonar-pro for complex queries with grounding
  [TaskComplexity.STRUCTURED]: [
    { provider: 'openai', model: 'gpt-5-mini', description: 'Faster, cost-efficient, well-defined tasks' },
    { provider: 'gemini', model: 'gemini-2.5-flash', description: 'Best price-performance, thinking capability' },
    { provider: 'perplexity', model: 'sonar-pro', description: 'Advanced search with grounding - for complex queries with citations' },
    { provider: 'gemini', model: 'gemini-2.5-pro', description: 'Fallback: Strong reasoning for complex queries' },
  ],

  // Deep Research (industry knowledge, job market data)
  // User's plan: Perplexity sonar-deep-research for comprehensive research
  // Perplexity models: sonar (quick), sonar-pro (complex), sonar-reasoning-pro (reasoning), sonar-deep-research (comprehensive)
  [TaskComplexity.RESEARCH]: [
    { provider: 'perplexity', model: 'sonar-deep-research', description: 'Comprehensive research with exhaustive searches and detailed reports' },
    { provider: 'perplexity', model: 'sonar-pro', description: 'Advanced search with grounding and citations' },
    { provider: 'gemini', model: 'gemini-3-flash-preview', description: 'Superior search and grounding, frontier intelligence' },
    { provider: 'gemini', model: 'gemini-2.5-pro', description: 'State-of-the-art thinking, comprehensive research' },
    { provider: 'openai', model: 'gpt-4o', description: 'High-quality research with excellent reasoning' },
  ],

  // Dashboard Explanations (simple structured JSON)
  // User's plan: Gemini gemini-2.5-flash-lite, OpenAI gpt-5-nano (Perplexity sonar removed temporarily)
  [TaskComplexity.DASHBOARD]: [
    { provider: 'gemini', model: 'gemini-2.5-flash-lite', description: 'Fastest, most cost-efficient' },
    { provider: 'openai', model: 'gpt-5-nano', description: 'Fastest, most cost-efficient OpenAI' },
    { provider: 'gemini', model: 'gemini-2.5-flash', description: 'Fallback: Best price-performance' },
  ],

  // UI Micro Explanations (tooltips, short text)
  // User's plan: Gemini gemini-2.5-flash-lite, OpenAI gpt-5-nano
  // Note: gemini-2.0-flash-lite discontinued March 31, 2026 - migrated to gemini-2.5-flash-lite
  [TaskComplexity.UI_MICRO]: [
    { provider: 'gemini', model: 'gemini-2.5-flash-lite', description: 'Ultra-fast, optimized for high throughput' },
    { provider: 'openai', model: 'gpt-5-nano', description: 'Fastest OpenAI model' },
    { provider: 'gemini', model: 'gemini-2.5-flash', description: 'Fast workhorse, cost-efficient (migrated from 2.0)' },
  ],
};

/**
 * Get model chain for a specific task complexity
 */
export function getModelChain(complexity: TaskComplexity): ModelConfig[] {
  return MODEL_STRATEGY[complexity] || MODEL_STRATEGY[TaskComplexity.SIMPLE];
}

/**
 * Get primary model (first in chain)
 */
export function getPrimaryModel(complexity: TaskComplexity): ModelConfig {
  const chain = getModelChain(complexity);
  return chain[0];
}

/**
 * Map legacy task types to new complexity levels
 */
export function mapTaskToComplexity(taskType: string): TaskComplexity {
  const task = taskType.toLowerCase();
  
  if (task.includes('research') || task.includes('deep')) {
    return TaskComplexity.RESEARCH;
  }
  
  if (task.includes('career_path') || task.includes('complex') || task.includes('narrative')) {
    return TaskComplexity.COMPLEX;
  }
  
  if (task.includes('insights') || task.includes('structured') || task.includes('actionable')) {
    return TaskComplexity.STRUCTURED;
  }
  
  if (task.includes('dashboard') || task.includes('summary')) {
    return TaskComplexity.DASHBOARD;
  }
  
  if (task.includes('micro') || task.includes('tooltip') || task.includes('ui')) {
    return TaskComplexity.UI_MICRO;
  }
  
  // Default to simple for JSON generation
  return TaskComplexity.SIMPLE;
}

