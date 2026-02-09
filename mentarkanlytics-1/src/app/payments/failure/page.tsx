"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { XCircle, ArrowRight, Home, RefreshCw } from "lucide-react";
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-orange-50 to-amber-50 p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <XCircle className="w-12 h-12 text-red-600" />
        </motion.div>

        <h1 className="text-3xl font-bold text-slate-900 mb-2">Payment Failed</h1>
        <p className="text-slate-600 mb-4">
          We couldn't process your payment. Please try again.
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 text-left">
            <p className="text-xs font-semibold text-red-600 mb-1">Error Details</p>
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 text-left">
          <p className="text-sm text-amber-800">
            <strong>Common reasons for payment failure:</strong>
          </p>
          <ul className="text-xs text-amber-700 mt-2 list-disc list-inside space-y-1">
            <li>Insufficient funds in your account</li>
            <li>Card expired or invalid</li>
            <li>Network connectivity issues</li>
            <li>Bank declined the transaction</li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => router.back()}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200"
          >
            <RefreshCw className="w-5 h-5" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition-all duration-200"
          >
            <Home className="w-5 h-5" />
            <span>Go to Home</span>
          </Link>
        </div>

        <p className="text-xs text-slate-500 mt-6">
          If the problem persists, please contact our support team.
        </p>
      </motion.div>
    </div>
  );
}
