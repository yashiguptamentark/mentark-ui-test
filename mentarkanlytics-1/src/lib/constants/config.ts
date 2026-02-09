/**
 * Application Constants
 * 
 * Centralized constants to avoid magic numbers and strings throughout the codebase.
 */

// ==================== API Configuration ====================
export const API_CONFIG = {
  DEFAULT_TIMEOUT: 30000, // 30 seconds
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000, // 1 second
} as const;

// ==================== Analytics Configuration ====================
export const ANALYTICS_CONFIG = {
  DEFAULT_CACHE_TIMEOUT: 300000, // 5 minutes in milliseconds
  DEFAULT_MAX_RETRIES: 3,
  DEFAULT_ENABLE_CACHING: true,
} as const;

// ==================== AI Model Defaults ====================
export const AI_MODEL_DEFAULTS = {
  OPENAI: 'gpt-4o-mini', // Updated from gpt-4 (legacy, expensive) to gpt-4o-mini (current, cost-effective)
  GEMINI: 'gemini-2.5-flash-lite', // Updated from gemini-pro (legacy) to gemini-2.5-flash-lite (current, cost-effective)
  PERPLEXITY: 'pplx-70b-online',
} as const;

// ==================== Academic Year Configuration ====================
export const ACADEMIC_YEAR = {
  MIN: 1,
  MAX: 4,
  SUPPORTED_YEARS: [1, 2, 3, 4] as const,
} as const;

// ==================== Signal Configuration ====================
export const SIGNAL_CONFIG = {
  NORMALIZATION_MIN: -10,
  NORMALIZATION_MAX: 10,
  DEFAULT_VERSION: 1,
} as const;

// ==================== Validation Patterns ====================
export const VALIDATION_PATTERNS = {
  UUID: /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
} as const;

// ==================== Error Messages ====================
export const ERROR_MESSAGES = {
  CONFIGURATION_INVALID: 'Configuration validation failed',
  DATABASE_NOT_CONFIGURED: 'Database not configured',
  MISSING_USER_ID: 'Missing required parameter: user_id',
  MISSING_ACADEMIC_YEAR: 'Missing required parameter: academic_year',
  INVALID_USER_ID_FORMAT: 'Invalid user_id format (must be UUID)',
  INVALID_ACADEMIC_YEAR: 'Invalid academic year',
  API_KEY_MISSING: 'API key is not configured',
  SERVER_SIDE_ONLY: 'This function must be called server-side only. Use an API route instead.',
} as const;

// ==================== HTTP Status Codes ====================
export const HTTP_STATUS = {
  OK: 200,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const;

// ==================== Session Storage Keys ====================
export const STORAGE_KEYS = {
  USER_ID: 'user_id',
  ACADEMIC_YEAR: 'academic_year',
  STREAM: 'stream',
  NEET_DIAGNOSTIC_SIGNALS: 'neet-diagnostic-signals',
  NEET_AI_INSIGHTS: 'neet-ai-insights',
  NEET_RANK_PREDICTION: 'neet-rank-prediction',
  JEE_DIAGNOSTIC_SIGNALS: 'jee-diagnostic-signals',
  JEE_AI_INSIGHTS: 'jee-ai-insights',
  JEE_RANK_PREDICTION: 'jee-rank-prediction',
} as const;

// ==================== Feature Flags ====================
export const FEATURE_FLAGS = {
  ENABLE_AI_SUGGESTIONS: 'ENABLE_AI_SUGGESTIONS',
  ENABLE_COMPARATIVE_ANALYTICS: 'ENABLE_COMPARATIVE_ANALYTICS',
  ENABLE_DIAGNOSTIC_PERSISTENCE: 'ENABLE_DIAGNOSTIC_PERSISTENCE',
  ENABLE_ACADEMIC_ANALYSIS: 'ENABLE_ACADEMIC_ANALYSIS',
} as const;

