"use client";

import { motion } from "framer-motion";
import { Award, Target, TrendingUp, Clock } from "lucide-react";

interface StatsFooterProps {
  stats: {
    total: number;
    completed: number;
    in_progress: number;
  };
  examType: "jee" | "neet";
}

export default function StatsFooter({ stats, examType }: StatsFooterProps) {
  // Determine badge based on completed assessments
  const getBadge = () => {
    if (stats.completed >= 5) return { name: "Expert Analyst", emoji: "🏆" };
    if (stats.completed >= 3) return { name: "Active Explorer", emoji: "⭐" };
    if (stats.completed >= 1) return { name: "First Steps", emoji: "🌱" };
    return { name: "Newcomer", emoji: "👋" };
  };

  const badge = getBadge();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        {/* Total Assessments */}
        <div>
          <div className="flex justify-center mb-2">
            <div
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                examType === "jee"
                  ? "from-blue-100 to-indigo-100"
                  : "from-rose-100 to-orange-100"
              } flex items-center justify-center`}
            >
              <Target
                className={`w-6 h-6 ${
                  examType === "jee" ? "text-blue-600" : "text-rose-600"
                }`}
              />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
          <p className="text-sm text-slate-600">Total Attempts</p>
        </div>

        {/* Completed */}
        <div>
          <div className="flex justify-center mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900">{stats.completed}</p>
          <p className="text-sm text-slate-600">Completed</p>
        </div>

        {/* In Progress */}
        <div>
          <div className="flex justify-center mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
              <Clock className="w-6 h-6 text-amber-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900">{stats.in_progress}</p>
          <p className="text-sm text-slate-600">In Progress</p>
        </div>

        {/* Badge */}
        <div>
          <div className="flex justify-center mb-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-2xl">{badge.emoji}</p>
          <p className="text-sm text-slate-600">{badge.name}</p>
        </div>
      </div>
    </motion.div>
  );
}
