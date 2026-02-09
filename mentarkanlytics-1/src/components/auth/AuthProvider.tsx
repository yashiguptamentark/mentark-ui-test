/**
 * AuthProvider Component
 *
 * Initializes the Firebase auth state listener on app mount.
 * Wrap your app with this provider to enable authentication throughout.
 *
 * @module components/auth/AuthProvider
 */

"use client";

import { useEffect, ReactNode, useRef } from "react";
import { useAuthStore } from "@/store/authStore";

interface AuthProviderProps {
  children: ReactNode;
}

/**
 * AuthProvider initializes Firebase auth state synchronization.
 *
 * Place this component high in your component tree, typically in your root layout.
 *
 * @example
 * // app/layout.tsx
 * import { AuthProvider } from "@/components/auth/AuthProvider";
 *
 * export default function RootLayout({ children }) {
 *   return (
 *     <html>
 *       <body>
 *         <AuthProvider>
 *           {children}
 *         </AuthProvider>
 *       </body>
 *     </html>
 *   );
 * }
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const hasInitialized = useRef(false);
  const unsubscribeRef = useRef<(() => void) | null>(null);

  // CRITICAL FIX: Only initialize auth ONCE after mount
  // Remove initAuthListener from dependency array - it's a stable function from Zustand
  // This prevents infinite re-renders
  useEffect(() => {
    // Skip if already initialized (prevents double initialization)
    if (hasInitialized.current) {
      return;
    }
    
    hasInitialized.current = true;
    
    // Get the function directly from store (don't store in component state)
    const initAuthListener = useAuthStore.getState().initAuthListener;
    
    // Use requestIdleCallback or setTimeout to ensure this runs AFTER React hydration completes
    const initAuth = () => {
      // Initialize Firebase auth state listener
      const unsubscribe = initAuthListener();
      unsubscribeRef.current = unsubscribe;
      return unsubscribe;
    };
    
    // Use requestIdleCallback if available (runs after browser is idle), otherwise setTimeout
    let timeoutId: NodeJS.Timeout | number | null = null;
    
    if (typeof requestIdleCallback !== 'undefined') {
      const idleCallbackId = requestIdleCallback(() => {
        initAuth();
      });
      
      return () => {
        cancelIdleCallback(idleCallbackId);
        if (unsubscribeRef.current) {
          unsubscribeRef.current();
          unsubscribeRef.current = null;
        }
      };
    } else {
      timeoutId = setTimeout(() => {
        initAuth();
      }, 100); // Small delay to ensure hydration completes
      
      return () => {
        if (timeoutId) clearTimeout(timeoutId as NodeJS.Timeout);
        if (unsubscribeRef.current) {
          unsubscribeRef.current();
          unsubscribeRef.current = null;
        }
      };
    }
  }, []); // EMPTY dependency array - only run once on mount

  // CRITICAL: Return children directly without any wrapper that could cause hydration mismatch
  // This ensures server and client render identical HTML
  // Use React.Fragment to avoid any wrapper elements
  return <>{children}</>;
}

export default AuthProvider;
