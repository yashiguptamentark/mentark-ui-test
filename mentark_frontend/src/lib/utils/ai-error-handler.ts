/**
 * Enhanced error handling and retry mechanisms for AI services
 */

export interface AIServiceError {
  service: 'openai' | 'gemini' | 'perplexity' | 'all';
  error: Error;
  retryable: boolean;
  retryAfter?: number; // seconds
}

export interface RetryConfig {
  maxRetries: number;
  initialDelay: number; // ms
  maxDelay: number; // ms
  backoffMultiplier: number;
}

const DEFAULT_RETRY_CONFIG: RetryConfig = {
  maxRetries: 3,
  initialDelay: 1000,
  maxDelay: 10000,
  backoffMultiplier: 2,
};

/**
 * Enhanced retry with exponential backoff and jitter
 */
export async function retryWithBackoffAndJitter<T>(
  fn: () => Promise<T>,
  config: RetryConfig = DEFAULT_RETRY_CONFIG,
  onRetry?: (attempt: number, error: Error) => void
): Promise<T> {
  let lastError: Error | null = null;
  let delay = config.initialDelay;
  
  for (let attempt = 0; attempt <= config.maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      
      // Don't retry on last attempt
      if (attempt === config.maxRetries) {
        break;
      }
      
      // Check if error is retryable
      if (!isRetryableError(error)) {
        throw lastError;
      }
      
      // Call retry callback
      if (onRetry) {
        onRetry(attempt + 1, lastError);
      }
      
      // Calculate delay with jitter
      const jitter = Math.random() * 0.3 * delay; // Add up to 30% jitter
      const delayWithJitter = Math.min(delay + jitter, config.maxDelay);
      
      await new Promise(resolve => setTimeout(resolve, delayWithJitter));
      
      // Exponential backoff
      delay = Math.min(delay * config.backoffMultiplier, config.maxDelay);
    }
  }
  
  throw lastError || new Error('Max retries exceeded');
}

/**
 * Check if an error is retryable
 */
function isRetryableError(error: any): boolean {
  // Network errors
  if (error?.message?.includes('fetch')) return true;
  if (error?.message?.includes('network')) return true;
  
  // HTTP errors
  if (error?.status) {
    // Retry on 5xx errors and rate limits
    if (error.status >= 500) return true;
    if (error.status === 429) return true; // Rate limit
    if (error.status === 408) return true; // Request timeout
  }
  
  // Timeout errors
  if (error?.message?.includes('timeout')) return true;
  
  // Don't retry on 4xx errors (except rate limits)
  if (error?.status >= 400 && error?.status < 500 && error?.status !== 429) {
    return false;
  }
  
  return true;
}

/**
 * Enhanced AI service call with retry and fallback
 */
export async function callAIServiceWithRetry<T>(
  services: Array<{
    name: string;
    fn: () => Promise<T>;
    enabled: boolean;
  }>,
  config: RetryConfig = DEFAULT_RETRY_CONFIG
): Promise<{ result: T; service: string } | null> {
  const enabledServices = services.filter(s => s.enabled);
  
  if (enabledServices.length === 0) {
    throw new Error('No AI services available');
  }
  
  const errors: Array<{ service: string; error: Error }> = [];
  
  // Try each service in order
  for (const service of enabledServices) {
    try {
      const result = await retryWithBackoffAndJitter(
        service.fn,
        config,
        (attempt, error) => {
          console.warn(`[${service.name}] Retry attempt ${attempt}:`, error.message);
        }
      );
      
      if (result) {
        return { result, service: service.name };
      }
    } catch (error) {
      const err = error instanceof Error ? error : new Error(String(error));
      errors.push({ service: service.name, error: err });
      console.error(`[${service.name}] Failed after retries:`, err);
    }
  }
  
  // All services failed
  console.error('All AI services failed:', errors);
  return null;
}

/**
 * Get fallback content when all AI services fail
 */
export function getFallbackAIContent(examType: 'neet' | 'jee', categoryId: string): {
  what_this_path_is: string[];
  who_usually_feels_comfortable: string[];
  what_it_typically_demands: string[];
  what_to_be_mindful_of: string[];
  how_it_can_evolve: string[];
} {
  // Return generic fallback content
  const baseContent = {
    what_this_path_is: [
      'This is a valid career path in the field.',
      'It offers structured educational and professional opportunities.',
    ],
    who_usually_feels_comfortable: [
      'Students with relevant interests and preparation.',
      'Those seeking structured pathways in the field.',
    ],
    what_it_typically_demands: [
      'Consistent effort and commitment.',
      'Alignment with the path\'s core requirements.',
    ],
    what_to_be_mindful_of: [
      'Ensure alignment with your interests and goals.',
      'Consider the practical requirements and demands.',
    ],
    how_it_can_evolve: [
      'Paths typically evolve based on specialization and experience.',
      'Career progression depends on continuous learning and adaptation.',
    ],
  };
  
  return baseContent;
}

/**
 * Format AI error message for user display
 */
export function formatAIErrorMessage(
  errors: Array<{ service: string; error: Error }>,
  examType: 'neet' | 'jee'
): string {
  if (errors.length === 0) {
    return 'Unable to generate AI insights at this time.';
  }
  
  if (errors.length === 1) {
    const service = errors[0].service;
    return `AI insights temporarily unavailable (${service} service issue). Static content is shown instead.`;
  }
  
  return 'AI insights are temporarily unavailable. Showing static content instead.';
}




