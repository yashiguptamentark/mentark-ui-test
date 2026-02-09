/**
 * Firebase Authentication Service Layer
 *
 * Provides all authentication methods using Firebase v9+ modular SDK.
 * This module is UI-agnostic and can be used with any React component.
 *
 * Supported auth methods:
 * - Email/Password with email verification
 * - Google Sign-In (popup)
 * - Phone OTP (SMS)
 *
 * @module firebase/auth
 */

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  signInWithPopup,
  signInWithPhoneNumber,
  signOut,
  GoogleAuthProvider,
  RecaptchaVerifier,
  ConfirmationResult,
  UserCredential,
  User,
  AuthError,
} from "firebase/auth";
import { auth, isFirebaseReady } from "./config";

// ============================================================================
// TYPES
// ============================================================================

/**
 * Standardized auth result returned by all auth methods.
 */
export interface AuthResult {
  success: boolean;
  user: User | null;
  error: AuthErrorDetails | null;
}

/**
 * Structured error details for auth operations.
 */
export interface AuthErrorDetails {
  code: string;
  message: string;
  originalError?: AuthError;
}

/**
 * Phone OTP verification state.
 */
export interface PhoneOTPState {
  confirmationResult: ConfirmationResult | null;
  verifier: RecaptchaVerifier | null;
}

// ============================================================================
// ERROR HANDLING
// ============================================================================

/**
 * Maps Firebase auth error codes to user-friendly messages.
 * Extend this map as needed for your application.
 */
const AUTH_ERROR_MESSAGES: Record<string, string> = {
  // Email/Password errors
  "auth/email-already-in-use": "This email is already registered. Please sign in instead.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/weak-password": "Password should be at least 6 characters.",
  "auth/user-not-found": "No account found with this email. Please sign up.",
  "auth/wrong-password": "Incorrect password. Please try again.",
  "auth/invalid-credential": "Invalid credentials. Please check your email and password.",
  "auth/too-many-requests": "Too many failed attempts. Please try again later.",

  // Google Sign-In errors
  "auth/popup-blocked": "Sign-in popup was blocked. Please allow popups for this site.",
  "auth/popup-closed-by-user": "Sign-in was cancelled. Please try again.",
  "auth/cancelled-popup-request": "Sign-in was cancelled.",
  "auth/account-exists-with-different-credential":
    "An account already exists with this email using a different sign-in method.",

  // Phone OTP errors
  "auth/invalid-phone-number": "Please enter a valid phone number with country code.",
  "auth/missing-phone-number": "Phone number is required.",
  "auth/quota-exceeded": "SMS quota exceeded. Please try again later or use a different sign-in method.",
  "auth/invalid-verification-code": "Invalid verification code. Please try again.",
  "auth/code-expired": "Verification code has expired. Please request a new one.",
  "auth/captcha-check-failed": "reCAPTCHA verification failed. Please try again.",

  // General errors
  "auth/network-request-failed": "Network error. Please check your connection.",
  "auth/internal-error": "An internal error occurred. Please try again.",
  "auth/user-disabled": "This account has been disabled. Please contact support.",
};

/**
 * Converts Firebase AuthError to structured AuthErrorDetails.
 */
function handleAuthError(error: unknown): AuthErrorDetails {
  const authError = error as AuthError;
  const code = authError?.code || "auth/unknown-error";
  const message = AUTH_ERROR_MESSAGES[code] || authError?.message || "An unexpected error occurred.";

  return {
    code,
    message,
    originalError: authError,
  };
}

/**
 * Creates a successful AuthResult.
 */
function successResult(user: User): AuthResult {
  return { success: true, user, error: null };
}

/**
 * Creates a failed AuthResult.
 */
function errorResult(error: unknown): AuthResult {
  return { success: false, user: null, error: handleAuthError(error) };
}

/**
 * Returns an error result when Firebase is not configured.
 */
function notConfiguredResult(): AuthResult {
  return {
    success: false,
    user: null,
    error: {
      code: "auth/not-configured",
      message: "Firebase is not configured. Please add Firebase environment variables.",
    },
  };
}

// ============================================================================
// EMAIL/PASSWORD AUTHENTICATION
// ============================================================================

/**
 * Creates a new user account with email and password.
 * Automatically sends email verification after successful signup.
 *
 * @param email - User's email address
 * @param password - User's password (min 6 characters)
 * @returns AuthResult with user or error
 *
 * @example
 * const result = await signUpWithEmail("user@example.com", "securePassword123");
 * if (result.success) {
 *   console.log("Verification email sent to:", result.user?.email);
 * } else {
 *   console.error(result.error?.message);
 * }
 */
