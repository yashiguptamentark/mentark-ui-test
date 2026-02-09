/**
 * Zustand Auth Store
 *
 * Centralized authentication state management that syncs with Firebase Auth.
 * Uses onAuthStateChanged to keep state in sync with Firebase.
 *
 * Features:
 * - Automatic auth state synchronization
 * - ID token management for backend API calls
 * - Auth method tracking
 * - Loading states for UI
 *
 * @module store/authStore
 */

import { create } from "zustand";
import { onAuthStateChanged, User, getIdToken } from "firebase/auth";
import { auth, isFirebaseReady } from "@/lib/firebase/config";

// ============================================================================
// TYPES
// ============================================================================

/**
 * Authentication methods supported by the application.
 */
export type AuthMethod = "email" | "google" | "phone" | null;

/**
 * Auth store state interface.
 */
export interface AuthState {
  /** Current authenticated user (null if not signed in) */
  user: User | null;

  /** True while Firebase is determining initial auth state */
  loading: boolean;

  /** True while an auth operation is in progress */
  authLoading: boolean;

  /** The method used for the current authentication */
  authMethod: AuthMethod;

  /** Firebase ID token for backend API authentication */
  idToken: string | null;

  /** True if user has verified their email (for email auth) */
  emailVerified: boolean;

  /** Error message from the last auth operation */
  error: string | null;
}

/**
 * Auth store actions interface.
 */
export interface AuthActions {
  /** Initialize auth state listener (call once on app mount) */
  initAuthListener: () => () => void;

  /** Manually refresh the ID token */
  refreshIdToken: () => Promise<string | null>;

  /** Set loading state for auth operations */
  setAuthLoading: (loading: boolean) => void;

  /** Set error message */
  setError: (error: string | null) => void;

  /** Set auth method after successful authentication */
  setAuthMethod: (method: AuthMethod) => void;

  /** Clear all auth state (called on logout) */
  clearAuth: () => void;
}

export type AuthStore = AuthState & AuthActions;

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Determines the auth method based on the user's provider data.
 */
function detectAuthMethod(user: User | null): AuthMethod {
  if (!user) return null;

  const providers = user.providerData;

  if (providers.length === 0) {
    // Phone auth doesn't have provider data in the same way
    if (user.phoneNumber) return "phone";
    return null;
  }

  const providerId = providers[0]?.providerId;

  switch (providerId) {
    case "google.com":
      return "google";
    case "password":
      return "email";
    case "phone":
      return "phone";
    default:
      return null;
  }
}

// ============================================================================
// STORE IMPLEMENTATION
// ============================================================================

/**
 * Zustand auth store with Firebase synchronization.
 *
 * @example
 * // In a component:
 * const { user, loading, idToken } = useAuthStore();
 *
 * // Initialize listener in app root:
 * useEffect(() => {
 *   const unsubscribe = useAuthStore.getState().initAuthListener();
 *   return unsubscribe;
 * }, []);
 *
 * // For backend API calls:
 * const idToken = useAuthStore.getState().idToken;
 * fetch("/api/protected", {
 *   headers: { Authorization: `Bearer ${idToken}` }
 * });
 */
export const useAuthStore = create<AuthStore>((set, get) => ({
  // Initial state
  user: null,
  loading: true, // True until initial auth state is determined
  authLoading: false,
  authMethod: null,
  idToken: null,
  emailVerified: false,
  error: null,

  /**
   * Initializes the Firebase auth state listener.
   * Returns an unsubscribe function that should be called on cleanup.
   *
   * IMPORTANT: Call this once in your app's root component (layout.tsx or _app.tsx).
   */
  initAuthListener: () => {
    // If Firebase is not configured, just set loading to false and return noop
    if (!isFirebaseReady || !auth) {
      console.warn("[AuthStore] Firebase not configured - auth features disabled");
      set({ loading: false });
      return () => {}; // Return no-op unsubscribe function
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // User is signed in
        try {
          // Fetch ID token for backend API calls
          const token = await getIdToken(user);

          set({
            user,
            loading: false,
            authMethod: detectAuthMethod(user),
            idToken: token,
            emailVerified: user.emailVerified,
            error: null,
          });

          // TODO: Backend token verification
          // When you implement Firebase Admin SDK on the backend,
          // verify this token server-side for sensitive operations.
          // Example API route: POST /api/auth/verify-token
          // The backend should call admin.auth().verifyIdToken(token)
        } catch (error) {
          console.error("[AuthStore] Error fetching ID token:", error);
          set({
            user,
            loading: false,
            authMethod: detectAuthMethod(user),
            idToken: null,
            emailVerified: user.emailVerified,
            error: "Failed to fetch authentication token",
          });
        }
      } else {
        // User is signed out
        set({
          user: null,
          loading: false,
          authMethod: null,
          idToken: null,
          emailVerified: false,
          error: null,
        });
      }
    });

    return unsubscribe;
  },

  /**
   * Manually refresh the ID token.
   * Call this before making API calls if the token might be expired.
   * Firebase tokens expire after 1 hour.
   */
  refreshIdToken: async () => {
    if (!isFirebaseReady) {
      return null;
    }

    const { user } = get();

    if (!user) {
      set({ idToken: null });
      return null;
    }

    try {
      // Force refresh the token
      const token = await getIdToken(user, true);
      set({ idToken: token, error: null });
      return token;
    } catch (error) {
      console.error("[AuthStore] Error refreshing ID token:", error);
      set({ error: "Failed to refresh authentication token" });
      return null;
    }
  },

  /**
   * Set loading state during auth operations.
   */
  setAuthLoading: (authLoading: boolean) => {
    set({ authLoading });
  },

  /**
   * Set error message.
   */
  setError: (error: string | null) => {
    set({ error });
  },

  /**
   * Set auth method after successful authentication.
   * Call this from your auth handlers if automatic detection isn't sufficient.
   */
  setAuthMethod: (authMethod: AuthMethod) => {
    set({ authMethod });
  },

  /**
   * Clear all auth state.
   * This is automatically called when Firebase detects sign-out,
   * but can be called manually if needed.
   */
  clearAuth: () => {
    set({
      user: null,
      loading: false,
      authLoading: false,
      authMethod: null,
      idToken: null,
      emailVerified: false,
      error: null,
    });
  },
}));

// ============================================================================
// SELECTOR HOOKS (for performance optimization)
// ============================================================================

/**
 * Select only the user from the store.
 * Use this when you only need the user object.
 */
export const useAuthUser = () => useAuthStore((state) => state.user);

/**
 * Select only the loading state.
 */
export const useAuthLoading = () => useAuthStore((state) => state.loading);

/**
 * Select only the ID token.
 */
export const useAuthToken = () => useAuthStore((state) => state.idToken);

/**
 * Check if user is authenticated.
 */
export const useIsAuthenticated = () => useAuthStore((state) => !!state.user);

/**
 * Check if email is verified (for email auth users).
 */
export const useIsEmailVerified = () => useAuthStore((state) => state.emailVerified);
