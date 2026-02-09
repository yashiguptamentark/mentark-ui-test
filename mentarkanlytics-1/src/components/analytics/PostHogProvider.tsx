"use client";

/**
 * PostHog Analytics Provider
 * 
 * This component initializes PostHog on the client side.
 * It imports the instrumentation-client.ts file to ensure PostHog is properly initialized.
 */

import { useEffect } from 'react';

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Import and execute the instrumentation client code
    // This ensures PostHog is initialized when the component mounts
    import('@/instrumentation-client').catch((error) => {
      // Silently handle import errors in development
      if (process.env.NODE_ENV === 'development') {
        console.warn('[PostHog] Failed to load instrumentation:', error);
      }
    });
  }, []);

  return <>{children}</>;
}
