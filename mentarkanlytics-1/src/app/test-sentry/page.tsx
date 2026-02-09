"use client";

import * as Sentry from "@sentry/nextjs";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function TestSentryPage() {
  const router = useRouter();
  const [isDev, setIsDev] = useState(false);

  useEffect(() => {
    // Only allow in development
    if (process.env.NODE_ENV === 'production') {
      router.push('/');
      return;
    }
    setIsDev(true);
  }, [router]);

  if (!isDev) {
    return null;
  }
  const [errorSent, setErrorSent] = useState(false);

  const triggerUndefinedFunction = () => {
    try {
      // This will throw an error - intentionally calling undefined function for testing
      // eslint-disable-next-line @typescript-eslint/no-implied-eval
      (window as unknown as { myUndefinedFunction?: () => void }).myUndefinedFunction?.();
      // If function doesn't exist, throw error manually
      throw new ReferenceError("myUndefinedFunction is not defined");
    } catch (error) {
      // Capture the error in Sentry
      Sentry.captureException(error);
      setErrorSent(true);
      console.log("✅ Error captured and sent to Sentry:", error);
    }
  };

  const triggerManualError = () => {
    try {
      throw new Error("Manual test error from Sentry setup");
    } catch (error) {
      Sentry.captureException(error);
      setErrorSent(true);
      console.log("✅ Manual error captured and sent to Sentry:", error);
    }
  };

  const testWithSpan = async () => {
    await Sentry.startSpan(
      {
        name: "Test Undefined Function Call",
        op: "test.undefined_function",
      },
      async () => {
        try {
          // Intentionally calling undefined function for testing
          // eslint-disable-next-line @typescript-eslint/no-implied-eval
          (window as unknown as { myUndefinedFunction?: () => void }).myUndefinedFunction?.();
          // If function doesn't exist, throw error manually
          throw new ReferenceError("myUndefinedFunction is not defined");
        } catch (error) {
          Sentry.captureException(error);
          setErrorSent(true);
          console.log("✅ Error with span captured:", error);
        }
      },
    );
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h1>🧪 Sentry Test Page</h1>
      
      <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div style={{ padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" }}>
          <h2>Test 1: Undefined Function Error</h2>
          <p>This will call `myUndefinedFunction()` which doesn't exist, triggering an error.</p>
          <button
            onClick={triggerUndefinedFunction}
            style={{
              padding: "0.75rem 1.5rem",
              backgroundColor: "#7553FF",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Trigger myUndefinedFunction() Error
          </button>
        </div>

        <div style={{ padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" }}>
          <h2>Test 2: Manual Error</h2>
          <p>This will throw a custom error message.</p>
          <button
            onClick={triggerManualError}
            style={{
              padding: "0.75rem 1.5rem",
              backgroundColor: "#7553FF",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Trigger Manual Error
          </button>
        </div>

        <div style={{ padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" }}>
          <h2>Test 3: Error with Span (Tracing)</h2>
          <p>This will trigger an error within a Sentry span for performance tracking.</p>
          <button
            onClick={testWithSpan}
            style={{
              padding: "0.75rem 1.5rem",
              backgroundColor: "#7553FF",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Trigger Error with Span
          </button>
        </div>
      </div>

      {errorSent && (
        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            backgroundColor: "#00F261",
            color: "#181423",
            borderRadius: "8px",
            border: "1px solid #00BF4D",
          }}
        >
          <h3>✅ Error Sent to Sentry!</h3>
          <p>
            Check your Sentry dashboard:{" "}
            <a
              href="https://mentark-tech.sentry.io/issues/?project=4510611625082960"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#181423", textDecoration: "underline" }}
            >
              View Issues
            </a>
          </p>
          <p style={{ fontSize: "14px", marginTop: "0.5rem" }}>
            Note: It may take 10-30 seconds for errors to appear in the dashboard.
          </p>
        </div>
      )}

      <div style={{ marginTop: "2rem", padding: "1rem", backgroundColor: "#f5f5f5", borderRadius: "8px" }}>
        <h3>📋 Configuration Check</h3>
        <p>
          <strong>DSN:</strong> {process.env.NEXT_PUBLIC_SENTRY_DSN ? "✅ Set" : "❌ Not Set"}
        </p>
        <p>
          <strong>Debug Mode:</strong> {process.env.NODE_ENV === "development" ? "✅ Enabled" : "❌ Disabled"}
        </p>
        <p style={{ fontSize: "12px", color: "#666", marginTop: "0.5rem" }}>
          Open browser console (F12) to see Sentry debug messages.
        </p>
      </div>
    </div>
  );
}

