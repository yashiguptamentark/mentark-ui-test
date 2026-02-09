/**
 * Enhanced AI Caller with Task-Specific Model Chains
 * 
 * Provides intelligent model selection with fallback chains optimized for
 * cost-effectiveness, quality, and reliability.
 * 
 * Features:
 * - Timeout protection (30s per model attempt)
 * - Retry logic with exponential backoff (3 attempts per model)
 * - Error categorization (network, rate_limit, api_error, validation_error)
 * - Delay between model attempts to prevent rate limits
 * - Enhanced error responses with retryable flags
 */

import { AIGateway } from '../orchestration/aiGateway';
import { AIGatewayRequest } from '../orchestration/types';
import { AIGatewayResponse } from '../orchestration/types';
import { getModelChain, TaskComplexity, ModelConfig } from './modelStrategy';
import { logger } from '../utils/logger';

export interface EnhancedAICallOptions {
  complexity?: TaskComplexity;
  taskType?: string;
  enhancedPrompt?: boolean;
  customModels?: ModelConfig[];
  timeoutMs?: number; // Default: 30000 (30s)
  maxRetriesPerModel?: number; // Default: 3
}

export enum ErrorType {
  NETWORK = 'network',
  RATE_LIMIT = 'rate_limit',
  TIMEOUT = 'timeout',
  API_ERROR = 'api_error',
  VALIDATION_ERROR = 'validation_error',
  UNKNOWN = 'unknown',
}

export interface CategorizedError {
  type: ErrorType;
  message: string;
  retryable: boolean;
  originalError?: any;
}

export interface EnhancedAIResponse {
  success: boolean;
  content?: string;
  error?: string;
  errorType?: ErrorType;
  retryable?: boolean;
  model_used?: string;
  provider_used?: string;
  attempts?: number;
}

/**
 * Categorize error and determine if it's retryable
 */
function categorizeError(error: any): CategorizedError {
  const errorMessage = error instanceof Error ? error.message : String(error);
  const errorString = errorMessage.toLowerCase();

  // Network errors (retryable)
  if (
    errorString.includes('network') ||
    errorString.includes('fetch') ||
    errorString.includes('econnrefused') ||
    errorString.includes('enotfound') ||
    errorString.includes('timeout') ||
    errorString.includes('econnreset') ||
    error instanceof TypeError && error.message.includes('fetch')
  ) {
    return {
      type: ErrorType.NETWORK,
      message: errorMessage,
      retryable: true,
      originalError: error,
    };
  }

  // Rate limit errors (retryable with backoff)
  if (
    errorString.includes('rate limit') ||
    errorString.includes('429') ||
    errorString.includes('too many requests') ||
    errorString.includes('quota') ||
    errorString.includes('rate_limit')
  ) {
    return {
      type: ErrorType.RATE_LIMIT,
      message: errorMessage,
      retryable: true,
      originalError: error,
    };
  }

  // Timeout errors (retryable)
  if (
    errorString.includes('timeout') ||
    errorString.includes('timed out') ||
    errorString === 'timeout'
  ) {
    return {
      type: ErrorType.TIMEOUT,
      message: errorMessage,
      retryable: true,
      originalError: error,
    };
  }

  // API errors (may or may not be retryable)
  if (
    errorString.includes('api error') ||
    errorString.includes('400') ||
    errorString.includes('401') ||
    errorString.includes('403') ||
    errorString.includes('500') ||
    errorString.includes('502') ||
    errorString.includes('503')
  ) {
    // 5xx errors are retryable, 4xx (except 429) are not
    const isRetryable = errorString.includes('500') || 
                       errorString.includes('502') || 
                       errorString.includes('503');
    return {
      type: ErrorType.API_ERROR,
      message: errorMessage,
      retryable: isRetryable,
      originalError: error,
    };
  }

  // Validation errors (not retryable)
  if (
    errorString.includes('validation') ||
    errorString.includes('invalid') ||
    errorString.includes('malformed') ||
    errorString.includes('parse')
  ) {
    return {
      type: ErrorType.VALIDATION_ERROR,
      message: errorMessage,
      retryable: false,
      originalError: error,
    };
  }

  // Unknown errors (default to not retryable, but log for investigation)
  return {
    type: ErrorType.UNKNOWN,
    message: errorMessage,
    retryable: false,
    originalError: error,
  };
}

/**
 * Sleep utility for delays
 */
function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Call AI with timeout protection
 */
