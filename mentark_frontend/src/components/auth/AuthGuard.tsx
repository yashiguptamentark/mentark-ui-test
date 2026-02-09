/**
 * AuthGuard Component
 *
 * Protects routes/components from unauthenticated access.
 * Provides flexible redirect and loading state handling.
 *
 * Features:
 * - Blocks children while auth is loading
 * - Blocks children if user is not authenticated
 * - Optional email verification requirement
 * - Injectable redirect logic (no hardcoded routes)
 * - Custom loading and unauthorized UI
 *
 * @module components/auth/AuthGuard
 */

"use client";

import { useEffect, ReactNode } from "react";
import { useAuthStore } from "@/store/authStore";

// ============================================================================
// TYPES
// ============================================================================

export interface AuthGuardProps {
  /** Content to render when authenticated */
  children: ReactNode;

  /** Called when user is not authenticated. Implement redirect logic here. */
  onUnauthenticated?: () => void;

  /** Called when email is not verified (only if requireEmailVerification is true) */
  onEmailNotVerified?: () => void;

  /** Whether to require email verification for access (default: false) */
  requireEmailVerification?: boolean;

  /** Custom loading component (shown while auth state is resolving) */
  loadingComponent?: ReactNode;

  /** Custom unauthorized component (shown when not authenticated, before redirect) */
  unauthorizedComponent?: ReactNode;

  /** Custom unverified component (shown when email not verified) */
  unverifiedComponent?: ReactNode;

  /** If true, renders null instead of loading/unauthorized components (useful for silent checks) */
  silent?: boolean;
}

// ============================================================================
// DEFAULT COMPONENTS
// ============================================================================

/**
 * Default loading state UI.
 * Replace with your own design system component.
 */
function DefaultLoadingComponent() {
  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <div className="flex flex-col items-center gap-3">
        {/* Simple spinner - replace with your loading component */}
        <div className="w-8 h-8 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin" />
        <p className="text-sm text-gray-500">Loading...</p>
      </div>
    </div>
  );
}

/**
 * Default unauthorized state UI.
 * Replace with your own design system component.
 */
function DefaultUnauthorizedComponent() {
  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-800">Access Denied</h2>
        <p className="mt-2 text-gray-600">Please sign in to access this content.</p>
      </div>
    </div>
  );
}

/**
 * Default email not verified UI.
 * Replace with your own design system component.
 */
function DefaultUnverifiedComponent() {
  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-800">Email Verification Required</h2>
        <p className="mt-2 text-gray-600">Please verify your email to access this content.</p>
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENT IMPLEMENTATION
// ============================================================================

/**
 * AuthGuard protects its children from unauthenticated access.
 *
 * @example
 * // Basic usage with redirect
 * import { useRouter } from "next/navigation";
 *
 * function ProtectedPage() {
 *   const router = useRouter();
 *
 *   return (
 *     <AuthGuard
 *       onUnauthenticated={() => router.push("/login")}
 *       requireEmailVerification
 *       onEmailNotVerified={() => router.push("/verify-email")}
 *     >
 *       <YourProtectedContent />
 *     </AuthGuard>
 *   );
 * }
 *
 * @example
 * // With custom loading component
 * <AuthGuard
 *   loadingComponent={<MySpinner />}
 *   onUnauthenticated={() => router.push("/auth")}
 * >
 *   <Dashboard />
 * </AuthGuard>
 *
 * @example
 * // Silent mode (renders nothing while checking)
 * <AuthGuard silent onUnauthenticated={() => router.push("/login")}>
 *   <SensitiveContent />
 * </AuthGuard>
 */
export function AuthGuard({
  children,
  onUnauthenticated,
  onEmailNotVerified,
  requireEmailVerification = false,
  loadingComponent,
  unauthorizedComponent,
  unverifiedComponent,
  silent = false,
}: AuthGuardProps) {
  const { user, loading, emailVerified } = useAuthStore();

  // Handle unauthenticated state
  useEffect(() => {
    // Don't redirect while still loading
    if (loading) return;

    // User not authenticated
    if (!user && onUnauthenticated) {
      onUnauthenticated();
    }
  }, [user, loading, onUnauthenticated]);

  // Handle email verification requirement
  useEffect(() => {
    // Don't check while loading or if user not authenticated
    if (loading || !user) return;

    // Email verification required but not verified
    if (requireEmailVerification && !emailVerified && onEmailNotVerified) {
      onEmailNotVerified();
    }
  }, [user, loading, emailVerified, requireEmailVerification, onEmailNotVerified]);

  // ============================================================================
  // RENDER LOGIC
  // ============================================================================

  // Still loading - show loading state
  if (loading) {
    if (silent) return null;
    return <>{loadingComponent ?? <DefaultLoadingComponent />}</>;
  }

  // Not authenticated - show unauthorized state
  if (!user) {
    if (silent) return null;
    return <>{unauthorizedComponent ?? <DefaultUnauthorizedComponent />}</>;
  }

  // Email verification required but not verified
  if (requireEmailVerification && !emailVerified) {
    if (silent) return null;
    return <>{unverifiedComponent ?? <DefaultUnverifiedComponent />}</>;
  }

  // All checks passed - render children
  return <>{children}</>;
}

// ============================================================================
// CONVENIENCE WRAPPER FOR PAGES
// ============================================================================

/**
 * Higher-order component for protecting entire pages.
 * Useful for wrapping page components in the App Router.
 *
 * @example
 * // app/dashboard/page.tsx
 * "use client";
 * import { withAuthGuard } from "@/components/auth/AuthGuard";
 *
 * function DashboardPage() {
 *   return <div>Protected Dashboard</div>;
 * }
 *
 * export default withAuthGuard(DashboardPage, {
 *   redirectTo: "/login",
 *   requireEmailVerification: true,
 * });
 */
export interface WithAuthGuardOptions {
  /** Route to redirect to when unauthenticated */
  redirectTo?: string;
  /** Whether to require email verification */
  requireEmailVerification?: boolean;
  /** Route to redirect to when email not verified */
  emailVerificationRedirect?: string;
}

export function withAuthGuard<P extends object>(
  Component: React.ComponentType<P>,
  options: WithAuthGuardOptions = {}
) {
  const { redirectTo, requireEmailVerification = false, emailVerificationRedirect } = options;

  return function WrappedComponent(props: P) {
    // NOTE: This requires useRouter from next/navigation
    // We don't import it here to avoid making this file client-only
    // The consuming component should handle redirects

    const handleUnauthenticated = () => {
      if (redirectTo && typeof window !== "undefined") {
        // Fallback redirect using window.location
        // For better UX, use router.push in the parent component
        window.location.href = redirectTo;
      }
    };

    const handleEmailNotVerified = () => {
      const redirect = emailVerificationRedirect || redirectTo;
      if (redirect && typeof window !== "undefined") {
        window.location.href = redirect;
      }
    };

    return (
      <AuthGuard
        onUnauthenticated={handleUnauthenticated}
        onEmailNotVerified={handleEmailNotVerified}
        requireEmailVerification={requireEmailVerification}
      >
        <Component {...props} />
      </AuthGuard>
    );
  };
}

export default AuthGuard;
