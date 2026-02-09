"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { BarChart3, Sparkles } from "lucide-react";
import AssessmentCard from "./AssessmentCard";

// ============================================================================
// TYPES
// ============================================================================

interface DiagnosticAssessment {
  type: "diagnostic";
  session_id: string;
  exam_type: "jee" | "neet";
  status: "in_progress" | "completed" | "abandoned";
  started_at: string;
  completed_at: string | null;
  current_section?: number;
  current_question_index?: number;
  scores: {
    academic_strength: number;
    cognitive_blueprint: number;
    exam_mindset: number;
    study_habits: number;
    rank_potential: number;
  } | null;
  rank_prediction: {
    estimated_score: number;
    score_range: [number, number];
    predicted_rank_range: string;
    confidence_level: number;
    stability_index: number;
    improvement_potential: number;
  } | null;
}

interface PossibilityAssessment {
  type: "possibility";
  session_id: string;
  exam_type: "jee" | "neet";
  attempt_type: "first_time" | "repeater";
  status: "in_progress" | "completed";
  completed_at: string | null;
  top_categories: Array<{
    id: string;
    name: string;
    fit_score: number;
  }>;
}

type Assessment = DiagnosticAssessment | PossibilityAssessment;

interface AssessmentListProps {
  assessments: Assessment[];
  examType: "jee" | "neet";
}

// ============================================================================
// COMPONENT
// ============================================================================

export default function AssessmentList({
  assessments,
  examType,
}: AssessmentListProps) {
  const router = useRouter();

  // Sort assessments: in_progress first, then by date (newest first)
  const sortedAssessments = [...assessments].sort((a, b) => {
    // In progress comes first
    if (a.status === "in_progress" && b.status !== "in_progress") return -1;
    if (a.status !== "in_progress" && b.status === "in_progress") return 1;

    // Then sort by date
    const dateA = a.type === "diagnostic" ? a.started_at : a.completed_at;
    const dateB = b.type === "diagnostic" ? b.started_at : b.completed_at;

    if (!dateA) return 1;
    if (!dateB) return -1;

    return new Date(dateB).getTime() - new Date(dateA).getTime();
  });

  // Empty state
  if (assessments.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8"
      >
        <div className="text-center">
          <div
            className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${
              examType === "jee"
                ? "from-blue-100 to-indigo-100"
                : "from-rose-100 to-orange-100"
            } flex items-center justify-center`}
          >
            <Sparkles
              className={`w-8 h-8 ${
                examType === "jee" ? "text-blue-500" : "text-rose-500"
              }`}
            />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">
            No {examType.toUpperCase()} Assessments Yet
          </h3>
          <p className="text-slate-600 mb-6">
            Start your first assessment to discover your potential and get
            personalized insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => router.push(`/${examType}/diagnostic`)}
              className={`px-6 py-3 rounded-xl bg-gradient-to-r ${
                examType === "jee"
                  ? "from-blue-500 to-indigo-600"
                  : "from-rose-500 to-orange-500"
              } text-white font-semibold hover:opacity-90 transition-opacity`}
            >
              Start Diagnostic Assessment
            </button>
            <button
              onClick={() => router.push(`/${examType}/possibility`)}
              className="px-6 py-3 rounded-xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200 transition-colors"
            >
              Explore Career Alternatives
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
        <BarChart3 className="w-5 h-5" />
        Assessment History
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedAssessments.map((assessment, idx) => (
          <AssessmentCard
            key={assessment.session_id}
            assessment={assessment}
            examType={examType}
            index={idx}
          />
        ))}
      </div>
    </div>
  );
}