async function callAIWithTimeout(
  aiGateway: AIGateway,
  request: AIGatewayRequest,
  timeoutMs: number
): Promise<AIGatewayResponse> {
  const timeoutPromise = new Promise<AIGatewayResponse>((_, reject) => {
    setTimeout(() => {
      reject(new Error('timeout'));
    }, timeoutMs);
  });

  const aiCallPromise = aiGateway.callAI(request);

  return Promise.race([aiCallPromise, timeoutPromise]);
}

/**
 * Try a single model with retries and timeout
 */
async function tryModelWithRetries(
  modelConfig: ModelConfig,
  request: AIGatewayRequest,
  aiGateway: AIGateway,
  options: {
    timeoutMs: number;
    maxRetries: number;
    taskComplexity: TaskComplexity;
    taskType?: string;
  }
): Promise<{ success: boolean; response?: AIGatewayResponse; error?: CategorizedError; attempts: number }> {
  const { timeoutMs, maxRetries, taskComplexity, taskType } = options;
  
  // Map provider to model_preference for AIGateway
  const modelPreference = modelConfig.provider === 'gemini' ? 'gemini' as const :
                         modelConfig.provider === 'perplexity' ? 'perplexity' as const :
                         undefined; // undefined = OpenAI default
  
  const aiRequest: AIGatewayRequest = {
    ...request,
    model_preference: modelPreference,
    ...({ provider: modelConfig.provider, model: modelConfig.model } as any),
  };

  let lastError: CategorizedError | undefined;
  let attempts = 0;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    attempts = attempt;
    
    try {
      logger.debug(`[EnhancedAICaller] Attempt ${attempt}/${maxRetries} with ${modelConfig.provider}/${modelConfig.model}...`, {
        taskComplexity,
        taskType,
      });

      // Call with timeout protection
      const response = await callAIWithTimeout(aiGateway, aiRequest, timeoutMs);

      if (response.success && response.content && response.content.trim().length > 0) {
        logger.info(`[EnhancedAICaller] Success with ${modelConfig.provider}/${modelConfig.model} (attempt ${attempt})`, {
          provider: modelConfig.provider,
          model: response.model_used || modelConfig.model,
          contentLength: response.content.length,
          taskComplexity,
          attempts,
        });
        return {
          success: true,
          response,
          attempts,
        };
      } else {
        // Empty response - not retryable
        const errorMsg = response.error || 'Empty response';
        lastError = {
          type: ErrorType.VALIDATION_ERROR,
          message: errorMsg,
          retryable: false,
        };
        logger.warn(`[EnhancedAICaller] ${modelConfig.provider}/${modelConfig.model} returned empty response (attempt ${attempt})`, {
          error: errorMsg,
          taskComplexity,
        });
        break; // Don't retry empty responses
      }
    } catch (error) {
      lastError = categorizeError(error);
      
      logger.warn(`[EnhancedAICaller] ${modelConfig.provider}/${modelConfig.model} failed (attempt ${attempt}/${maxRetries}):`, {
        error: lastError.message,
        errorType: lastError.type,
        retryable: lastError.retryable,
        taskComplexity,
      });

      // If not retryable, break immediately
      if (!lastError.retryable) {
        break;
      }

      // If this is not the last attempt, wait with exponential backoff
      if (attempt < maxRetries) {
        const backoffMs = Math.min(1000 * Math.pow(2, attempt - 1), 8000); // 1s, 2s, 4s, max 8s
        logger.debug(`[EnhancedAICaller] Waiting ${backoffMs}ms before retry...`, {
          provider: modelConfig.provider,
          model: modelConfig.model,
          attempt,
        });
        await sleep(backoffMs);
      }
    }
  }

  // All retries exhausted
  return {
    success: false,
    error: lastError,
    attempts,
  };
}

/**
 * Enhanced AI call with task-specific model chains
 * 
 * Automatically selects the best model chain based on task complexity,
 * then tries each model in order until one succeeds.
 * 
 * Features:
 * - 30s timeout per model attempt
 * - 3 retries per model with exponential backoff
 * - Error categorization and retryable detection
 * - 500ms delay between model attempts
 */
