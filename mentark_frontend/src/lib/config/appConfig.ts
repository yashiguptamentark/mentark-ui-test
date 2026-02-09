/**
 * Application Configuration
 * 
 * Centralized configuration management for the analytics application.
 * Supports environment-based configuration with sensible defaults.
 */

import { logger } from '../utils/logger';
import { ANALYTICS_CONFIG, AI_MODEL_DEFAULTS } from '../constants/config';

export interface AppConfig {
  // Supabase
  supabase: {
    url: string;
    anonKey: string;
    serviceRoleKey?: string;
  };

  // AI Services
  ai: {
    openai: {
      apiKey?: string;
      model?: string;
    };
    gemini: {
      apiKey?: string;
      model?: string;
    };
    perplexity: {
      apiKey?: string;
      model?: string;
    };
  };

  // Feature Flags
  features: {
    enableAISuggestions: boolean;
    enableComparativeAnalytics: boolean;
    enableDiagnosticPersistence: boolean;
    enableAcademicAnalysis: boolean;
  };

  // Analytics Settings
  analytics: {
    cacheTimeout: number; // milliseconds
    maxRetries: number;
    enableCaching: boolean;
  };

  // Environment
  env: 'development' | 'production' | 'test';
  isDevelopment: boolean;
  isProduction: boolean;
}

/**
 * Get application configuration from environment variables
 */
export function getAppConfig(): AppConfig {
  const env = (process.env.NODE_ENV || 'development') as 'development' | 'production' | 'test';
  
  return {
    supabase: {
      url: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
      serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
    },
    ai: {
      openai: {
        apiKey: process.env.OPENAI_API_KEY,
        model: process.env.OPENAI_MODEL || AI_MODEL_DEFAULTS.OPENAI,
      },
      gemini: {
        apiKey: process.env.GEMINI_API_KEY,
        model: process.env.GEMINI_MODEL || AI_MODEL_DEFAULTS.GEMINI,
      },
      perplexity: {
        apiKey: process.env.PERPLEXITY_API_KEY,
        model: process.env.PERPLEXITY_MODEL || AI_MODEL_DEFAULTS.PERPLEXITY,
      },
    },
    features: {
      enableAISuggestions: process.env.ENABLE_AI_SUGGESTIONS !== 'false',
      enableComparativeAnalytics: process.env.ENABLE_COMPARATIVE_ANALYTICS === 'true',
      enableDiagnosticPersistence: process.env.ENABLE_DIAGNOSTIC_PERSISTENCE !== 'false',
      enableAcademicAnalysis: process.env.ENABLE_ACADEMIC_ANALYSIS !== 'false',
    },
    analytics: {
      cacheTimeout: parseInt(process.env.ANALYTICS_CACHE_TIMEOUT || String(ANALYTICS_CONFIG.DEFAULT_CACHE_TIMEOUT), 10),
      maxRetries: parseInt(process.env.ANALYTICS_MAX_RETRIES || String(ANALYTICS_CONFIG.DEFAULT_MAX_RETRIES), 10),
      enableCaching: process.env.ENABLE_ANALYTICS_CACHING !== 'false',
    },
    env,
    isDevelopment: env === 'development',
    isProduction: env === 'production',
  };
}

/**
 * Validate that required configuration is present
 */
export function validateConfig(config: AppConfig): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!config.supabase.url) {
    errors.push('NEXT_PUBLIC_SUPABASE_URL is required');
  }

  if (!config.supabase.anonKey) {
    errors.push('NEXT_PUBLIC_SUPABASE_ANON_KEY is required');
  }

  // AI keys are optional (features can be disabled)
  // But if AI features are enabled, at least one key should be present
  if (config.features.enableAISuggestions) {
    const hasAnyAIKey = 
      config.ai.openai.apiKey || 
      config.ai.gemini.apiKey || 
      config.ai.perplexity.apiKey;
    
    if (!hasAnyAIKey) {
      errors.push('At least one AI API key is required when AI suggestions are enabled');
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Get configuration singleton (cached)
 */
let cachedConfig: AppConfig | null = null;

export function getConfig(): AppConfig {
  if (!cachedConfig) {
    cachedConfig = getAppConfig();
    const validation = validateConfig(cachedConfig);
    
    if (!validation.valid) {
      const errorMessage = `Configuration validation failed: ${validation.errors.join(', ')}`;
      
      // In production, throw error immediately
      if (cachedConfig.isProduction) {
        logger.error('Configuration validation failed', new Error(errorMessage), { errors: validation.errors });
        throw new Error(errorMessage);
      }
      
      // In development, log warning but don't throw
      logger.warn('Configuration validation warnings', { errors: validation.errors });
    }
  }
  
  return cachedConfig;
}

/**
 * Reset cached configuration (useful for testing)
 */
export function resetConfig(): void {
  cachedConfig = null;
}




