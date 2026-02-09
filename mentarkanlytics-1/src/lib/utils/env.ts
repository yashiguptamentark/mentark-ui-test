/**
 * Environment Variable Utility
 * 
 * Centralized access to environment variables with validation.
 * Provides type-safe access and clear error messages for missing variables.
 */

/**
 * Get environment variable with validation
 * @param key - Environment variable name
 * @param defaultValue - Optional default value if variable is not set
 * @param required - Whether the variable is required (default: false)
 * @returns The environment variable value or default
 * @throws Error if required variable is missing
 */
export function getEnv(
  key: string,
  defaultValue?: string,
  required: boolean = false
): string {
  const value = process.env[key] ?? defaultValue;
  
  if (required && !value) {
    throw new Error(`Required environment variable ${key} is not set`);
  }
  
  return value || '';
}

/**
 * Get boolean environment variable
 * @param key - Environment variable name
 * @param defaultValue - Default value if variable is not set
 * @returns Boolean value
 */
export function getEnvBoolean(key: string, defaultValue: boolean = false): boolean {
  const value = process.env[key];
  if (!value) return defaultValue;
  return value.toLowerCase() === 'true' || value === '1';
}

/**
 * Get number environment variable
 * @param key - Environment variable name
 * @param defaultValue - Default value if variable is not set
 * @returns Number value
 */
export function getEnvNumber(key: string, defaultValue: number = 0): number {
  const value = process.env[key];
  if (!value) return defaultValue;
  const parsed = Number(value);
  return isNaN(parsed) ? defaultValue : parsed;
}

/**
 * Check if running in development mode
 * Works in both server and client components (Next.js replaces at build time)
 */
export function isDevelopment(): boolean {
  return process.env.NODE_ENV === 'development';
}

/**
 * Check if running in production mode
 * Works in both server and client components (Next.js replaces at build time)
 */
export function isProduction(): boolean {
  return process.env.NODE_ENV === 'production';
}

/**
 * Get API key with validation
 * @param key - API key environment variable name
 * @returns API key value
 * @throws Error if API key is missing
 */
export function getApiKey(key: string): string {
  const value = getEnv(key, undefined, true);
  if (!value) {
    throw new Error(`${key} environment variable is required but not set`);
  }
  return value;
}

// Pre-configured API key getters
export const env = {
  // Supabase
  supabaseUrl: () => getEnv('NEXT_PUBLIC_SUPABASE_URL', undefined, true),
  supabaseAnonKey: () => getEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', undefined, true),
  supabaseServiceRoleKey: () => getEnv('SUPABASE_SERVICE_ROLE_KEY', undefined, true),
  
  // AI API Keys
  openaiApiKey: () => getApiKey('OPENAI_API_KEY'),
  geminiApiKey: () => getApiKey('GEMINI_API_KEY'),
  perplexityApiKey: () => getApiKey('PERPLEXITY_API_KEY'),
  
  // Razorpay
  razorpayKeyId: () => getEnv('RAZORPAY_KEY_ID', undefined, false),
  razorpayKeySecret: () => getEnv('RAZORPAY_KEY_SECRET', undefined, false),
  razorpayPublicKeyId: () => getEnv('NEXT_PUBLIC_RAZORPAY_KEY_ID', undefined, false),
  razorpayWebhookSecret: () => getEnv('RAZORPAY_WEBHOOK_SECRET', undefined, false),
  
  // App Configuration
  appUrl: () => getEnv('NEXT_PUBLIC_APP_URL', 'http://localhost:3000'),
  
  // Feature Flags
  enableAiSuggestions: () => getEnvBoolean('ENABLE_AI_SUGGESTIONS', true),
  enableComparativeAnalytics: () => getEnvBoolean('ENABLE_COMPARATIVE_ANALYTICS', true),
  enableDiagnosticPersistence: () => getEnvBoolean('ENABLE_DIAGNOSTIC_PERSISTENCE', true),
  enableAcademicAnalysis: () => getEnvBoolean('ENABLE_ACADEMIC_ANALYSIS', true),
  
  // Environment checks
  isDevelopment,
  isProduction,
};

