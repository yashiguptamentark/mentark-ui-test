/**
 * Cookie Migration Helper
 * 
 * Utility functions to help migrate from sessionStorage-only to hybrid approach
 * This ensures backward compatibility while enabling cookie usage
 */

import { clientCookies, COOKIE_CONFIG } from './cookies';

/**
 * Sync existing sessionStorage data to cookies
 * Call this on app initialization or user interaction
 */
export function syncStorageToCookies(): void {
  if (typeof window === 'undefined') return;

  // Sync user_id
  const sessionUserId = sessionStorage.getItem('career-simulation-user-id');
  if (sessionUserId) {
    clientCookies.setUserId(sessionUserId);
  }

  // Sync anonymous_id
  const localAnonymousId = localStorage.getItem('mentark_anonymous_id');
  if (localAnonymousId) {
    clientCookies.setAnonymousId(localAnonymousId);
  }
}

/**
 * Get user ID with automatic sync (hybrid approach)
 * Checks cookie first, then sessionStorage, and syncs if found
 */
export function getUserIdWithSync(): string | null {
  // Try cookie first
  const cookieUserId = clientCookies.getUserId();
  if (cookieUserId) return cookieUserId;

  // Fallback to sessionStorage
  if (typeof window !== 'undefined') {
    const sessionUserId = sessionStorage.getItem('career-simulation-user-id');
    if (sessionUserId) {
      // Sync to cookie for future use
      clientCookies.setUserId(sessionUserId);
      return sessionUserId;
    }
  }

  return null;
}

/**
 * Initialize cookie system (call on app load)
 */
export function initializeCookies(): void {
  if (typeof window === 'undefined') return;
  
  // Sync existing data to cookies
  syncStorageToCookies();
  
  // Set up automatic sync on storage events (for cross-tab sync)
  window.addEventListener('storage', (e) => {
    if (e.key === 'career-simulation-user-id' && e.newValue) {
      clientCookies.setUserId(e.newValue);
    }
    if (e.key === 'mentark_anonymous_id' && e.newValue) {
      clientCookies.setAnonymousId(e.newValue);
    }
  });
}
