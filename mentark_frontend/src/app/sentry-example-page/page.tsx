"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Wifi,
  WifiOff,
  ExternalLink,
  BookOpen,
  Activity,
  Zap
} from "lucide-react";

// Sentry Example Error Class
class SentryExampleFrontendError extends Error {
  constructor(message: string | undefined) {
    super(message);
    this.name = "SentryExampleFrontendError";
  }
}

export default function SentryExamplePage() {
  const [hasSentError, setHasSentError] = useState(false);
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    Sentry.logger.info("Sentry example page loaded");
    async function checkConnectivity() {
      const result = await Sentry.diagnoseSdkConnectivity();
      setIsConnected(result !== "sentry-unreachable");
    }
    checkConnectivity();
  }, []);

  const triggerError = async () => {
    Sentry.logger.info("User clicked the button, throwing a sample error");
    await Sentry.startSpan(
      {
        name: "Example Frontend/Backend Span",
        op: "test",
      },
      async () => {
        try {
          const res = await fetch("/api/sentry-example-api");
          if (!res.ok) {
            setHasSentError(true);
          }
        } catch (e) {
          // ignore fetch error
        }
      },
    );
    throw new SentryExampleFrontendError(
      "This error is raised on the frontend of the example page.",
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-purple-100/50 rounded-full blur-3xl mix-blend-multiply opacity-70" />
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl mix-blend-multiply opacity-70" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12 relative z-10"
      >
        <div className="flex justify-center mb-8">
          <motion.div
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="w-20 h-20 bg-[#362D59] rounded-2xl flex items-center justify-center shadow-lg"
          >
            <svg
              className="w-10 h-10 text-white"
              fill="currentColor"
              viewBox="0 0 40 40"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M21.85 2.995a3.698 3.698 0 0 1 1.353 1.354l16.303 28.278a3.703 3.703 0 0 1-1.354 5.053 3.694 3.694 0 0 1-1.848.496h-3.828a31.149 31.149 0 0 0 0-3.09h3.815a.61.61 0 0 0 .537-.917L20.523 5.893a.61.61 0 0 0-1.057 0l-3.739 6.494a28.948 28.948 0 0 1 9.63 10.453 28.988 28.988 0 0 1 3.499 13.78v1.542h-9.852v-1.544a19.106 19.106 0 0 0-2.182-8.85 19.08 19.08 0 0 0-6.032-6.829l-1.85 3.208a15.377 15.377 0 0 1 6.382 12.484v1.542H3.696A3.694 3.694 0 0 1 0 34.473c0-.648.17-1.286.494-1.849l2.33-4.074a8.562 8.562 0 0 1 2.689 1.536L3.158 34.17a.611.611 0 0 0 .538.917h8.448a12.481 12.481 0 0 0-6.037-9.09l-1.344-.772 4.908-8.545 1.344.77a22.16 22.16 0 0 1 7.705 7.444 22.193 22.193 0 0 1 3.316 10.193h3.699a25.892 25.892 0 0 0-3.811-12.033 25.856 25.856 0 0 0-9.046-8.796l-1.344-.772 5.269-9.136a3.698 3.698 0 0 1 3.2-1.849c.648 0 1.285.17 1.847.495Z" />
            </svg>
          </motion.div>
        </div>

        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-900 mb-3">Sentry Integration Test</h1>
          <p className="text-slate-600 text-lg max-w-lg mx-auto leading-relaxed">
            Verify that your Next.js application is correctly sending error events to Sentry.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <a
            href="https://mentark-tech.sentry.io/issues/?project=4510611625082960"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 p-4 rounded-xl border border-slate-200 hover:border-purple-200 hover:bg-purple-50 group transition-all"
          >
            <ExternalLink className="w-5 h-5 text-purple-600 group-hover:scale-110 transition-transform" />
            <span className="font-semibold text-slate-700 group-hover:text-purple-700">View Issues Dashboard</span>
          </a>
          <a
            href="https://docs.sentry.io/platforms/javascript/guides/nextjs/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 p-4 rounded-xl border border-slate-200 hover:border-blue-200 hover:bg-blue-50 group transition-all"
          >
            <BookOpen className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
            <span className="font-semibold text-slate-700 group-hover:text-blue-700">Read Documentation</span>
          </a>
        </div>

        <div className="text-center space-y-6">
          <button
            onClick={triggerError}
            disabled={!isConnected}
            className="w-full sm:w-auto px-8 py-4 bg-[#6341F0] text-white text-lg font-bold rounded-xl hover:bg-[#553DB8] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-indigo-500/25 transition-all hover:-translate-y-1 flex items-center justify-center gap-3 mx-auto"
          >
            <AlertTriangle className="w-6 h-6" />
            Throw Sample Error
          </button>

          {!isConnected ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 text-left"
            >
              <WifiOff className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-red-900">Connection Error</h4>
                <p className="text-red-700 text-sm mt-1">
                  Sentry SDK cannot connect. This is often caused by ad-blockers preventing error reporting.
                </p>
              </div>
            </motion.div>
          ) : hasSentError ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center justify-center gap-3"
            >
              <div className="p-1 bg-green-100 rounded-full">
                <Zap className="w-4 h-4 text-green-600" />
              </div>
              <span className="font-semibold text-green-800">Error event sent successfully</span>
            </motion.div>
          ) : (
            <div className="h-[60px] flex items-center justify-center text-sm text-slate-400 gap-2">
              <Wifi className="w-4 h-4" />
              SDK Connected & Ready
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