export async function signUpWithEmail(email: string, password: string): Promise<AuthResult> {
  if (!isFirebaseReady || !auth) return notConfiguredResult();

  try {
    const userCredential: UserCredential = await createUserWithEmailAndPassword(auth, email, password);

    // Immediately send verification email after signup
    await sendEmailVerification(userCredential.user);

    return successResult(userCredential.user);
  } catch (error) {
    return errorResult(error);
  }
}

/**
 * Sends email verification to the currently signed-in user.
 * Use this to resend verification if the user didn't receive it.
 *
 * @returns AuthResult indicating success or failure
 *
 * @example
 * const result = await sendEmailVerificationToUser();
 * if (result.success) {
 *   console.log("Verification email sent!");
 * }
 */
export async function sendEmailVerificationToUser(): Promise<AuthResult> {
  if (!isFirebaseReady || !auth) return notConfiguredResult();

  try {
    const currentUser = auth.currentUser;

    if (!currentUser) {
      return {
        success: false,
        user: null,
        error: {
          code: "auth/no-current-user",
          message: "No user is currently signed in.",
        },
      };
    }

    if (currentUser.emailVerified) {
      return {
        success: false,
        user: currentUser,
        error: {
          code: "auth/already-verified",
          message: "Email is already verified.",
        },
      };
    }

    await sendEmailVerification(currentUser);
    return successResult(currentUser);
  } catch (error) {
    return errorResult(error);
  }
}

/**
 * Signs in an existing user with email and password.
 *
 * IMPORTANT: This does NOT block unverified users by default.
 * Check user.emailVerified after sign-in and handle accordingly in your UI.
 *
 * @param email - User's email address
 * @param password - User's password
 * @returns AuthResult with user or error
 *
 * @example
 * const result = await signInWithEmail("user@example.com", "password");
 * if (result.success) {
 *   if (!result.user?.emailVerified) {
 *     // Prompt user to verify email
 *   }
 * }
 */
export async function signInWithEmail(email: string, password: string): Promise<AuthResult> {
  if (!isFirebaseReady || !auth) return notConfiguredResult();

  try {
    const userCredential: UserCredential = await signInWithEmailAndPassword(auth, email, password);
    return successResult(userCredential.user);
  } catch (error) {
    return errorResult(error);
  }
}

/**
 * Checks if the current user's email is verified.
 * Use this to gate access to protected features.
 *
 * @returns boolean indicating email verification status
 */
export function isEmailVerified(): boolean {
  if (!isFirebaseReady || !auth) return false;
  return auth.currentUser?.emailVerified ?? false;
}

// ============================================================================
// GOOGLE SIGN-IN
// ============================================================================

// Singleton Google provider instance
const googleProvider = new GoogleAuthProvider();

// Configure Google provider scopes if needed
// googleProvider.addScope("https://www.googleapis.com/auth/contacts.readonly");

/**
 * Signs in user with Google using popup.
 * Handles popup-blocked and user-cancelled scenarios gracefully.
 *
 * @returns AuthResult with user or error
 *
 * @example
 * const result = await signInWithGoogle();
 * if (result.success) {
 *   console.log("Welcome,", result.user?.displayName);
 * } else if (result.error?.code === "auth/popup-blocked") {
 *   // Show instructions to enable popups
 * }
 */
export async function signInWithGoogle(): Promise<AuthResult> {
  if (!isFirebaseReady || !auth) return notConfiguredResult();

  try {
    const userCredential: UserCredential = await signInWithPopup(auth, googleProvider);
    return successResult(userCredential.user);
  } catch (error) {
    return errorResult(error);
  }
}

// ============================================================================
// PHONE OTP AUTHENTICATION
// ============================================================================

