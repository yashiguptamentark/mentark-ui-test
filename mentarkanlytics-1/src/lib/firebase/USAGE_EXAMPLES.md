# Firebase Authentication - Usage Examples

This document provides practical examples for using Firebase Authentication in the Mentark Analytics app.

## Table of Contents

1. [Setup](#setup)
2. [Email/Password Authentication](#emailpassword-authentication)
3. [Google Sign-In](#google-sign-in)
4. [Phone OTP Authentication](#phone-otp-authentication)
5. [Protecting Routes](#protecting-routes)
6. [Using Auth State in Components](#using-auth-state-in-components)
7. [Backend API Calls with ID Token](#backend-api-calls-with-id-token)

---

## Setup

### 1. Add Environment Variables

Create or update `.env.local`:

```env
# Firebase Configuration (get these from Firebase Console → Project Settings)
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id
```

### 2. Add AuthProvider to Root Layout

```tsx
// app/layout.tsx
import { AuthProvider } from "@/components/auth";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
```

---

## Email/Password Authentication

### Sign Up Example

```tsx
"use client";

import { useState } from "react";
import { signUpWithEmail } from "@/lib/firebase";
import { useAuthStore } from "@/store/authStore";

export function SignUpForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const { setAuthMethod, setAuthLoading } = useAuthStore();

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setAuthLoading(true);

    const result = await signUpWithEmail(email, password);

    setAuthLoading(false);

    if (result.success) {
      setAuthMethod("email");
      setSuccess(true);
      // User is signed in but email not verified
      // Show verification instructions
    } else {
      setError(result.error?.message || "Sign up failed");
    }
  };

  if (success) {
    return (
      <div className="p-4 bg-green-50 border border-green-200 rounded">
        <h3 className="font-semibold text-green-800">Check Your Email</h3>
        <p className="text-green-700">
          We've sent a verification link to {email}. 
          Please verify your email to continue.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSignUp} className="space-y-4">
      {error && (
        <div className="p-3 bg-red-50 text-red-700 rounded">
          {error}
        </div>
      )}
      
      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="mt-1 w-full px-3 py-2 border rounded"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          className="mt-1 w-full px-3 py-2 border rounded"
        />
      </div>

      <button
        type="submit"
        className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Sign Up
      </button>
    </form>
  );
}
```

### Sign In Example

```tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmail, sendEmailVerificationToUser } from "@/lib/firebase";
import { useAuthStore } from "@/store/authStore";

export function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [needsVerification, setNeedsVerification] = useState(false);
  
  const router = useRouter();
  const { setAuthMethod, setAuthLoading } = useAuthStore();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNeedsVerification(false);
    setAuthLoading(true);

    const result = await signInWithEmail(email, password);

    setAuthLoading(false);

    if (result.success) {
      setAuthMethod("email");

      // Check email verification status
      if (!result.user?.emailVerified) {
        setNeedsVerification(true);
        return;
      }

      // Redirect to dashboard on success
      router.push("/dashboard");
    } else {
      setError(result.error?.message || "Sign in failed");
    }
  };

  const handleResendVerification = async () => {
    const result = await sendEmailVerificationToUser();
    if (result.success) {
      alert("Verification email sent!");
    } else {
      setError(result.error?.message || "Failed to send verification email");
    }
  };

  if (needsVerification) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
        <h3 className="font-semibold text-yellow-800">Email Not Verified</h3>
        <p className="text-yellow-700 mb-3">
          Please verify your email before signing in.
        </p>
        <button
          onClick={handleResendVerification}
          className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700"
        >
          Resend Verification Email
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSignIn} className="space-y-4">
      {error && (
        <div className="p-3 bg-red-50 text-red-700 rounded">
          {error}
        </div>
      )}
      
      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="mt-1 w-full px-3 py-2 border rounded"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="mt-1 w-full px-3 py-2 border rounded"
        />
      </div>

      <button
        type="submit"
        className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Sign In
      </button>
    </form>
  );
}
```

---

## Google Sign-In

```tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithGoogle } from "@/lib/firebase";
import { useAuthStore } from "@/store/authStore";

export function GoogleSignInButton() {
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { setAuthMethod, setAuthLoading } = useAuthStore();

  const handleGoogleSignIn = async () => {
    setError(null);
    setAuthLoading(true);

    const result = await signInWithGoogle();

    setAuthLoading(false);

    if (result.success) {
      setAuthMethod("google");
      router.push("/dashboard");
    } else {
      // Handle specific errors
      if (result.error?.code === "auth/popup-blocked") {
        setError("Please allow popups for this site to sign in with Google.");
      } else if (result.error?.code === "auth/popup-closed-by-user") {
        // User cancelled - no error needed
        return;
      } else {
        setError(result.error?.message || "Google sign-in failed");
      }
    }
  };

  return (
    <div>
      {error && (
        <div className="mb-3 p-3 bg-red-50 text-red-700 rounded">
          {error}
        </div>
      )}
      
      <button
        onClick={handleGoogleSignIn}
        className="w-full flex items-center justify-center gap-2 py-2 px-4 border border-gray-300 rounded hover:bg-gray-50"
      >
        {/* Google Icon - replace with your icon component */}
        <svg className="w-5 h-5" viewBox="0 0 24 24">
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
        Continue with Google
      </button>
    </div>
  );
}
```

---

## Phone OTP Authentication

```tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  initRecaptchaVerifier, 
  sendPhoneOTP, 
  verifyPhoneOTP,
  clearPhoneOTPState 
} from "@/lib/firebase";
import { useAuthStore } from "@/store/authStore";

type OTPStep = "phone" | "verify";

export function PhoneOTPForm() {
  const [step, setStep] = useState<OTPStep>("phone");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpCode, setOTPCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const { setAuthMethod } = useAuthStore();

  // Initialize reCAPTCHA on mount
  useEffect(() => {
    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      try {
        initRecaptchaVerifier("recaptcha-container");
      } catch (err) {
        console.error("Failed to initialize reCAPTCHA:", err);
      }
    }, 100);

    // Cleanup on unmount
    return () => {
      clearTimeout(timer);
      clearPhoneOTPState();
    };
  }, []);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Ensure phone number has country code
    const formattedPhone = phoneNumber.startsWith("+") 
      ? phoneNumber 
      : `+91${phoneNumber}`; // Default to India (+91)

    const result = await sendPhoneOTP(formattedPhone);

    setLoading(false);

    if (result.success) {
      setStep("verify");
    } else {
      // Handle quota exceeded error specially
      if (result.error?.code === "auth/quota-exceeded") {
        setError(
          "SMS limit reached. Please try again later or use a different sign-in method."
        );
      } else {
        setError(result.error?.message || "Failed to send OTP");
      }
      
      // Re-initialize reCAPTCHA on error
      setTimeout(() => {
        try {
          initRecaptchaVerifier("recaptcha-container");
        } catch (err) {
          console.error("Failed to re-initialize reCAPTCHA:", err);
        }
      }, 100);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = await verifyPhoneOTP(otpCode);

    setLoading(false);

    if (result.success) {
      setAuthMethod("phone");
      router.push("/dashboard");
    } else {
      setError(result.error?.message || "Invalid OTP");
    }
  };

  const handleResendOTP = () => {
    setOTPCode("");
    setStep("phone");
    setError(null);
    
    // Re-initialize reCAPTCHA
    setTimeout(() => {
      try {
        initRecaptchaVerifier("recaptcha-container");
      } catch (err) {
        console.error("Failed to re-initialize reCAPTCHA:", err);
      }
    }, 100);
  };

  return (
    <div>
      {/* reCAPTCHA container - invisible but required */}
      <div id="recaptcha-container"></div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded">
          {error}
        </div>
      )}

      {step === "phone" ? (
        <form onSubmit={handleSendOTP} className="space-y-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium">
              Phone Number
            </label>
            <div className="mt-1 flex">
              <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 text-gray-500 rounded-l">
                +91
              </span>
              <input
                id="phone"
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
                placeholder="9876543210"
                required
                pattern="[0-9]{10}"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-r"
              />
            </div>
            <p className="mt-1 text-sm text-gray-500">
              Enter your 10-digit mobile number
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOTP} className="space-y-4">
          <div>
            <label htmlFor="otp" className="block text-sm font-medium">
              Enter OTP
            </label>
            <input
              id="otp"
              type="text"
              value={otpCode}
              onChange={(e) => setOTPCode(e.target.value.replace(/\D/g, ""))}
              placeholder="123456"
              required
              maxLength={6}
              className="mt-1 w-full px-3 py-2 border rounded text-center text-2xl tracking-widest"
            />
            <p className="mt-1 text-sm text-gray-500">
              Enter the 6-digit code sent to {phoneNumber}
            </p>
          </div>

          <button
            type="submit"
            disabled={loading || otpCode.length !== 6}
            className="w-full py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>

          <button
            type="button"
            onClick={handleResendOTP}
            className="w-full py-2 px-4 text-blue-600 hover:underline"
          >
            Resend OTP
          </button>
        </form>
      )}
    </div>
  );
}
```

---

## Protecting Routes

### Using AuthGuard Component

```tsx
"use client";

import { useRouter } from "next/navigation";
import { AuthGuard } from "@/components/auth";

export default function DashboardPage() {
  const router = useRouter();

  return (
    <AuthGuard
      onUnauthenticated={() => router.push("/login")}
      requireEmailVerification
      onEmailNotVerified={() => router.push("/verify-email")}
    >
      <div>
        <h1>Dashboard</h1>
        <p>This content is protected.</p>
      </div>
    </AuthGuard>
  );
}
```

### Using withAuthGuard HOC

```tsx
"use client";

import { withAuthGuard } from "@/components/auth";

function ProfilePage() {
  return (
    <div>
      <h1>Profile</h1>
      <p>Your profile information here.</p>
    </div>
  );
}

export default withAuthGuard(ProfilePage, {
  redirectTo: "/login",
  requireEmailVerification: true,
  emailVerificationRedirect: "/verify-email",
});
```

---

## Using Auth State in Components

```tsx
"use client";

import { useAuthStore, useAuthUser, useIsAuthenticated } from "@/store/authStore";

// Option 1: Full store access
export function UserProfile() {
  const { user, authMethod, emailVerified, loading } = useAuthStore();

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Not signed in</div>;

  return (
    <div>
      <h2>Welcome, {user.displayName || user.email || user.phoneNumber}</h2>
      <p>Auth method: {authMethod}</p>
      {authMethod === "email" && (
        <p>Email verified: {emailVerified ? "Yes" : "No"}</p>
      )}
    </div>
  );
}

// Option 2: Selective subscriptions (better performance)
export function NavbarUser() {
  const user = useAuthUser();
  const isAuthenticated = useIsAuthenticated();

  if (!isAuthenticated) {
    return <a href="/login">Sign In</a>;
  }

  return (
    <span>
      {user?.photoURL && <img src={user.photoURL} alt="" className="w-8 h-8 rounded-full" />}
      {user?.displayName || user?.email}
    </span>
  );
}
```

---

## Logout Example

```tsx
"use client";

import { useRouter } from "next/navigation";
import { logout } from "@/lib/firebase";
import { useAuthStore } from "@/store/authStore";

export function LogoutButton() {
  const router = useRouter();
  const { setAuthLoading } = useAuthStore();

  const handleLogout = async () => {
    setAuthLoading(true);
    
    const result = await logout();
    
    setAuthLoading(false);

    if (result.success) {
      router.push("/");
    } else {
      console.error("Logout failed:", result.error?.message);
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="px-4 py-2 text-red-600 hover:bg-red-50 rounded"
    >
      Sign Out
    </button>
  );
}
```

---

## Backend API Calls with ID Token

```tsx
"use client";

import { useAuthStore } from "@/store/authStore";

export function useAuthenticatedFetch() {
  const { idToken, refreshIdToken } = useAuthStore();

  const authFetch = async (url: string, options: RequestInit = {}) => {
    // Ensure we have a fresh token
    let token = idToken;
    
    // Optionally refresh token before sensitive operations
    // token = await refreshIdToken();

    const response = await fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    // Handle token expiration
    if (response.status === 401) {
      // Token expired, refresh and retry
      const newToken = await refreshIdToken();
      
      if (newToken) {
        return fetch(url, {
          ...options,
          headers: {
            ...options.headers,
            Authorization: `Bearer ${newToken}`,
            "Content-Type": "application/json",
          },
        });
      }
    }

    return response;
  };

  return { authFetch };
}

// Usage in a component:
function MyComponent() {
  const { authFetch } = useAuthenticatedFetch();

  const fetchProtectedData = async () => {
    const response = await authFetch("/api/protected-endpoint", {
      method: "GET",
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log(data);
    }
  };

  return <button onClick={fetchProtectedData}>Fetch Data</button>;
}
```

---

## TODO: Backend Token Verification

When you're ready to add Firebase Admin SDK to verify tokens server-side:

```typescript
// TODO: Create this file when implementing backend verification
// src/app/api/auth/verify-token/route.ts

import { NextRequest, NextResponse } from "next/server";
// import { getAuth } from "firebase-admin/auth";
// import { initializeApp, getApps, cert } from "firebase-admin/app";

export async function POST(request: NextRequest) {
  // TODO: Implement when Firebase Admin SDK is added
  // 
  // 1. Initialize Firebase Admin (if not already):
  // if (getApps().length === 0) {
  //   initializeApp({
  //     credential: cert({
  //       projectId: process.env.FIREBASE_PROJECT_ID,
  //       clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  //       privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  //     }),
  //   });
  // }
  //
  // 2. Extract token from header:
  // const authHeader = request.headers.get("Authorization");
  // const token = authHeader?.split("Bearer ")[1];
  //
  // 3. Verify token:
  // try {
  //   const decodedToken = await getAuth().verifyIdToken(token);
  //   return NextResponse.json({ uid: decodedToken.uid, email: decodedToken.email });
  // } catch (error) {
  //   return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  // }

  return NextResponse.json({ message: "Token verification not yet implemented" });
}
```
