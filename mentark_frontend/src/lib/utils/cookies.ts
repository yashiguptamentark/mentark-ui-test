/**
 * Cookie Utilities - Hybrid Approach
 * 
 * Provides cookie management for both client and server components.
 * Works alongside sessionStorage for backward compatibility.
 */

// Cookie configuration constants
export const COOKIE_CONFIG = {
  // Cookie names
  USER_ID: 'mentark_user_id',
  ANONYMOUS_ID: 'mentark_anonymous_id',
  SESSION_ID: 'mentark_session_id',
  PAYMENT_SESSION: 'mentark_payment_session',
  
  // Cookie options
  MAX_AGE: {
    USER_ID: 60 * 60 * 24 * 30, // 30 days
    ANONYMOUS_ID: 60 * 60 * 24 * 365, // 1 year
    SESSION_ID: 60 * 60 * 24, // 1 day
    PAYMENT_SESSION: 60 * 60, // 1 hour
  },
  
  // Path and domain
  PATH: '/',
  SAME_SITE: 'lax' as const,
  SECURE: process.env.NODE_ENV === 'production',
} as const;

/**
 * Client-side cookie utilities (for use in client components)
 */
export const clientCookies = {
  /**
   * Set a cookie (client-side)
   */
  set(name: string, value: string, options?: {
    maxAge?: number;
    path?: string;
    sameSite?: 'strict' | 'lax' | 'none';
    secure?: boolean;
  }): void {
    if (typeof document === 'undefined') return;

    const {
      maxAge = COOKIE_CONFIG.MAX_AGE.USER_ID,
      path = COOKIE_CONFIG.PATH,
      sameSite = COOKIE_CONFIG.SAME_SITE,
      secure = COOKIE_CONFIG.SECURE,
    } = options || {};

    const expires = new Date(Date.now() + maxAge * 1000).toUTCString();
    const cookieString = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=${path}; SameSite=${sameSite}${secure ? '; Secure' : ''}`;
    
    document.cookie = cookieString;
  },

  /**
   * Get a cookie (client-side)
   */
  get(name: string): string | null {
    if (typeof document === 'undefined') return null;

    const cookies = document.cookie.split(';');
    for (const cookie of cookies) {
      const [key, value] = cookie.trim().split('=');
      if (key === name) {
        return decodeURIComponent(value);
      }
    }
    return null;
  },

  /**
   * Remove a cookie (client-side)
   */
  remove(name: string, path: string = COOKIE_CONFIG.PATH): void {
    if (typeof document === 'undefined') return;
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=${path};`;
  },

  /**
   * Set user ID cookie (with fallback to sessionStorage)
   */
  setUserId(userId: string): void {
    // Set in cookie
    this.set(COOKIE_CONFIG.USER_ID, userId, {
      maxAge: COOKIE_CONFIG.MAX_AGE.USER_ID,
    });
    
    // Also set in sessionStorage for backward compatibility
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('career-simulation-user-id', userId);
    }
  },

  /**
   * Get user ID (checks cookie first, then sessionStorage)
   */
  getUserId(): string | null {
    // Try cookie first
    const cookieUserId = this.get(COOKIE_CONFIG.USER_ID);
    if (cookieUserId) return cookieUserId;

    // Fallback to sessionStorage
    if (typeof window !== 'undefined') {
      const sessionUserId = sessionStorage.getItem('career-simulation-user-id');
      if (sessionUserId) {
        // Sync to cookie for future use
        this.setUserId(sessionUserId);
        return sessionUserId;
      }
    }

    return null;
  },

  /**
   * Set anonymous ID cookie (with fallback to localStorage)
   */
  setAnonymousId(anonymousId: string): void {
    // Set in cookie
    this.set(COOKIE_CONFIG.ANONYMOUS_ID, anonymousId, {
      maxAge: COOKIE_CONFIG.MAX_AGE.ANONYMOUS_ID,
    });
    
    // Also set in localStorage for backward compatibility
    if (typeof window !== 'undefined') {
      localStorage.setItem('mentark_anonymous_id', anonymousId);
    }
  },

  /**
   * Get anonymous ID (checks cookie first, then localStorage)
   */
  getAnonymousId(): string | null {
    // Try cookie first
    const cookieId = this.get(COOKIE_CONFIG.ANONYMOUS_ID);
    if (cookieId) return cookieId;

    // Fallback to localStorage
    if (typeof window !== 'undefined') {
      const localId = localStorage.getItem('mentark_anonymous_id');
      if (localId) {
        // Sync to cookie for future use
        this.setAnonymousId(localId);
        return localId;
      }
    }

    return null;
  },
};

/**
 * Server-side cookie utilities (for use in API routes and server components)
 */
export function getServerCookies() {
  // Dynamic import to avoid issues in client components
  if (typeof window !== 'undefined') {
    throw new Error('getServerCookies can only be used in server components or API routes');
  }

  // Use Next.js cookies() function
  const { cookies } = require('next/headers');
  return cookies();
}

/**
 * Get user ID from server-side cookies (with fallback to request)
 * Use this in API routes and server components
 */
export async function getServerUserId(req?: Request): Promise<string | null> {
  try {
    const serverCookies = getServerCookies();
    const userId = serverCookies.get(COOKIE_CONFIG.USER_ID);
    
    if (userId?.value) {
      return userId.value;
    }

    // Fallback: try to get from request URL params
    if (req) {
      const url = new URL(req.url);
      const userIdParam = url.searchParams.get('user_id');
      if (userIdParam) return userIdParam;
    }

    return null;
  } catch (error) {
    // If cookies() fails (e.g., in middleware), try request params
    if (req) {
      try {
        const url = new URL(req.url);
        const userIdParam = url.searchParams.get('user_id');
        if (userIdParam) return userIdParam;
      } catch {
        // Ignore
      }
    }
    return null;
  }
}

/**
 * Create user ID cookie header value
 * Returns the Set-Cookie header value to be added to response
 */
export function createUserIdCookie(userId: string): string {
  const maxAge = COOKIE_CONFIG.MAX_AGE.USER_ID;
  const expires = new Date(Date.now() + maxAge * 1000).toUTCString();
  return `${COOKIE_CONFIG.USER_ID}=${encodeURIComponent(userId)}; expires=${expires}; path=${COOKIE_CONFIG.PATH}; SameSite=${COOKIE_CONFIG.SAME_SITE}${COOKIE_CONFIG.SECURE ? '; Secure' : ''}`;
}
