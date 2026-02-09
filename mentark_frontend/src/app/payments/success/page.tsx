"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Check, ArrowRight, Home, Receipt, Calendar, CreditCard, Download } from "lucide-react";
import Link from "next/link";
import { trackEvent } from "@/lib/posthog/analytics";

export default function PaymentSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [paymentId, setPaymentId] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);

  useEffect(() => {
    const paymentIdParam = searchParams.get("payment_id");
    const orderIdParam = searchParams.get("order_id");

    setPaymentId(paymentIdParam);
    setOrderId(orderIdParam);

    // Track payment success page view
    if (paymentIdParam && orderIdParam) {
      trackEvent('payment_success_page_viewed', {
        payment_id: paymentIdParam,
        order_id: orderIdParam,
      });
    }
  }, [searchParams]);

  const currentDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafafa] p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-emerald-50/60 rounded-full blur-3xl mix-blend-multiply opacity-70" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-teal-50/60 rounded-full blur-3xl mix-blend-multiply opacity-70" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" as any }}
        className="bg-white rounded-[32px] shadow-2xl shadow-slate-200/50 p-8 max-w-md w-full relative z-10 border border-white/50 backdrop-blur-sm"
      >
        {/* Animated Checkmark */}
        <div className="flex justify-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
            className="w-24 h-24 bg-gradient-to-tr from-emerald-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-200"
          >
            <motion.div
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <Check className="w-12 h-12 text-white stroke-[3px]" />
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
            Payment Successful
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-slate-500"
          >
            Thank you for your purchase. Your transaction has been completed.
          </motion.p>
        </div>

        {/* Receipt Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-slate-50 rounded-2xl p-5 mb-8 border border-slate-100 relative overflow-hidden"
        >
          {/* Receipt Top Pattern */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-[linear-gradient(90deg,transparent_50%,#e2e8f0_50%)] bg-[length:10px_100%] opacity-30" />

          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-slate-200/60">
              <span className="flex items-center gap-2 text-sm text-slate-500">
                <Calendar className="w-4 h-4" /> Date
              </span>
              <span className="text-sm font-medium text-slate-900">{currentDate}</span>
            </div>

            {paymentId && (
              <div className="flex items-center justify-between py-2 border-b border-slate-200/60">
                <span className="flex items-center gap-2 text-sm text-slate-500">
                  <Receipt className="w-4 h-4" /> Transaction ID
                </span>
                <span className="text-sm font-medium text-slate-900 font-mono tracking-tight">{paymentId}</span>
              </div>
            )}

            {orderId && (
              <div className="flex items-center justify-between py-2">
                <span className="flex items-center gap-2 text-sm text-slate-500">
                  <CreditCard className="w-4 h-4" /> Order Reference
                </span>
                <span className="text-sm font-medium text-slate-900 font-mono tracking-tight">{orderId}</span>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          className="flex flex-col gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Link
            href="/"
            className="group w-full flex items-center justify-center gap-2 px-6 py-4 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <Home className="w-5 h-5" />
            <span>Return to Home</span>
            <ArrowRight className="w-4 h-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
          </Link>

          <button
            onClick={() => window.print()}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white text-slate-600 font-semibold rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download Receipt</span>
          </button>
        </motion.div>

        <motion.p
          className="text-xs text-center text-slate-400 mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          A confirmation email has been sent to your inbox.
        </motion.p>
      </motion.div>
    </div>
  );
}
