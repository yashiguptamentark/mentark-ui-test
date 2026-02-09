"use client";

import { motion } from "framer-motion";
import { GraduationCap, Target, BookOpen } from "lucide-react";

interface ContextCardProps {
  education: {
    institution_type: string;
    institution_name: string;
    degree_type: string | null;
    college_name_raw: string | null;
    college_source: string | null;
    preparation_method: string | null;
  } | null;
  context: {
    academic_level: string;
    exam_type: string | null;
    class: number | null;
    stream: string | null;
    degree_type: string | null;
    year: number | null;
  } | null;
  examType: "jee" | "neet";
}

export default function ContextCard({
  education,
  context,
  examType,
}: ContextCardProps) {
  // Get preparation method from education data or sessionStorage as fallback
  const prepMethod = education?.preparation_method 
    || (typeof window !== "undefined" ? sessionStorage.getItem("preparation_method") : null) 
    || "Not specified";

  // Determine class display
  const classDisplay = context?.class
    ? `Class ${context.class}`
    : context?.academic_level === "11_12"
    ? "Class 11/12"
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${
            examType === "jee"
              ? "from-blue-500 to-indigo-600"
              : "from-rose-500 to-orange-500"
          } flex items-center justify-center`}
        >
          {examType === "jee" ? (
            <Target className="w-5 h-5 text-white" />
          ) : (
            <GraduationCap className="w-5 h-5 text-white" />
          )}
        </div>
        <h2 className="text-lg font-bold text-slate-900">Preparation Context</h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Exam Badge */}
        <div className="p-3 bg-slate-50 rounded-xl">
          <p className="text-xs font-medium text-slate-500 mb-1">Exam</p>
          <div className="flex items-center gap-2">
            <span
              className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                examType === "jee"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-rose-100 text-rose-700"
              }`}
            >
              {examType.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Class */}
        {classDisplay && (
          <div className="p-3 bg-slate-50 rounded-xl">
            <p className="text-xs font-medium text-slate-500 mb-1">Class</p>
            <p className="text-sm font-semibold text-slate-900">{classDisplay}</p>
          </div>
        )}

        {/* Preparation Method */}
        <div className={`p-3 bg-slate-50 rounded-xl ${classDisplay ? "col-span-2" : ""}`}>
          <p className="text-xs font-medium text-slate-500 mb-1">
            Preparation Method
          </p>
          <p className="text-sm font-semibold text-slate-900">{prepMethod}</p>
        </div>
      </div>

      {/* Institution */}
      {education && (
        <div className="mt-4 p-3 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-slate-500" />
            <p className="text-sm text-slate-600">
              <span className="font-medium">{education.institution_name}</span>
            </p>
          </div>
        </div>
      )}
    </motion.div>
  );
}
