"use client";

import * as Sentry from "@sentry/nextjs";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Bug,
  AlertOctagon,
  Activity,
  CheckCircle2,
  ShieldCheck,
  Settings,
  Terminal,
  ExternalLink
} from "lucide-react";

export default function TestSentryPage() {
  const router = useRouter();
  const [isDev, setIsDev] = useState(false);
  const [errorSent, setErrorSent] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV === "production") {
      router.push("/");
      return;
    }
    setIsDev(true);
  }, [router]);

  if (!isDev) return null;

  const triggerUndefinedFunction = () => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-implied-eval
      (window as unknown as { myUndefinedFunction?: () => void }).myUndefinedFunction?.();
      throw new ReferenceError("myUndefinedFunction is not defined");
    } catch (error) {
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
          // eslint-disable-next-line @typescript-eslint/no-implied-eval
          (window as unknown as { myUndefinedFunction?: () => void }).myUndefinedFunction?.();
          throw new ReferenceError("myUndefinedFunction is not defined");
        } catch (error) {
          Sentry.captureException(error);
          setErrorSent(true);
          console.log("✅ Error with span captured:", error);
        }
      },
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 font-sans text-slate-900">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Header Content */}
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 bg-purple-600 rounded-2xl shadow-lg shadow-purple-200">
            <Bug className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Sentry Diagnostics</h1>
            <p className="text-slate-500 text-lg">Verify error tracking and performance monitoring integration.</p>
          </div>
        </div>

        {errorSent && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-green-50 border border-green-200 rounded-2xl p-6 flex items-start gap-4 shadow-sm"
          >
            <div className="p-2 bg-green-100 rounded-full text-green-600">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-green-900 mb-1">Error Captured Successfully!</h3>
              <p className="text-green-800 mb-3">The error has been logged to your Sentry dashboard. It may take 10-30 seconds to appear.</p>
              <a
                href="https://mentark-tech.sentry.io/issues/?project=4510611625082960"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-900 underline underline-offset-2"
              >
                View in Sentry Dashboard <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-6"
        >
          {/* Test Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div variants={itemVariants} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center mb-4">
                <AlertOctagon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Undefined Function</h3>
              <p className="text-sm text-slate-500 mb-6">Triggers a ReferenceError by calling a non-existent function.</p>
              <button
                onClick={triggerUndefinedFunction}
                className="w-full py-2.5 px-4 bg-white border-2 border-slate-200 text-slate-700 font-semibold rounded-lg hover:border-red-500 hover:text-red-600 transition-colors"
              >
                Trigger Error
              </button>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-4">
                <Bug className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Manual Exception</h3>
              <p className="text-sm text-slate-500 mb-6">Manually throws and captures a standard JavaScript Error.</p>
              <button
                onClick={triggerManualError}
                className="w-full py-2.5 px-4 bg-white border-2 border-slate-200 text-slate-700 font-semibold rounded-lg hover:border-orange-500 hover:text-orange-600 transition-colors"
              >
                Throw Error
              </button>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Performance Span</h3>
              <p className="text-sm text-slate-500 mb-6">Wraps an error within a transaction span for tracing.</p>
              <button
                onClick={testWithSpan}
                className="w-full py-2.5 px-4 bg-white border-2 border-slate-200 text-slate-700 font-semibold rounded-lg hover:border-blue-500 hover:text-blue-600 transition-colors"
              >
                Test Trace
              </button>
            </motion.div>
          </div>

          {/* Configuration Card */}
          <motion.div variants={itemVariants} className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-white/10 rounded-lg">
                <Settings className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold">Configuration Status</h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                <div className={`p-1.5 rounded-full ${process.env.NEXT_PUBLIC_SENTRY_DSN ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">DSN Config</p>
                  <p className="font-mono text-sm">{process.env.NEXT_PUBLIC_SENTRY_DSN ? "Active & Set" : "Missing"}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                <div className={`p-1.5 rounded-full ${process.env.NODE_ENV === "development" ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'}`}>
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Environment</p>
                  <p className="font-mono text-sm capitalize">{process.env.NODE_ENV}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 text-center">
              <p className="text-sm text-slate-400 flex items-center justify-center gap-2">
                <Terminal className="w-4 h-4" />
                Check browser console (F12) for detailed debug logs
              </p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
}

