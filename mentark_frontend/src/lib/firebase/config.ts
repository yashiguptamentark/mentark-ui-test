/**
 * Firebase Configuration & Initialization
 *
 * This module initializes Firebase for client-side authentication only.
 * Database operations remain with Supabase.
 *
 * Required Environment Variables (add to .env.local):
 * - NEXT_PUBLIC_FIREBASE_API_KEY
 * - NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
 * - NEXT_PUBLIC_FIREBASE_PROJECT_ID
 * - NEXT_PUBLIC_FIREBASE_APP_ID
 *
 * Optional Environment Variables:
 * - NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
 * - NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
 * - NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
 *
 * @module firebase/config
 */

import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";

/**
 * Firebase configuration object populated from environment variables.
 * All variables use NEXT_PUBLIC_ prefix for client-side access in Next.js.
 */
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

/**
 * Validates that all required Firebase environment variables are present.
 * Logs a warning if missing - doesn't throw to allow app to load.
 *
 * NOTE: Next.js doesn't support dynamic process.env[key] access on client-side.
 * We must check each variable directly.
 */
function validateConfig(): boolean {
  const missing: string[] = [];

  // Must check each env var directly - dynamic access doesn't work in Next.js client
  if (!process.env.NEXT_PUBLIC_FIREBASE_API_KEY) missing.push("NEXT_PUBLIC_FIREBASE_API_KEY");
  if (!process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN) missing.push("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN");
  if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) missing.push("NEXT_PUBLIC_FIREBASE_PROJECT_ID");
  if (!process.env.NEXT_PUBLIC_FIREBASE_APP_ID) missing.push("NEXT_PUBLIC_FIREBASE_APP_ID");

  if (missing.length > 0) {
    const errorMessage = `[Firebase] Missing environment variables: ${missing.join(", ")}. Auth features will be disabled.`;
    console.warn(errorMessage);
    return false;
  }

  return true;
}

// Check if Firebase is properly configured
const isFirebaseConfigured = validateConfig();

/**
 * Initialize Firebase App.
 * Uses singleton pattern to prevent multiple initializations in Next.js
 * (important for hot module reloading in development).
 * Returns null if Firebase is not configured.
 */
let app: FirebaseApp | null = null;
let auth: Auth | null = null;

if (isFirebaseConfigured) {
  if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApp();
  }
  
  /**
   * Firebase Auth instance.
   * This is the primary export used throughout the application.
   */
  auth = getAuth(app);
}

/**
 * Check if Firebase is configured and ready to use.
 */
export const isFirebaseReady = isFirebaseConfigured && app !== null;

/**
 * Firebase Auth instance.
 * May be null if Firebase is not configured.
 */
export { auth };

/**
 * Firebase App instance.
 * Exported for advanced use cases (rarely needed).
 * May be null if Firebase is not configured.
 */
export { app };

/**
 * Re-export the config for debugging purposes.
 * NOTE: This exposes API key (which is safe for Firebase client-side config,
 * but avoid logging in production).
 */
export const getFirebaseConfig = () => ({
  ...firebaseConfig,
  // Mask the API key for logging safety
  apiKey: firebaseConfig.apiKey ? "***configured***" : "***missing***",
  isConfigured: isFirebaseConfigured,
});
