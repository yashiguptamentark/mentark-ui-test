"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { X, ArrowRight, Home, RefreshCw, AlertCircle, HelpCircle } from "lucide-react";
import Link from "next/link";
import { trackEvent } from "@/lib/posthog/analytics";

export default function PaymentFailurePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const errorParam = searchParams.get("error");
    setError(errorParam);

    // Track payment failure page view
    if (errorParam) {
      trackEvent('payment_failure_page_viewed', {
        error: errorParam,
      });
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafafa] p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-red-50/60 rounded-full blur-3xl mix-blend-multiply opacity-70" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-orange-50/60 rounded-full blur-3xl mix-blend-multiply opacity-70" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" as any }}
        className="bg-white rounded-[32px] shadow-2xl shadow-slate-200/50 p-8 max-w-md w-full relative z-10 border border-white/50 backdrop-blur-sm"
      >
        {/* Animated Icon */}
        <div className="flex justify-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
            className="w-24 h-24 bg-gradient-to-tr from-red-400 to-rose-500 rounded-full flex items-center justify-center shadow-lg shadow-red-200"
          >
            <motion.div
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <X className="w-12 h-12 text-white stroke-[3px]" />
            </motion.div>
          </motion.div>
        </div>

        <div className="text-center mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-3xl font-bold text-slate-900 mb-2"
          >
            Payment Failed
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-slate-500"
          >
            We couldn&apos;t process your transaction. Don&apos;t worry, no money was deducted.
          </motion.p>
        </div>

        {/* Error Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-red-50/50 rounded-2xl p-5 mb-6 border border-red-100"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-semibold text-red-900 mb-1">
                Why did this happen?
              </h3>
              <p className="text-sm text-red-700 leading-relaxed">
                {error || "Your bank declined the transaction. This often happens due to incorrect card details or insufficient funds."}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Troubleshooting Tips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mb-8 pl-1"
        >
          <h4 className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" /> Suggstions
          </h4>
          <ul className="space-y-2">
            {[
              "Check your card details and try again",
              "Ensure you have sufficient balance",
              "Try using a different payment method"
            ].map((tip, idx) => (
              <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                {tip}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="flex flex-col gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <button
            onClick={() => router.back()}
            className="group w-full flex items-center justify-center gap-2 px-6 py-4 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white text-slate-600 font-semibold rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </motion.div>

        <motion.p
          className="text-xs text-center text-slate-400 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Need help? <Link href="/contact" className="underline hover:text-slate-600">Contact Support</Link>
        </motion.p>
      </motion.div>
    </div>
  );
}
