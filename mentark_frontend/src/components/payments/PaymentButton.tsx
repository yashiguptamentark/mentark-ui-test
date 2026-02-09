"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, Loader2 } from "lucide-react";
import { paymentEvents } from "@/lib/posthog/analytics";

interface PaymentButtonProps {
  amount: number;
  currency?: string;
  description?: string;
  onSuccess?: (paymentId: string, orderId: string) => void;
  onError?: (error: string) => void;
  className?: string;
  disabled?: boolean;
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

export function PaymentButton({
  amount,
  currency = "INR",
  description,
  onSuccess,
  onError,
  className = "",
  disabled = false,
}: PaymentButtonProps) {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (disabled || loading) return;

    try {
      setLoading(true);

      // Track payment initiation
      paymentEvents.initiated(amount, currency, description || 'premium');

      // Step 1: Create order
      const orderResponse = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount,
          currency,
          receipt: `receipt_${Date.now()}`,
          notes: {
            description: description || "Payment for services",
          },
        }),
      });

      const orderData = await orderResponse.json();

      if (!orderData.success || !orderData.order) {
        throw new Error(orderData.error || "Failed to create order");
      }

      const { order } = orderData;

      // Store payment session in cookie for persistence across redirects
      const { setPaymentSession } = await import('@/lib/utils/user-storage');
      setPaymentSession({
        orderId: order.id,
        amount: amount,
        timestamp: Date.now(),
      });

      // Step 2: Load Razorpay script if not already loaded
      if (!window.Razorpay) {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;
        document.body.appendChild(script);

        await new Promise((resolve, reject) => {
          script.onload = resolve;
          script.onerror = reject;
        });
      }

      // Step 3: Open Razorpay checkout
      const razorpayKeyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
      if (!razorpayKeyId) {
        throw new Error("Razorpay key ID is not configured");
      }

      const options = {
        key: razorpayKeyId,
        amount: order.amount,
        currency: order.currency,
        name: "Mentark Analytics",
        description: description || "Payment for services",
        order_id: order.id,
        handler: async function (response: any) {
          try {
            // Step 4: Verify payment
            const verifyResponse = await fetch("/api/payments/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                orderId: response.razorpay_order_id,
                paymentId: response.razorpay_payment_id,
                signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyResponse.json();

            if (verifyData.success && verifyData.verified) {
              // Clear payment session
              const { clearPaymentSession } = await import('@/lib/utils/user-storage');
              clearPaymentSession();
              
              // Track successful payment
              paymentEvents.completed(amount, currency, response.razorpay_order_id);
              
              // Payment successful
              if (onSuccess) {
                onSuccess(response.razorpay_payment_id, response.razorpay_order_id);
              } else {
                // Default: redirect to success page
                window.location.href = `/payments/success?payment_id=${response.razorpay_payment_id}&order_id=${response.razorpay_order_id}`;
              }
            } else {
              throw new Error(verifyData.error || "Payment verification failed");
            }
          } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Payment verification failed";
            // Track payment failure
            paymentEvents.failed(amount, currency, errorMessage);
            if (onError) {
              onError(errorMessage);
            } else {
              window.location.href = `/payments/failure?error=${encodeURIComponent(errorMessage)}`;
            }
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          // You can prefill user details if available
          // name: user.name,
          // email: user.email,
          // contact: user.phone,
        },
        theme: {
          color: "#3b82f6",
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      setLoading(false);
      const errorMessage = error instanceof Error ? error.message : "Payment initialization failed";
      // Track payment failure
      paymentEvents.failed(amount, currency, errorMessage);
      
      if (onError) {
        onError(errorMessage);
      } else {
        alert(`Error: ${errorMessage}`);
      }
    }
  };

  return (
    <motion.button
      onClick={handlePayment}
      disabled={disabled || loading}
      className={`
        flex items-center justify-center gap-2 px-6 py-3
        bg-gradient-to-r from-blue-500 to-indigo-600
        text-white font-semibold rounded-xl
        hover:from-blue-600 hover:to-indigo-700
        disabled:opacity-50 disabled:cursor-not-allowed
        transition-all duration-200
        shadow-lg hover:shadow-xl
        ${className}
      `}
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
    >
      {loading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Processing...</span>
        </>
      ) : (
        <>
          <CreditCard className="w-5 h-5" />
          <span>Pay ₹{amount.toLocaleString("en-IN")}</span>
        </>
      )}
    </motion.button>
  );
}
