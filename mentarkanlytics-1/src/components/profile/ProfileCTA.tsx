"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { User, ArrowRight } from "lucide-react";

interface ProfileCTAProps {
  examType?: "jee" | "neet";
  variant?: "card" | "inline" | "banner";
  className?: string;
}

/**
 * ProfileCTA - Call to action to view user profile
 * 
 * Variants:
 * - card: Full card with icon and description
 * - inline: Compact inline button
 * - banner: Full-width banner style
 */
export default function ProfileCTA({ 
  examType = "jee", 
  variant = "card",
  className = "" 
}: ProfileCTAProps) {
  const router = useRouter();

  const gradient = examType === "jee" 
    ? "from-blue-500 to-indigo-600" 
    : "from-rose-500 to-orange-500";

  const bgGradient = examType === "jee"
    ? "from-blue-50 to-indigo-50"
    : "from-rose-50 to-orange-50";

  const borderColor = examType === "jee"
    ? "border-blue-200"
    : "border-rose-200";

  if (variant === "inline") {
    return (
      <button
        onClick={() => router.push("/profile")}
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r ${gradient} text-white font-medium text-sm hover:shadow-md transition-all ${className}`}
      >
        <User className="w-4 h-4" />
        View Profile
      </button>
    );
  }

  if (variant === "banner") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`bg-gradient-to-r ${bgGradient} border ${borderColor} rounded-2xl p-6 ${className}`}
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center`}>
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">View Your Complete Profile</h3>
              <p className="text-sm text-slate-600">See all your assessments, scores, and progress in one place</p>
            </div>
          </div>
          <button
            onClick={() => router.push("/profile")}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r ${gradient} text-white font-semibold hover:shadow-lg transition-all whitespace-nowrap`}
          >
            Go to Profile
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    );
  }

  // Default: card variant
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-2xl shadow-lg border border-slate-200 p-6 ${className}`}
    >
      <div className="flex items-center gap-4 mb-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center`}>
          <User className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="font-bold text-slate-900 text-lg">Your Profile</h3>
          <p className="text-sm text-slate-600">Track all your assessments</p>
        </div>
      </div>
      
      <p className="text-slate-600 text-sm mb-4">
        View your complete assessment history, track your progress, and access personalized insights all in one place.
      </p>
      
      <button
        onClick={() => router.push("/profile")}
        className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r ${gradient} text-white font-semibold hover:shadow-lg transition-all`}
      >
        View Profile
        <ArrowRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
