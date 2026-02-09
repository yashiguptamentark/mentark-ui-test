/**
 * AuthProvider Component
 *
 * Initializes the Firebase auth state listener on app mount.
 * Wrap your app with this provider to enable authentication throughout.
 *
 * @module components/auth/AuthProvider
 */

"use client";

import { useEffect, ReactNode } from "react";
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
  const initAuthListener = useAuthStore((state) => state.initAuthListener);

  useEffect(() => {
    // Initialize Firebase auth state listener
    const unsubscribe = initAuthListener();

    // Cleanup on unmount
    return () => {
      unsubscribe();
    };
  }, [initAuthListener]);

  return <>{children}</>;
}

export default AuthProvider;