export async function callAIWithTaskSpecificFallback(
  request: AIGatewayRequest,
  options: EnhancedAICallOptions = {}
): Promise<EnhancedAIResponse> {
  const { 
    complexity, 
    taskType, 
    customModels,
    timeoutMs = 30000, // 30 seconds default
    maxRetriesPerModel = 3, // 3 retries per model
  } = options;
  
  // Determine complexity if not provided
  const taskComplexity = complexity || (taskType ? 
    require('./modelStrategy').mapTaskToComplexity(taskType) : 
    TaskComplexity.SIMPLE
  );
  
  // Get model chain (use custom if provided, otherwise use strategy)
  const modelChain = customModels || getModelChain(taskComplexity);
  
  const aiGateway = new AIGateway();
  const errors: Array<{ 
    provider: string; 
    model: string; 
    error: string;
    errorType: ErrorType;
    retryable: boolean;
    attempts: number;
  }> = [];

  // Try each model in the chain
  for (let i = 0; i < modelChain.length; i++) {
    const modelConfig = modelChain[i];
    
    const result = await tryModelWithRetries(
      modelConfig,
      request,
      aiGateway,
      {
        timeoutMs,
        maxRetries: maxRetriesPerModel,
        taskComplexity,
        taskType,
      }
    );

    if (result.success && result.response) {
      return {
        success: true,
        content: result.response.content,
        model_used: result.response.model_used || modelConfig.model,
        provider_used: modelConfig.provider,
        attempts: result.attempts,
      };
    } else {
      // Record error
      const errorInfo = result.error || {
        type: ErrorType.UNKNOWN,
        message: 'Unknown error',
        retryable: false,
      };
      
      errors.push({
        provider: modelConfig.provider,
        model: modelConfig.model,
        error: errorInfo.message,
        errorType: errorInfo.type,
        retryable: errorInfo.retryable,
        attempts: result.attempts,
      });

      // Add small delay between model attempts to prevent rate limits
      if (i < modelChain.length - 1) {
        await sleep(500); // 500ms delay between models
      }
    }
  }

  // All models failed
  const allErrorsSummary = errors.map(e => 
    `${e.provider}/${e.model} (${e.errorType}, ${e.attempts} attempts): ${e.error}`
  ).join('; ');
  
  logger.error(`[EnhancedAICaller] All models failed for ${taskComplexity}:`, { 
    errors,
    taskComplexity,
    taskType,
  });
  
  // Determine overall error type (prioritize retryable errors)
  const hasRetryableErrors = errors.some(e => e.retryable);
  const overallErrorType = hasRetryableErrors 
    ? errors.find(e => e.retryable)?.errorType || ErrorType.UNKNOWN
    : errors[0]?.errorType || ErrorType.UNKNOWN;
  
  return {
    success: false,
    error: `All AI models failed: ${allErrorsSummary}`,
    errorType: overallErrorType,
    retryable: hasRetryableErrors,
    attempts: errors.reduce((sum, e) => sum + e.attempts, 0),
  };
}

/**
 * Enhanced prompt builder for better AI responses
 */
export function buildEnhancedPrompt(
  basePrompt: string,
  context: {
    taskType?: string;
    examType?: 'jee' | 'neet' | 'graduate';
    year?: number;
    branch?: string;
    stream?: string;
  } = {}
): string {
  const { taskType, examType, year, branch, stream } = context;
  
  let enhancedPrompt = basePrompt;
  
  // Add context-specific enhancements
  if (examType === 'jee') {
    enhancedPrompt += `\n\nJEE-SPECIFIC CONTEXT:
- Focus on problem-solving speed, numerical accuracy, and strategic chapter prioritization
- Consider JEE Main and Advanced requirements
- Emphasize Mathematics, Physics, and Chemistry (no Biology)
- Time management and efficiency are critical
- Mock test strategy and rank improvement are key priorities`;
  }
  
  if (examType === 'neet') {
    enhancedPrompt += `\n\nNEET-SPECIFIC CONTEXT:
- Focus on Biology, Chemistry, and Physics with equal importance
- Emphasize concept clarity, retention, and application
- Consider NEET exam pattern and time constraints
- Revision strategy and formula retention are critical
- Rank improvement through systematic preparation`;
  }
  
  if (examType === 'graduate') {
    enhancedPrompt += `\n\nGRADUATE ANALYTICS CONTEXT:
- Focus on cognitive patterns and academic readiness
- Consider year-specific challenges and opportunities
- Branch: ${branch || 'Not specified'}
- Year: ${year || 'Not specified'}
${stream ? `- Stream: ${stream}` : ''}
- Emphasize practical, actionable insights
- Avoid prescriptive language, focus on observations`;
  }
  
  // Add JSON format requirement
  if (taskType?.includes('json') || taskType?.includes('structured')) {
    enhancedPrompt += `\n\nOUTPUT REQUIREMENTS:
- Return ONLY valid JSON, no markdown code blocks
- Ensure all required fields are present
- Use consistent naming (snake_case for keys)
- Provide complete, well-structured responses`;
  }
  
  return enhancedPrompt;
}