/**
 * RECAPTCHA CONFIGURATION - IMPORTANT NOTES
 * ==========================================
 * 
 * Firebase Phone Authentication uses reCAPTCHA to prevent abuse.
 * The reCAPTCHA is FULLY MANAGED by Firebase SDK - you do NOT need to:
 * 
 * 1. ❌ Create reCAPTCHA keys in Google Cloud Console
 * 2. ❌ Add any reCAPTCHA site keys to Firebase Console
 * 3. ❌ Configure reCAPTCHA in any external dashboard
 * 
 * Firebase automatically:
 * - Provides and manages reCAPTCHA keys internally
 * - Handles the reCAPTCHA verification flow
 * - Validates the reCAPTCHA response on their backend
 * 
 * PREREQUISITES (Firebase Console only):
 * - Phone authentication enabled (Authentication → Sign-in method → Phone)
 * - Your domain added to authorized domains (Authentication → Settings → Authorized domains)
 *   - For local dev: "localhost" should be added automatically
 *   - For production: Add your domain (e.g., "yourdomain.com")
 * 
 * Reference: https://firebase.google.com/docs/auth/web/phone-auth
 */

/**
 * Module-level state for phone OTP flow.
 * Stores the confirmation result needed to verify the OTP code.
 */
let phoneOTPState: PhoneOTPState = {
  confirmationResult: null,
  verifier: null,
};

/**
 * Initializes the invisible reCAPTCHA verifier for phone authentication.
 * 
 * This function MUST be called:
 * - On the client side only (not during SSR)
 * - After the container element exists in the DOM
 * - Before calling sendPhoneOTP()
 *
 * @param containerId - DOM element ID where reCAPTCHA will be rendered
 * @returns Promise resolving to RecaptchaVerifier or null
 *
 * CONSTRUCTOR SIGNATURE (Firebase v9+):
 * new RecaptchaVerifier(auth, containerId, options)
 * - auth: Firebase Auth instance
 * - containerId: string ID of DOM element
 * - options: { size, callback, expired-callback }
 *
 * @example
 * // In your component JSX:
 * <div id="recaptcha-container"></div>
 *
 * // In useEffect (after mount):
 * useEffect(() => {
 *   const init = async () => {
 *     await initRecaptchaVerifier("recaptcha-container");
 *   };
 *   init();
 * }, []);
 */
export async function initRecaptchaVerifier(containerId: string): Promise<RecaptchaVerifier | null> {
  // GUARD 1: Check if running on client side
  if (typeof window === "undefined") {
    console.warn("[Firebase Auth] Cannot initialize reCAPTCHA during SSR");
    return null;
  }

  // GUARD 2: Check if Firebase is configured
  if (!isFirebaseReady || !auth) {
    console.warn("[Firebase Auth] Cannot initialize reCAPTCHA - Firebase not configured");
    return null;
  }

  // GUARD 3: Check if container element exists in DOM
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`[Firebase Auth] reCAPTCHA container '#${containerId}' not found in DOM`);
    return null;
  }

  try {
    // CLEANUP: Clear existing verifier to prevent duplicates
    if (phoneOTPState.verifier) {
      try {
        phoneOTPState.verifier.clear();
      } catch (clearError) {
        // Ignore cleanup errors - verifier may already be cleared
        console.debug("[Firebase Auth] Cleanup of old verifier:", clearError);
      }
      phoneOTPState.verifier = null;
    }

    /**
     * Create RecaptchaVerifier instance.
     * 
     * Firebase v9+ constructor signature:
     * new RecaptchaVerifier(auth, containerId, parameters)
     * 
     * Parameters:
     * - size: "invisible" | "normal" | "compact"
     *   - "invisible": No user interaction unless suspicious activity
     *   - "normal": Standard checkbox reCAPTCHA
     * - callback: Called when reCAPTCHA is solved
     * - expired-callback: Called when reCAPTCHA expires (user took too long)
     */
    const verifier = new RecaptchaVerifier(auth, containerId, {
      size: "invisible",
      callback: () => {
        // reCAPTCHA solved successfully
        // This fires BEFORE signInWithPhoneNumber completes
        console.log("[Firebase Auth] ✅ reCAPTCHA verified");
      },
      "expired-callback": () => {
        // reCAPTCHA response expired - user needs to retry
        console.warn("[Firebase Auth] ⚠️ reCAPTCHA expired - please retry");
        // Clear the verifier so it can be re-initialized
        if (phoneOTPState.verifier) {
          phoneOTPState.verifier = null;
        }
      },
    });

    /**
     * CRITICAL: Render the reCAPTCHA widget.
     * 
     * For invisible reCAPTCHA, this "renders" the widget but keeps it hidden.
     * The widget only becomes visible if Google detects suspicious activity.
     * 
     * This MUST be called before signInWithPhoneNumber() - without it,
     * the verifier is not properly initialized and will throw errors.
     * 
     * Reference: https://firebase.google.com/docs/auth/web/phone-auth#set_up_the_recaptcha_verifier
     */
    await verifier.render();

    // Store verifier for use in sendPhoneOTP
    phoneOTPState.verifier = verifier;

    console.log("[Firebase Auth] ✅ reCAPTCHA verifier initialized successfully");
    return verifier;

  } catch (error) {
    console.error("[Firebase Auth] ❌ Failed to initialize reCAPTCHA:", error);
    
    // Clear any partial state
    phoneOTPState.verifier = null;
    
    return null;
  }
}

