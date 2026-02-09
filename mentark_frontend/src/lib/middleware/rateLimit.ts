import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit, checkRateLimitWithStrategy, RateLimitStrategy } from '../redis/rateLimit';
import { logger } from '../utils/logger';

export interface RateLimitConfig {
  limit: number;
  windowSeconds: number;
  strategy?: RateLimitStrategy;
  endpoint?: string;
  bypassAdmin?: boolean;
}

/**
 * Extract IP address from request headers
 * Handles proxies, load balancers, and CDNs
 */
export function extractIP(request: NextRequest): string {
  // Check various headers in order of preference
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    // x-forwarded-for can contain multiple IPs, take the first one
    const ips = forwardedFor.split(',').map(ip => ip.trim());
    return ips[0] || 'unknown';
  }

  const realIP = request.headers.get('x-real-ip');
  if (realIP) {
    return realIP;
  }

  const cfConnectingIP = request.headers.get('cf-connecting-ip'); // Cloudflare
  if (cfConnectingIP) {
    return cfConnectingIP;
  }

  const trueClientIP = request.headers.get('true-client-ip'); // Akamai
  if (trueClientIP) {
    return trueClientIP;
  }

  // Fallback to connection remote address (if available)
  const remoteAddr = request.headers.get('x-remote-addr');
  if (remoteAddr) {
    return remoteAddr;
  }

  return 'unknown';
}

/**
 * Extract user ID from request (if available)
 */
export function extractUserId(request: NextRequest): string | null {
  // Try to get from query params
  const url = new URL(request.url);
  const userId = url.searchParams.get('user_id');
  if (userId) {
    return userId;
  }

  // Try to get from headers (if set by auth middleware)
  const headerUserId = request.headers.get('x-user-id');
  if (headerUserId) {
    return headerUserId;
  }

  // Try to get from request body (for POST requests)
  // Note: This would require reading the body, which we avoid here
  // Instead, routes should pass userId explicitly

  return null;
}

/**
 * Check if request should bypass rate limiting (admin users, etc.)
 */
function shouldBypassRateLimit(request: NextRequest, config: RateLimitConfig): boolean {
  if (!config.bypassAdmin) {
    return false;
  }

  // Check for admin header or token
  const adminToken = request.headers.get('x-admin-token');
  const adminSecret = process.env.ADMIN_SECRET;
  
  if (adminToken && adminSecret && adminToken === adminSecret) {
    return true;
  }

  // Check for admin role in headers
  const userRole = request.headers.get('x-user-role');
  if (userRole === 'admin') {
    return true;
  }

  return false;
}

/**
 * Rate limiting middleware with enhanced features
 */
export async function rateLimitMiddleware(
  request: NextRequest,
  limit: number = 100,
  windowSeconds: number = 60,
  config?: Partial<RateLimitConfig>
): Promise<NextResponse | null> {
  const fullConfig: RateLimitConfig = {
    limit,
    windowSeconds,
    strategy: 'sliding-window',
    ...config,
  };

  // Check if request should bypass rate limiting
  if (shouldBypassRateLimit(request, fullConfig)) {
    logger.debug('Rate limit bypassed', { reason: 'admin' });
    return null;
  }

  // Extract identifier (prefer user ID over IP)
  const userId = extractUserId(request);
  const ip = extractIP(request);
  const identifier = userId || ip;

  // Use endpoint-specific identifier if endpoint is provided
  const endpoint = fullConfig.endpoint || 'default';
  const fullIdentifier = fullConfig.endpoint 
    ? `${endpoint}:${identifier}`
    : identifier;

  // Check rate limit
  const result = fullConfig.endpoint
    ? await checkRateLimitWithStrategy(
        identifier,
        endpoint,
        fullConfig.limit,
        fullConfig.windowSeconds,
        fullConfig.strategy
      )
    : await checkRateLimit(
        fullIdentifier,
        fullConfig.limit,
        fullConfig.windowSeconds,
        fullConfig.strategy
      );

  // Add rate limit headers to all responses
  const headers = {
    'X-RateLimit-Limit': fullConfig.limit.toString(),
    'X-RateLimit-Remaining': result.remaining.toString(),
    'X-RateLimit-Reset': result.resetAt.toString(),
    'X-RateLimit-Used': result.current.toString(),
  };

  if (!result.allowed) {
    logger.warn('Rate limit exceeded', {
      identifier,
      endpoint: fullConfig.endpoint,
      limit: fullConfig.limit,
      current: result.current,
    });

    return NextResponse.json(
      {
        error: 'Rate limit exceeded',
        message: `Too many requests. Limit: ${fullConfig.limit} per ${fullConfig.windowSeconds} seconds`,
        resetAt: result.resetAt,
        remaining: result.remaining,
      },
      {
        status: 429,
        headers,
      }
    );
  }

  // Return null to continue, but we'll add headers via a wrapper
  // For now, we'll need routes to manually add headers or use a response wrapper
  return null;
}

/**
 * Create rate limit headers for successful responses
 */
export function createRateLimitHeaders(result: {
  limit: number;
  remaining: number;
  resetAt: number;
  current: number;
}): Record<string, string> {
  return {
    'X-RateLimit-Limit': result.limit.toString(),
    'X-RateLimit-Remaining': result.remaining.toString(),
    'X-RateLimit-Reset': result.resetAt.toString(),
    'X-RateLimit-Used': result.current.toString(),
  };
}

/**
 * Per-endpoint rate limit configuration
 */
export const RATE_LIMITS: Record<string, RateLimitConfig> = {
  'ai-discover-category': {
    limit: 10,
    windowSeconds: 60,
    strategy: 'sliding-window',
    endpoint: 'ai-discover-category',
  },
  'stimulation': {
    limit: 5,
    windowSeconds: 60,
    strategy: 'sliding-window',
    endpoint: 'stimulation',
  },
  'career-stimulation': {
    limit: 20,
    windowSeconds: 60,
    strategy: 'sliding-window',
    endpoint: 'career-stimulation',
  },
  'career-stimulation-options': {
    limit: 30,
    windowSeconds: 60,
    strategy: 'sliding-window',
    endpoint: 'career-stimulation-options',
  },
  'analytics': {
    limit: 30,
    windowSeconds: 60,
    strategy: 'sliding-window',
    endpoint: 'analytics',
  },
  'career-paths': {
    limit: 20,
    windowSeconds: 60,
    strategy: 'sliding-window',
    endpoint: 'career-paths',
  },
  'diagnostics': {
    limit: 10,
    windowSeconds: 60,
    strategy: 'sliding-window',
    endpoint: 'diagnostics',
  },
  'possibility': {
    limit: 10,
    windowSeconds: 60,
    strategy: 'sliding-window',
    endpoint: 'possibility',
  },
  'profile': {
    limit: 30,
    windowSeconds: 60,
    strategy: 'sliding-window',
    endpoint: 'profile',
  },
  'payments': {
    limit: 10,
    windowSeconds: 60,
    strategy: 'sliding-window',
    endpoint: 'payments',
  },
  'payments-verify': {
    limit: 20,
    windowSeconds: 60,
    strategy: 'sliding-window',
    endpoint: 'payments-verify',
  },
  'graduate': {
    limit: 30,
    windowSeconds: 60,
    strategy: 'sliding-window',
    endpoint: 'graduate',
  },
  'context': {
    limit: 30,
    windowSeconds: 60,
    strategy: 'sliding-window',
    endpoint: 'context',
  },
  'export-report': {
    limit: 5,
    windowSeconds: 60,
    strategy: 'sliding-window',
    endpoint: 'export-report',
  },
};
