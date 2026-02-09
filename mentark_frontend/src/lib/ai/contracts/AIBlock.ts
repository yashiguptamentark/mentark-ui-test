/**
 * CANONICAL AI RESPONSE CONTRACT
 * 
 * This contract MUST be used everywhere AI content is returned.
 * It ensures AI status is always explicit and never ambiguous.
 * 
 * Rules:
 * - Never return null for AI content
 * - Always declare status explicitly
 * - Always include metadata about AI generation
 * - Frontend must use status to determine rendering
 */

export type AIStatus = 'success' | 'fallback' | 'unavailable';

export type AIFailureReason = 
  | 'timeout' 
  | 'rate_limit' 
  | 'parse_error' 
  | 'api_error' 
  | 'invalid_key'
  | 'network_error'
  | 'token_limit'
  | 'unknown';

/**
 * AIBlock - Canonical structure for all AI responses
 * 
 * This ensures:
 * 1. AI status is always explicit (success/fallback/unavailable)
 * 2. Frontend never has to guess AI state
 * 3. Fallback content is clearly marked
 * 4. Errors are observable
 */
export interface AIBlock<T> {
  /** Explicit status - frontend uses this to determine rendering */
  status: AIStatus;
  
  /** The actual AI content (never null, always has fallback if needed) */
  data: T;
  
  /** Which model was used (or 'fallback' if using fallback) */
  model_used: string | 'fallback';
  
  /** Explicit flag - true if fallback content is being used */
  fallback_used: boolean;
  
  /** Reason for fallback (if status is 'fallback') */
  reason?: AIFailureReason;
  
  /** Error message (if status is 'fallback' or 'unavailable') */
  error_message?: string;
  
  /** When this was generated */
  generated_at: string;
  
  /** Optional: Token usage if available */
  token_usage?: {
    input_tokens: number;
    output_tokens: number;
    total_tokens: number;
  };
}

/**
 * Create a successful AI block
 */
export function createAISuccessBlock<T>(
  data: T,
  model_used: string,
  token_usage?: { input_tokens: number; output_tokens: number; total_tokens: number }
): AIBlock<T> {
  return {
    status: 'success',
    data,
    model_used,
    fallback_used: false,
    generated_at: new Date().toISOString(),
    token_usage,
  };
}

/**
 * Create a fallback AI block
 */
export function createAIFallbackBlock<T>(
  data: T,
  reason: AIFailureReason,
  error_message?: string
): AIBlock<T> {
  return {
    status: 'fallback',
    data,
    model_used: 'fallback',
    fallback_used: true,
    reason,
    error_message,
    generated_at: new Date().toISOString(),
  };
}

/**
 * Create an unavailable AI block
 */
export function createAIUnavailableBlock<T>(
  data: T,
  reason: AIFailureReason,
  error_message: string
): AIBlock<T> {
  return {
    status: 'unavailable',
    data,
    model_used: 'unavailable',
    fallback_used: true,
    reason,
    error_message,
    generated_at: new Date().toISOString(),
  };
}

/**
 * Type guard to check if AI block is successful
 */
export function isAISuccess<T>(block: AIBlock<T>): boolean {
  return block.status === 'success' && !block.fallback_used;
}

/**
 * Type guard to check if AI block is using fallback
 */
export function isAIFallback<T>(block: AIBlock<T>): boolean {
  return block.fallback_used || block.status === 'fallback';
}

/**
 * Type guard to check if AI is unavailable
 */
export function isAIUnavailable<T>(block: AIBlock<T>): boolean {
  return block.status === 'unavailable';
}

