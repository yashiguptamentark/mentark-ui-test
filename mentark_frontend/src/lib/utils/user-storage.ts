/**
 * User Storage Utilities - Hybrid Approach
 * 
 * Unified interface for storing/retrieving user data using both
 * cookies (for server-side access) and sessionStorage (for client-side)
 * 
 * This provides backward compatibility while enabling server-side access.
 */

import { clientCookies, COOKIE_CONFIG } from './cookies';

/**
 * User storage keys (matching sessionStorage keys for compatibility)
 */
export const USER_STORAGE_KEYS = {
  USER_ID: 'career-simulation-user-id',
  ANONYMOUS_ID: 'mentark_anonymous_id',
  GRADUATE_CONTEXT: 'graduate-context',
  PAYMENT_SESSION: 'payment-session',
} as const;

/**
 * Set user ID (stores in both cookie and sessionStorage)
 */
export function setUserId(userId: string): void {
  // Store in cookie (for server-side access)
  clientCookies.setUserId(userId);
  
  // Also store in sessionStorage (for backward compatibility)
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(USER_STORAGE_KEYS.USER_ID, userId);
  }
}

/**
 * Get user ID (checks cookie first, then sessionStorage)
 */
export function getUserId(): string | null {
  return clientCookies.getUserId();
}

/**
 * Set anonymous ID (stores in both cookie and localStorage)
 */
export function setAnonymousId(anonymousId: string): void {
  // Store in cookie (for server-side access)
  clientCookies.setAnonymousId(anonymousId);
  
  // Also store in localStorage (for backward compatibility)
  if (typeof window !== 'undefined') {
    localStorage.setItem(USER_STORAGE_KEYS.ANONYMOUS_ID, anonymousId);
  }
}

/**
 * Get anonymous ID (checks cookie first, then localStorage)
 */
export function getAnonymousId(): string | null {
  return clientCookies.getAnonymousId();
}

/**
 * Set graduate context (sessionStorage only - client-side data)
 */
export function setGraduateContext(context: Record<string, unknown>): void {
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(USER_STORAGE_KEYS.GRADUATE_CONTEXT, JSON.stringify(context));
  }
}

/**
 * Get graduate context (sessionStorage only)
 */
export function getGraduateContext(): Record<string, unknown> | null {
  if (typeof window === 'undefined') return null;
  
  const stored = sessionStorage.getItem(USER_STORAGE_KEYS.GRADUATE_CONTEXT);
  if (!stored) return null;
  
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

/**
 * Set payment session (cookie for persistence across redirects)
 */
export function setPaymentSession(sessionData: {
  orderId: string;
  amount: number;
  timestamp: number;
}): void {
  const data = JSON.stringify(sessionData);
  
  // Store in cookie (persists across redirects)
  clientCookies.set(COOKIE_CONFIG.PAYMENT_SESSION, data, {
    maxAge: COOKIE_CONFIG.MAX_AGE.PAYMENT_SESSION,
  });
  
  // Also store in sessionStorage for client-side access
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(USER_STORAGE_KEYS.PAYMENT_SESSION, data);
  }
}

/**
 * Get payment session (checks cookie first, then sessionStorage)
 */
export function getPaymentSession(): {
  orderId: string;
  amount: number;
  timestamp: number;
} | null {
  // Try cookie first
  const cookieData = clientCookies.get(COOKIE_CONFIG.PAYMENT_SESSION);
  if (cookieData) {
    try {
      return JSON.parse(cookieData);
    } catch {
      return null;
    }
  }

  // Fallback to sessionStorage
  if (typeof window !== 'undefined') {
    const sessionData = sessionStorage.getItem(USER_STORAGE_KEYS.PAYMENT_SESSION);
    if (sessionData) {
      try {
        return JSON.parse(sessionData);
      } catch {
        return null;
      }
    }
  }

  return null;
}

/**
 * Clear payment session
 */
export function clearPaymentSession(): void {
  clientCookies.remove(COOKIE_CONFIG.PAYMENT_SESSION);
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(USER_STORAGE_KEYS.PAYMENT_SESSION);
  }
}

/**
 * Clear all user data (for logout/cleanup)
 */
export function clearUserData(): void {
  // Clear cookies
  clientCookies.remove(COOKIE_CONFIG.USER_ID);
  clientCookies.remove(COOKIE_CONFIG.ANONYMOUS_ID);
  clientCookies.remove(COOKIE_CONFIG.PAYMENT_SESSION);
  
  // Clear sessionStorage
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(USER_STORAGE_KEYS.USER_ID);
    sessionStorage.removeItem(USER_STORAGE_KEYS.GRADUATE_CONTEXT);
    sessionStorage.removeItem(USER_STORAGE_KEYS.PAYMENT_SESSION);
  }
  
  // Note: We keep anonymous_id in localStorage for analytics tracking
  // Only clear it if explicitly requested
}