/**
 * Sends OTP to the provided phone number.
 * Requires initRecaptchaVerifier to be called first.
 *
 * @param phoneNumber - Phone number with country code (e.g., "+1234567890")
 * @returns AuthResult indicating if OTP was sent successfully
 *
 * IMPORTANT:
 * - Phone number must include country code
 * - Spark plan has OTP limits (may hit quota)
 * - Call verifyPhoneOTP() after user enters the code
 *
 * @example
 * initRecaptchaVerifier("recaptcha-container");
 * const result = await sendPhoneOTP("+919876543210");
 * if (result.success) {
 *   // Show OTP input UI
 * } else if (result.error?.code === "auth/quota-exceeded") {
 *   // Suggest alternative auth method
 * }
 */
export async function sendPhoneOTP(phoneNumber: string): Promise<AuthResult> {
  if (!isFirebaseReady || !auth) return notConfiguredResult();

  try {
    if (!phoneOTPState.verifier) {
      return {
        success: false,
        user: null,
        error: {
          code: "auth/recaptcha-not-initialized",
          message: "Please initialize reCAPTCHA first by calling initRecaptchaVerifier().",
        },
      };
    }

    const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, phoneOTPState.verifier);

    // Store confirmation result for OTP verification
    phoneOTPState.confirmationResult = confirmationResult;

    return {
      success: true,
      user: null, // User not signed in yet, awaiting OTP
      error: null,
    };
  } catch (error) {
    // Reset verifier on error so it can be re-initialized
    if (phoneOTPState.verifier) {
      phoneOTPState.verifier.clear();
      phoneOTPState.verifier = null;
    }
    return errorResult(error);
  }
}

/**
 * Verifies the OTP code entered by the user.
 * Must be called after sendPhoneOTP returns success.
 *
 * @param code - 6-digit OTP code from SMS
 * @returns AuthResult with user on success
 *
 * @example
 * const result = await verifyPhoneOTP("123456");
 * if (result.success) {
 *   console.log("Phone verified for:", result.user?.phoneNumber);
 * }
 */
export async function verifyPhoneOTP(code: string): Promise<AuthResult> {
  try {
    if (!phoneOTPState.confirmationResult) {
      return {
        success: false,
        user: null,
        error: {
          code: "auth/no-pending-otp",
          message: "No OTP verification in progress. Please request a new code.",
        },
      };
    }

    const userCredential: UserCredential = await phoneOTPState.confirmationResult.confirm(code);

    // Clear OTP state after successful verification
    phoneOTPState.confirmationResult = null;

    return successResult(userCredential.user);
  } catch (error) {
    return errorResult(error);
  }
}

/**
 * Clears the phone OTP state.
 * Call this when user cancels OTP flow or navigates away.
 */
export function clearPhoneOTPState(): void {
  if (phoneOTPState.verifier) {
    phoneOTPState.verifier.clear();
  }
  phoneOTPState = {
    confirmationResult: null,
    verifier: null,
  };
}

// ============================================================================
// SIGN OUT
// ============================================================================

/**
 * Signs out the current user and clears all auth state.
 *
 * @returns AuthResult indicating success or failure
 *
 * @example
 * const result = await logout();
 * if (result.success) {
 *   // Redirect to login page
 * }
 */
export async function logout(): Promise<AuthResult> {
  if (!isFirebaseReady || !auth) return notConfiguredResult();

  try {
    // Clear any pending phone OTP state
    clearPhoneOTPState();

    await signOut(auth);

    return {
      success: true,
      user: null,
      error: null,
    };
  } catch (error) {
    return errorResult(error);
  }
}

// ============================================================================
// UTILITY EXPORTS
// ============================================================================

/**
 * Gets the current authenticated user.
 * Returns null if not signed in or Firebase not configured.
 */
export function getCurrentUser(): User | null {
  if (!isFirebaseReady || !auth) return null;
  return auth.currentUser;
}

/**
 * Re-export auth instance and configuration check for direct access if needed.
 */
export { auth, isFirebaseReady };
