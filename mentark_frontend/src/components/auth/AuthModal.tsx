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
      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-white tracking-tight">Welcome Back</h2>
        <p className="text-slate-400 font-medium mt-2">Continue your journey with Mentark</p>
      </div>

      {error && (
        <div className="p-3 bg-red-900/20 border border-red-500/30 rounded-xl flex items-center gap-2 text-red-400 text-sm animate-shake">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      {/* Google Sign-In */}
      <button
        onClick={handleGoogleSignIn}
        disabled={loading}
        className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-white text-slate-900 border border-transparent rounded-xl font-bold hover:bg-slate-200 transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] disabled:opacity-50"
      >
        {loading ? (
          <Loader2 className="h-5 w-5 animate-spin text-slate-500" />
        ) : (
          <>
            <GoogleIcon className="h-5 w-5" />
            Continue with Google
          </>
        )}
      </button>

      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-700" />
        </div>
        <div className="relative flex justify-center text-xs font-bold uppercase tracking-widest">
          <span className="px-4 bg-[#0f172a] text-slate-500">or use social connection</span>
        </div>
      </div>

      {/* Email Option */}
      <button
        onClick={() => navigateTo("email-login")}
        className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-slate-800/50 border border-slate-700 rounded-xl font-bold text-white hover:bg-slate-800 hover:border-indigo-500/50 transition-all group"
      >
        <Mail className="h-5 w-5 text-slate-400 group-hover:text-indigo-400 transition-colors" />
        Email Authentication
        <ArrowRight className="h-4 w-4 ml-auto text-slate-500 group-hover:text-white transition-colors" />
      </button>

      {/* Phone Option */}
      <button
        onClick={() => navigateTo("phone-otp")}
        className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-slate-800/50 border border-slate-700 rounded-xl font-bold text-white hover:bg-slate-800 hover:border-indigo-500/50 transition-all group"
      >
        <Phone className="h-5 w-5 text-slate-400 group-hover:text-indigo-400 transition-colors" />
        Phone OTP
        <ArrowRight className="h-4 w-4 ml-auto text-slate-500 group-hover:text-white transition-colors" />
      </button>

      <p className="text-[10px] text-slate-500 text-center mt-8 leading-relaxed px-4">
        By continuing, you accept our{" "}
        <a href="/legal/terms-of-service" className="text-indigo-400 font-bold hover:text-indigo-300 hover:underline">
          Terms of Service
        </a>{" "}
        and{" "}
        <a href="/legal/privacy-policy" className="text-indigo-400 font-bold hover:text-indigo-300 hover:underline">
          Privacy Policy
        </a>
      </p>
    </div>
  );

  const renderEmailLoginView = () => (
    <div className="space-y-4">
      <button
        onClick={() => navigateTo("main", -1)}
        className="flex items-center gap-2 text-slate-500 hover:text-white transition-all text-[10px] font-bold uppercase tracking-[0.2em] group mb-4"
      >
        <ArrowLeft className="h-3 w-3 group-hover:-translate-x-1 transition-transform" />
        BACK
      </button>

      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-white tracking-tight">Sign In</h2>
        <p className="text-slate-400 font-medium mt-2">Enter your credentials below</p>
      </div>

      {error && (
        <div className="p-3 bg-red-900/20 border border-red-500/30 rounded-xl flex items-center gap-2 text-red-400 text-sm">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleEmailSignIn} className="space-y-5">
        <div>
          <label htmlFor="email" className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 pl-1">
            EMAIL ADDRESS
          </label>
          <div className="relative group">
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 bg-slate-900/50 backdrop-blur-md border border-slate-700 rounded-2xl focus:bg-slate-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition-all text-white placeholder:text-slate-600 font-medium"
              placeholder="name@example.com"
            />
            <div className="absolute inset-0 rounded-2xl border border-indigo-500/0 group-focus-within:border-indigo-500/20 transition-all pointer-events-none" />
          </div>
        </div>

        <div className="relative group">
          <label htmlFor="password" className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 pl-1">
            SECURE PASSWORD
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-4 py-3 bg-slate-900/50 backdrop-blur-md border border-slate-700 rounded-2xl focus:bg-slate-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition-all text-white placeholder:text-slate-600 font-medium pr-12"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
            <div className="absolute inset-0 rounded-2xl border border-indigo-500/0 group-focus-within:border-indigo-500/20 transition-all pointer-events-none" />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-bold uppercase tracking-[0.2em] text-xs hover:shadow-[0_0_30px_rgba(79,70,229,0.4)] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-3 group border border-indigo-500/50"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              SIGN IN TO ACCOUNT
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      <p className="text-center text-slate-500 font-bold text-[10px] tracking-widest uppercase pt-6">
        DON'T HAVE AN ACCOUNT?{" "}
        <button
          onClick={() => navigateTo("email-signup")}
          className="text-indigo-400 hover:text-indigo-300 hover:underline transition-colors"
        >
          CREATE ONE FREE
        </button>
      </p>
    </div>
  );

  const renderEmailSignUpView = () => (
    <div className="space-y-4">
      <button
        onClick={() => navigateTo("email-login", -1)}
        className="flex items-center gap-2 text-slate-500 hover:text-white transition-all text-[10px] font-bold uppercase tracking-[0.2em] group mb-4"
      >
        <ArrowLeft className="h-3 w-3 group-hover:-translate-x-1 transition-transform" />
        BACK
      </button>

      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-white tracking-tight">Create Account</h2>
        <p className="text-slate-400 font-medium mt-2">Start your premium analysis</p>
      </div>

      {error && (
        <div className="p-3 bg-red-900/20 border border-red-500/30 rounded-xl flex items-center gap-2 text-red-400 text-sm">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleEmailSignUp} className="space-y-5">
        <div>
          <label htmlFor="signup-email" className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 pl-1">
            WORK OR PERSONAL EMAIL
          </label>
          <div className="relative group">
            <input
              id="signup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 bg-slate-900/50 backdrop-blur-md border border-slate-700 rounded-2xl focus:bg-slate-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition-all text-white placeholder:text-slate-600 font-medium"
              placeholder="name@example.com"
            />
            <div className="absolute inset-0 rounded-2xl border border-indigo-500/0 group-focus-within:border-indigo-500/20 transition-all pointer-events-none" />
          </div>
        </div>

        <div className="relative group">
          <label htmlFor="signup-password" className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2 pl-1">
            SECURE PASSWORD
          </label>
          <div className="relative">
            <input
              id="signup-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full px-4 py-3 bg-slate-900/50 backdrop-blur-md border border-slate-700 rounded-2xl focus:bg-slate-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition-all text-white placeholder:text-slate-600 font-medium pr-12"
              placeholder="MIN 6 CHARACTERS"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
            <div className="absolute inset-0 rounded-2xl border border-indigo-500/0 group-focus-within:border-indigo-500/20 transition-all pointer-events-none" />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-bold uppercase tracking-[0.2em] text-xs hover:shadow-[0_0_30px_rgba(79,70,229,0.4)] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-3 group border border-indigo-500/50"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              INITIALIZE ACCOUNT
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      <p className="text-center text-slate-500 font-bold text-[10px] tracking-widest uppercase pt-6">
        ALREADY HAVE AN ACCOUNT?{" "}
        <button
          onClick={() => navigateTo("email-login", -1)}
          className="text-indigo-400 hover:text-indigo-300 hover:underline transition-colors"
        >
          SIGN IN HERE
        </button>
      </p>
    </div>
  );

  const renderVerifyEmailView = () => (
    <div className="space-y-6 text-center">
      <div className="w-20 h-20 mx-auto bg-slate-800 rounded-3xl flex items-center justify-center rotate-3 border border-indigo-500/20">
        <Mail className="h-10 w-10 text-indigo-400 -rotate-3" />
      </div>

      <div className="space-y-2">
        <h2 className="text-3xl font-extrabold text-white tracking-tight">Verify Your Email</h2>
        <p className="text-slate-400 font-medium">
          We've sent a magic link to <span className="text-white font-bold">{email}</span>
        </p>
      </div>

      <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-sm text-slate-300 leading-relaxed">
        Please check your inbox and click the verification link to activate your Mentark account.
      </div>

      {error && (
        <div className="p-3 bg-red-900/20 border border-red-500/30 rounded-xl flex items-center gap-2 text-red-400 text-sm text-left">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      {successMessage && (
        <div className="p-3 bg-green-900/20 border border-green-500/30 rounded-xl flex items-center gap-2 text-green-400 text-sm text-left">
          <CheckCircle className="h-4 w-4 flex-shrink-0" />
          {successMessage}
        </div>
      )}

      <div className="space-y-3 pt-2">
        <button
          onClick={handleResendVerification}
          disabled={loading}
          className="w-full py-3.5 px-4 bg-slate-800 border border-slate-700 text-white rounded-xl font-bold hover:bg-slate-700 transition-all disabled:opacity-50 shadow-sm"
        >
          {loading ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : "Resend Verification Email"}
        </button>

        <button
          onClick={() => navigateTo("main", -1)}
          className="text-indigo-400 font-bold hover:underline text-sm"
        >
          Use a different sign-in method
        </button>
      </div>
    </div>
  );

  const renderPhoneOTPView = () => (
    <div className="space-y-4">
      <button
        onClick={() => navigateTo("main", -1)}
        className="flex items-center gap-2 text-slate-500 hover:text-white transition-all text-[10px] font-bold uppercase tracking-[0.2em] group mb-4"
      >
        <ArrowLeft className="h-3 w-3 group-hover:-translate-x-1 transition-transform" />
        BACK
      </button>

      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-white tracking-tight">Phone Login</h2>
        <p className="text-slate-400 font-medium mt-2">We'll send a 6-digit access code</p>
      </div>

      {error && (
        <div className="p-3 bg-red-900/20 border border-red-500/30 rounded-xl flex items-center gap-2 text-red-400 text-sm">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSendPhoneOTP} className="space-y-5">
        <div>
          <label htmlFor="phone" className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
            Mobile Number
          </label>
          <div className="flex shadow-sm group">
            <span className="inline-flex items-center px-4 border border-r-0 border-slate-700 bg-slate-800 text-white rounded-l-xl font-bold transition-all group-focus-within:border-indigo-500 group-focus-within:bg-indigo-500/10">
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
              className="flex-1 px-4 py-3.5 bg-slate-900/50 border border-slate-700 rounded-r-xl focus:bg-slate-900 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition-all text-white placeholder:text-slate-600 font-bold tracking-widest"
              placeholder="9876543210"
            />
          </div>
          <p className="mt-2 text-[10px] text-slate-500 font-bold uppercase tracking-wider pl-1">Standard SMS charges may apply</p>
        </div>

        <button
          type="submit"
          disabled={loading || phoneNumber.length !== 10}
          className="w-full py-4 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold hover:shadow-[0_0_30px_rgba(79,70,229,0.4)] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2 border border-indigo-500/50"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              Send One-Time Code
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );

  const renderVerifyOTPView = () => (
    <div className="space-y-4">
      <button
        onClick={() => {
          clearPhoneOTPState();
          navigateTo("phone-otp", -1);
        }}
        className="flex items-center gap-2 text-slate-500 hover:text-white transition-all text-[10px] font-bold uppercase tracking-[0.2em] group mb-4"
      >
        <ArrowLeft className="h-3 w-3 group-hover:-translate-x-1 transition-transform" />
        BACK
      </button>

      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-white tracking-tight">Access Code</h2>
        <p className="text-slate-400 font-medium mt-2">
          Enter the 6 digits sent to <span className="text-white font-bold">+91 {phoneNumber}</span>
        </p>
      </div>

      {error && (
        <div className="p-3 bg-red-900/20 border border-red-500/30 rounded-xl flex items-center gap-2 text-red-400 text-sm">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleVerifyOTP} className="space-y-8">
        <div>
          <label htmlFor="otp" className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] text-center mb-6">
            VERIFICATION CODE
          </label>
          <div className="relative group">
            <input
              id="otp"
              type="text"
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
              required
              maxLength={6}
              className="w-full px-4 py-6 bg-slate-900/50 backdrop-blur-md border border-slate-700 rounded-3xl focus:bg-slate-900 focus:border-indigo-500 focus:ring-8 focus:ring-indigo-500/10 focus:outline-none transition-all text-center text-5xl tracking-[0.4em] font-black text-white placeholder:text-slate-700"
              placeholder="000000"
            />
            <div className="absolute inset-x-0 -bottom-2 h-px bg-gradient-to-r from-transparent via-indigo-600/30 to-transparent group-focus-within:via-indigo-600 transition-all" />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || otpCode.length !== 6}
          className="w-full py-4 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-bold hover:shadow-[0_0_30px_rgba(79,70,229,0.4)] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2 group border border-indigo-500/50"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <>
              SECURE ACCESS
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </form>

      <div className="text-center pt-4">
        <button
          onClick={() => {
            clearPhoneOTPState();
            setOtpCode("");
            navigateTo("phone-otp", -1);
          }}
          className="text-slate-400 hover:text-indigo-400 font-bold text-sm transition-colors"
        >
          Didn't receive code? <span className="text-indigo-400 hover:underline">Resend Now</span>
        </button>
      </div>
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
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            variants={modalVariants}
            className="relative w-full max-w-xl bg-[#0f172a]/90 backdrop-blur-2xl rounded-[32px] shadow-[0_0_50px_-10px_rgba(79,70,229,0.3)] overflow-hidden border border-white/10 ring-1 ring-white/5"
          >
            {/* Animated Header Beam */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50 shadow-[0_0_10px_rgba(79,70,229,0.5)]" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white hover:bg-white/10 backdrop-blur-sm rounded-full transition-all z-10 active:scale-90 border border-transparent hover:border-white/10"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Content */}
            <div className="p-8 pt-12 sm:p-10 sm:pt-14">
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
