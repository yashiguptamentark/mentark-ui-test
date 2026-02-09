/**
 * Firebase Module Entry Point
 *
 * Re-exports all Firebase authentication utilities.
 * Import from "@/lib/firebase" for clean imports.
 *
 * @example
 * import { auth, signInWithEmail, signInWithGoogle } from "@/lib/firebase";
 */

// Firebase configuration and instances
export { auth, app, getFirebaseConfig, isFirebaseReady } from "./config";

// Authentication service functions
export {
  // Email/Password
  signUpWithEmail,
  sendEmailVerificationToUser,
  signInWithEmail,
  isEmailVerified,

  // Google Sign-In
  signInWithGoogle,

  // Phone OTP
  initRecaptchaVerifier,
  sendPhoneOTP,
  verifyPhoneOTP,
  clearPhoneOTPState,

  // Sign Out
  logout,

  // Utilities
  getCurrentUser,
} from "./auth";

// Types
export type { AuthResult, AuthErrorDetails, PhoneOTPState } from "./auth";
