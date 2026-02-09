"use client";

import { motion } from "framer-motion";

interface ExamToggleProps {
  activeExam: "jee" | "neet";
  onToggle: (exam: "jee" | "neet") => void;
  hasJee: boolean;
  hasNeet: boolean;
}

export default function ExamToggle({
  activeExam,
  onToggle,
  hasJee,
  hasNeet,
}: ExamToggleProps) {
  // Don't render if user only has one exam type
  if (!hasJee || !hasNeet) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-2 inline-flex gap-2 shadow-lg border border-slate-200"
    >
      <button
        onClick={() => onToggle("jee")}
        className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
          activeExam === "jee"
            ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md"
            : "text-slate-600 hover:bg-slate-100"
        }`}
      >
        🎯 JEE Analytics
      </button>
      <button
        onClick={() => onToggle("neet")}
        className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
          activeExam === "neet"
            ? "bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-md"
            : "text-slate-600 hover:bg-slate-100"
        }`}
      >
        🏥 NEET Analytics
      </button>
    </motion.div>
  );
}
