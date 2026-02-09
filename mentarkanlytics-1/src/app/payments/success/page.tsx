"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Home } from "lucide-react";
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

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </motion.div>

        <h1 className="text-3xl font-bold text-slate-900 mb-2">Payment Successful!</h1>
        <p className="text-slate-600 mb-6">
          Your payment has been processed successfully.
        </p>

        {(paymentId || orderId) && (
          <div className="bg-slate-50 rounded-xl p-4 mb-6 text-left">
            {paymentId && (
              <div className="mb-2">
                <p className="text-xs font-semibold text-slate-500 mb-1">Payment ID</p>
                <p className="text-sm font-mono text-slate-900">{paymentId}</p>
              </div>
            )}
            {orderId && (
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-1">Order ID</p>
                <p className="text-sm font-mono text-slate-900">{orderId}</p>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-col gap-3">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-200"
          >
            <Home className="w-5 h-5" />
            <span>Go to Home</span>
          </Link>
          
          <button
            onClick={() => router.back()}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition-all duration-200"
          >
            <ArrowRight className="w-5 h-5" />
            <span>Go Back</span>
          </button>
        </div>

        <p className="text-xs text-slate-500 mt-6">
          A confirmation email has been sent to your registered email address.
        </p>
      </motion.div>
    </div>
  );
}
