/**
 * AuthModal Component
 *
 * A modal popup for authentication that supports:
 * - Email/Password login & signup with email verification
 * - Google Sign-In
 * - Phone OTP verification
 *
 * @module components/auth/AuthModal
 */

"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Mail,
  Phone,
  ArrowRight,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import {
  signUpWithEmail,
  signInWithEmail,
  signInWithGoogle,
  sendEmailVerificationToUser,
  initRecaptchaVerifier,
  sendPhoneOTP,
  verifyPhoneOTP,
  clearPhoneOTPState,
} from "@/lib/firebase";
import { useAuthStore } from "@/store/authStore";

// ============================================================================
// TYPES
// ============================================================================

export type AuthView = "main" | "email-login" | "email-signup" | "phone-otp" | "verify-otp" | "verify-email";

export interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  /** Optional: Initial view to show */
  initialView?: AuthView;
}

// ============================================================================
// ANIMATION VARIANTS
// ============================================================================

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { type: "spring" as const, damping: 25, stiffness: 300 }
  },
  exit: { opacity: 0, scale: 0.95, y: 20 },
} as const;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 300 : -300,
    opacity: 0,
  }),
};

// ============================================================================
// GOOGLE ICON
// ============================================================================

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export function AuthModal({ isOpen, onClose, onSuccess, initialView = "main" }: AuthModalProps) {
  // View state
  const [view, setView] = useState<AuthView>(initialView);
  const [direction, setDirection] = useState(0);

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpCode, setOtpCode] = useState("");

  // UI states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Auth store
  const { setAuthMethod } = useAuthStore();

  // Reset state when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setView(initialView);
      setEmail("");
      setPassword("");
      setPhoneNumber("");
      setOtpCode("");
      setError(null);
      setSuccessMessage(null);
      setLoading(false);
    } else {
      // Cleanup phone OTP state when modal closes
      clearPhoneOTPState();
    }
  }, [isOpen, initialView]);

  // Initialize reCAPTCHA when phone view is shown
  useEffect(() => {
    if (view === "phone-otp" && isOpen) {
      // Small delay to ensure DOM is ready
      const timer = setTimeout(async () => {
        try {
          const verifier = await initRecaptchaVerifier("auth-recaptcha-container");
          if (!verifier) {
            console.warn("reCAPTCHA initialization returned null - Firebase may not be configured");
          }
        } catch (err) {
          console.error("Failed to initialize reCAPTCHA:", err);
          setError("Failed to initialize verification. Please refresh and try again.");
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [view, isOpen]);

  // Navigation helper
  const navigateTo = useCallback((newView: AuthView, dir: number = 1) => {
    setDirection(dir);
    setError(null);
    setSuccessMessage(null);
    setView(newView);
  }, []);

  // ============================================================================
  // AUTH HANDLERS
  // ============================================================================

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);

    const result = await signInWithGoogle();

    setLoading(false);

    if (result.success) {
      setAuthMethod("google");
      onSuccess();
      onClose();
    } else {
      if (result.error?.code === "auth/popup-closed-by-user") {
        // User cancelled - no error needed
        return;
      }
      setError(result.error?.message || "Google sign-in failed");
    }
  };

  const handleEmailSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await signUpWithEmail(email, password);

    setLoading(false);

    if (result.success) {
      setAuthMethod("email");
      navigateTo("verify-email");
    } else {
      setError(result.error?.message || "Sign up failed");
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await signInWithEmail(email, password);

    setLoading(false);

    if (result.success) {
      setAuthMethod("email");
      
      // Check email verification
      if (!result.user?.emailVerified) {
        navigateTo("verify-email");
        return;
      }

      onSuccess();
      onClose();
    } else {
      setError(result.error?.message || "Sign in failed");
    }
  };

  const handleResendVerification = async () => {
    setLoading(true);
    setError(null);

    const result = await sendEmailVerificationToUser();

    setLoading(false);

    if (result.success) {
      setSuccessMessage("Verification email sent! Please check your inbox.");
    } else {
      setError(result.error?.message || "Failed to send verification email");
    }
  };

  const handleSendPhoneOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Format phone number with country code
    const formattedPhone = phoneNumber.startsWith("+") ? phoneNumber : `+91${phoneNumber}`;

    const result = await sendPhoneOTP(formattedPhone);

    setLoading(false);

    if (result.success) {
      navigateTo("verify-otp");
    } else {
      if (result.error?.code === "auth/quota-exceeded") {
        setError("SMS limit reached. Please try Google sign-in or email instead.");
      } else {
        setError(result.error?.message || "Failed to send OTP");
      }
      
      // Re-initialize reCAPTCHA on error
      setTimeout(async () => {
        try {
          await initRecaptchaVerifier("auth-recaptcha-container");
        } catch (err) {
          console.error("Failed to re-initialize reCAPTCHA:", err);
        }
      }, 100);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await verifyPhoneOTP(otpCode);

    setLoading(false);

    if (result.success) {
      setAuthMethod("phone");
      onSuccess();
      onClose();
    } else {
      setError(result.error?.message || "Invalid OTP");
    }
  };

  // ============================================================================
  // RENDER VIEWS
  // ============================================================================

  const renderMainView = () => (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Welcome to Mentark</h2>
        <p className="text-slate-600 mt-2">Sign in to start your analysis</p>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      {/* Google Sign-In */}
      <button
        onClick={handleGoogleSignIn}
        disabled={loading}
        className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-white border-2 border-slate-200 rounded-xl font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all disabled:opacity-50"
      >
        {loading ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          <>
            <GoogleIcon className="h-5 w-5" />
            Continue with Google
          </>
        )}
      </button>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-white text-slate-500">or continue with</span>
        </div>
      </div>

      {/* Email Option */}
      <button
        onClick={() => navigateTo("email-login")}
        className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-slate-100 rounded-xl font-semibold text-slate-700 hover:bg-slate-200 transition-all"
      >
        <Mail className="h-5 w-5" />
        Email
        <ArrowRight className="h-4 w-4 ml-auto" />
      </button>

      {/* Phone Option */}
      <button
        onClick={() => navigateTo("phone-otp")}
        className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-slate-100 rounded-xl font-semibold text-slate-700 hover:bg-slate-200 transition-all"
      >
        <Phone className="h-5 w-5" />
        Phone OTP
        <ArrowRight className="h-4 w-4 ml-auto" />
      </button>

      <p className="text-xs text-slate-500 text-center mt-6">
        By continuing, you agree to our{" "}
        <a href="/legal/terms-of-service" className="text-blue-600 hover:underline">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="/legal/privacy-policy" className="text-blue-600 hover:underline">
          Privacy Policy
        </a>
      </p>
    </div>
  );

  const renderEmailLoginView = () => (
    <div className="space-y-4">
      <button
        onClick={() => navigateTo("main", -1)}
        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Sign in with Email</h2>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleEmailSignIn} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors pr-12"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              Sign In
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <p className="text-center text-slate-600">
        Don't have an account?{" "}
        <button
          onClick={() => navigateTo("email-signup")}
          className="text-blue-600 font-semibold hover:underline"
        >
          Sign up
        </button>
      </p>
    </div>
  );

  const renderEmailSignUpView = () => (
    <div className="space-y-4">
      <button
        onClick={() => navigateTo("email-login", -1)}
        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Create Account</h2>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleEmailSignUp} className="space-y-4">
        <div>
          <label htmlFor="signup-email" className="block text-sm font-medium text-slate-700 mb-1">
            Email
          </label>
          <input
            id="signup-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label htmlFor="signup-password" className="block text-sm font-medium text-slate-700 mb-1">
            Password
          </label>
          <div className="relative">
            <input
              id="signup-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors pr-12"
              placeholder="Min 6 characters"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              Create Account
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <p className="text-center text-slate-600">
        Already have an account?{" "}
        <button
          onClick={() => navigateTo("email-login", -1)}
          className="text-blue-600 font-semibold hover:underline"
        >
          Sign in
        </button>
      </p>
    </div>
  );

  const renderVerifyEmailView = () => (
    <div className="space-y-4 text-center">
      <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
        <Mail className="h-8 w-8 text-green-600" />
      </div>

      <h2 className="text-2xl font-bold text-slate-900">Verify Your Email</h2>

      <p className="text-slate-600">
        We've sent a verification link to <strong>{email}</strong>
      </p>

      <p className="text-sm text-slate-500">
        Please check your inbox and click the verification link to continue.
      </p>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      {successMessage && (
        <div className="p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-700 text-sm">
          <CheckCircle className="h-4 w-4 flex-shrink-0" />
          {successMessage}
        </div>
      )}

      <button
        onClick={handleResendVerification}
        disabled={loading}
        className="w-full py-3 px-4 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-all disabled:opacity-50"
      >
        {loading ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : "Resend Verification Email"}
      </button>

      <button
        onClick={() => navigateTo("main", -1)}
        className="text-blue-600 font-semibold hover:underline"
      >
        Use a different sign-in method
      </button>
    </div>
  );

  const renderPhoneOTPView = () => (
    <div className="space-y-4">
      <button
        onClick={() => navigateTo("main", -1)}
        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Sign in with Phone</h2>
        <p className="text-slate-600 mt-2">We'll send you a one-time code</p>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSendPhoneOTP} className="space-y-4">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
            Phone Number
          </label>
          <div className="flex">
            <span className="inline-flex items-center px-4 border-2 border-r-0 border-slate-200 bg-slate-50 text-slate-500 rounded-l-xl font-medium">
              +91
            </span>
            <input
              id="phone"
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
              required
              pattern="[0-9]{10}"
              maxLength={10}
              className="flex-1 px-4 py-3 border-2 border-slate-200 rounded-r-xl focus:border-blue-500 focus:outline-none transition-colors"
              placeholder="9876543210"
            />
          </div>
          <p className="mt-1 text-xs text-slate-500">Enter your 10-digit mobile number</p>
        </div>

        <button
          type="submit"
          disabled={loading || phoneNumber.length !== 10}
          className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              Send OTP
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <p className="text-xs text-slate-500 text-center">
        Standard SMS rates may apply. OTP delivery depends on your carrier.
      </p>
    </div>
  );

  const renderVerifyOTPView = () => (
    <div className="space-y-4">
      <button
        onClick={() => {
          clearPhoneOTPState();
          navigateTo("phone-otp", -1);
        }}
        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Enter OTP</h2>
        <p className="text-slate-600 mt-2">
          Code sent to +91 {phoneNumber}
        </p>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleVerifyOTP} className="space-y-4">
        <div>
          <label htmlFor="otp" className="block text-sm font-medium text-slate-700 mb-1">
            Verification Code
          </label>
          <input
            id="otp"
            type="text"
            value={otpCode}
            onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
            required
            maxLength={6}
            className="w-full px-4 py-4 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-center text-2xl tracking-[0.5em] font-bold"
            placeholder="••••••"
          />
        </div>

        <button
          type="submit"
          disabled={loading || otpCode.length !== 6}
          className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              Verify & Continue
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <button
        onClick={() => {
          clearPhoneOTPState();
          setOtpCode("");
          navigateTo("phone-otp", -1);
        }}
        className="w-full text-center text-blue-600 font-semibold hover:underline"
      >
        Resend OTP
      </button>
    </div>
  );

  // View renderer
  const renderView = () => {
    switch (view) {
      case "main":
        return renderMainView();
      case "email-login":
        return renderEmailLoginView();
      case "email-signup":
        return renderEmailSignUpView();
      case "verify-email":
        return renderVerifyEmailView();
      case "phone-otp":
        return renderPhoneOTPView();
      case "verify-otp":
        return renderVerifyOTPView();
      default:
        return renderMainView();
    }
  };

  // ============================================================================
  // MAIN RENDER
  // ============================================================================

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={backdropVariants}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            variants={modalVariants}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors z-10"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Content */}
            <div className="p-6 pt-12">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={view}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.2 }}
                >
                  {renderView()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* 
              reCAPTCHA container - MUST be at modal root level
              This container must exist in DOM BEFORE initRecaptchaVerifier is called.
              Placing it here ensures it's available as soon as the modal opens,
              regardless of which view is currently displayed.
              
              The invisible reCAPTCHA will render here but won't be visible to users
              unless Google detects suspicious activity.
            */}
            <div id="auth-recaptcha-container" aria-hidden="true" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AuthModal;
