"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { RefreshCw, Home, AlertTriangle, AlertOctagon } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#fafafa] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-red-50/50 rounded-full blur-3xl mix-blend-multiply opacity-70" />
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-rose-50/50 rounded-full blur-3xl mix-blend-multiply opacity-70" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" as any }}
        className="max-w-lg w-full text-center relative z-10"
      >
        {/* Icon Abstract */}
        <motion.div
          initial={{ scale: 0.8, rotate: 10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.1
          }}
          className="w-24 h-24 bg-white rounded-3xl shadow-xl shadow-red-100/50 flex items-center justify-center mx-auto mb-8 border border-red-50"
        >
          <div className="relative">
            <AlertTriangle className="w-10 h-10 text-rose-500" />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4 }}
              className="absolute -top-1 -right-1 bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shadow-sm"
            >
              !
            </motion.div>
          </div>
        </motion.div>

        <h1 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">
          Something went wrong
        </h1>

        <p className="text-slate-500 text-lg leading-relaxed max-w-sm mx-auto mb-8">
          We encountered an unexpected error. This has been logged and we&apos;re working to fix it.
        </p>

        {process.env.NODE_ENV === 'development' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mb-8 text-left"
          >
            <details className="bg-white p-4 rounded-xl border border-red-100 shadow-sm text-sm group">
              <summary className="cursor-pointer font-medium text-slate-700 flex items-center gap-2 select-none group-open:mb-2">
                <AlertOctagon className="w-4 h-4 text-rose-500" />
                Error Details (Development Only)
              </summary>
              <pre className="whitespace-pre-wrap text-rose-600 text-xs font-mono bg-rose-50 p-3 rounded-lg overflow-auto max-h-40 border border-rose-100/50">
                {error.message}
                {error.digest && `\nDigest: ${error.digest}`}
              </pre>
            </details>
          </motion.div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-700 font-semibold rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm group"
          >
            <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}