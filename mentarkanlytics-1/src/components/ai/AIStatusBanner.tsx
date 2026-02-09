/**
 * AI STATUS BANNER
 * 
 * Displays user-friendly message when AI is unavailable or using fallback.
 * This ensures users always know the state of AI-generated content.
 */

import React from 'react';
import { AIStatus, AIBlock } from '@/lib/ai/contracts/AIBlock';
import { AlertCircle, Info, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AIStatusBannerProps {
  status: AIStatus;
  message?: string;
}

/**
 * AI Status Banner Component
 * 
 * Shows appropriate message based on AI status:
 * - success: No banner (AI working normally)
 * - fallback: Info banner explaining simplified content
 * - unavailable: Warning banner explaining AI unavailable
 */
export default function AIStatusBanner({ status, message }: AIStatusBannerProps) {
  let icon;
  let bgColor;
  let textColor;
  let defaultMessage;

  switch (status) {
    case 'success':
      icon = <CheckCircle2 className="h-5 w-5" />;
      bgColor = 'bg-green-100';
      textColor = 'text-green-800';
      defaultMessage = 'AI insights are dynamic and personalized for you.';
      break;
    case 'fallback':
      icon = <Info className="h-5 w-5" />;
      bgColor = 'bg-yellow-100';
      textColor = 'text-yellow-800';
      defaultMessage = 'AI insights are temporarily simplified. Showing analysis based on your data.';
      break;
    case 'unavailable':
      icon = <AlertCircle className="h-5 w-5" />;
      bgColor = 'bg-red-100';
      textColor = 'text-red-800';
      defaultMessage = 'AI insights are currently unavailable. Showing deterministic analytics only.';
      break;
    default:
      return null;
  }

  // Don't show banner if AI is successful
  if (status === 'success') {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className={`p-3 rounded-lg flex items-center gap-3 ${bgColor} ${textColor} text-sm font-medium shadow-sm`}
        role="status"
      >
        {icon}
        <span>{message || defaultMessage}</span>
      </motion.div>
    </AnimatePresence>
  );
}

/**
 * Helper hook to check AI status
 */
export function useAIStatus(ai: AIBlock<any> | null | undefined) {
  if (!ai) {
    return {
      isSuccess: false,
      isFallback: true,
      isUnavailable: true,
      shouldShowBanner: true,
      status: 'unavailable' as const,
    };
  }

  return {
    isSuccess: ai.status === 'success' && !ai.fallback_used,
    isFallback: ai.fallback_used || ai.status === 'fallback',
    isUnavailable: ai.status === 'unavailable',
    shouldShowBanner: ai.fallback_used || ai.status !== 'success',
    status: ai.status,
    reason: ai.reason,
    errorMessage: ai.error_message,
  };
}

