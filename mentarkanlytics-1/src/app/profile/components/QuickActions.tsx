"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  TrendingUp,
  Compass,
  FileText,
  Share2,
  Zap,
} from "lucide-react";
import { shareContent, generateProfileShareData } from "@/lib/utils/share";

interface QuickActionsProps {
  examType: "jee" | "neet";
  hasCompletedDiagnostic: boolean;
  hasCompletedPossibility: boolean;
}

export default function QuickActions({
  examType,
  hasCompletedDiagnostic,
  hasCompletedPossibility,
}: QuickActionsProps) {
  const router = useRouter();

  const handleShare = async () => {
    const shareData = generateProfileShareData();
    const result = await shareContent(shareData);
    
    if (result.success && result.method === "clipboard") {
      alert("Link copied to clipboard!");
    } else if (!result.success) {
      alert("Unable to share. Please try again.");
    }
  };

  const actions = [
    {
      icon: <TrendingUp className="w-5 h-5" />,
      label: "New Diagnostic",
      gradient:
        examType === "jee" ? "from-blue-500 to-cyan-500" : "from-rose-500 to-pink-500",
      onClick: () => router.push(`/${examType}/diagnostic`),
      disabled: false,
    },
    {
      icon: <Compass className="w-5 h-5" />,
      label: "Explore Alternatives",
      gradient:
        examType === "jee"
          ? "from-purple-500 to-indigo-500"
          : "from-orange-500 to-amber-500",
      onClick: () => router.push(`/${examType}/possibility`),
      disabled: false,
    },
    {
      icon: <FileText className="w-5 h-5" />,
      label: "Study Roadmap",
      gradient: "from-emerald-500 to-teal-600",
      onClick: () => router.push(`/${examType}/diagnostic/results`),
      disabled: !hasCompletedDiagnostic,
    },
    {
      icon: <Share2 className="w-5 h-5" />,
      label: "Share Results",
      gradient: "from-violet-500 to-purple-600",
      onClick: handleShare,
      disabled: !hasCompletedDiagnostic && !hasCompletedPossibility,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35 }}
      className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
          <Zap className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-lg font-bold text-slate-900">Quick Actions</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {actions.map((action, idx) => (
          <button
            key={idx}
            onClick={action.onClick}
            disabled={action.disabled}
            className={`p-4 rounded-xl bg-gradient-to-br ${action.gradient} text-white hover:opacity-90 transition-all group disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <div className="flex flex-col items-center gap-2">
              <div className="p-2 bg-white/20 rounded-lg group-hover:scale-110 transition-transform group-disabled:scale-100">
                {action.icon}
              </div>
              <span className="text-xs font-medium text-center">{action.label}</span>
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );
}
