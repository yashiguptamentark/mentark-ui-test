"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  ChevronRight,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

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

interface AssessmentCardProps {
  assessment: Assessment;
  examType: "jee" | "neet";
  index: number;
}

// ============================================================================
// COMPONENT
// ============================================================================

export default function AssessmentCard({
  assessment,
  examType,
  index,
}: AssessmentCardProps) {
  const router = useRouter();

  const isCompleted = assessment.status === "completed";
  const isInProgress = assessment.status === "in_progress";
  const isDiagnostic = assessment.type === "diagnostic";

  // Get gradient based on type
  const gradient = isDiagnostic
    ? examType === "jee"
      ? "from-blue-500 to-cyan-500"
      : "from-rose-500 to-pink-500"
    : examType === "jee"
    ? "from-purple-500 to-indigo-500"
    : "from-orange-500 to-amber-500";

  // Get title and icon
  const title = isDiagnostic
    ? `${examType.toUpperCase()} Diagnostic Assessment`
    : `Career Alternatives Explorer`;

  const icon = isDiagnostic ? "🔬" : "🧭";

  // Format date
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "In Progress";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Handle view details
  const handleViewDetails = () => {
    if (isDiagnostic) {
      router.push(`/${examType}/diagnostic/${assessment.session_id}/info`);
    } else {
      router.push(`/${examType}/possibility/results`);
    }
  };

  // Handle continue/retake
  const handleAction = () => {
    if (isInProgress) {
      router.push(`/${examType}/${isDiagnostic ? "diagnostic" : "possibility"}`);
    } else {
      router.push(`/${examType}/${isDiagnostic ? "diagnostic" : "possibility"}`);
    }
  };

  // Calculate progress for in-progress assessments
  const calculateProgress = () => {
    if (!isDiagnostic) return 50; // Default for possibility
    const diag = assessment as DiagnosticAssessment;
    // Estimate based on section and question
    const section = diag.current_section || 0;
    const questionIdx = diag.current_question_index || 0;
    // Assuming 5 sections with ~10 questions each
    return Math.min(95, Math.round(((section * 10 + questionIdx) / 50) * 100));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + index * 0.05 }}
      className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow"
    >
      {/* Header */}
      <div className={`bg-gradient-to-r ${gradient} p-4`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{icon}</span>
            <div>
              <h3 className="text-lg font-bold text-white">{title}</h3>
              <p className="text-sm text-white/80">
                {isCompleted
                  ? `Completed: ${formatDate(
                      isDiagnostic
                        ? (assessment as DiagnosticAssessment).completed_at
                        : (assessment as PossibilityAssessment).completed_at
                    )}`
                  : "In Progress"}
              </p>
            </div>
          </div>
          {isCompleted ? (
            <CheckCircle2 className="w-6 h-6 text-white/90" />
          ) : (
            <Clock className="w-6 h-6 text-white/90" />
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Diagnostic Assessment Content */}
        {isDiagnostic && isCompleted && (assessment as DiagnosticAssessment).scores && (
          <div className="space-y-4">
            <div className="grid grid-cols-5 gap-2">
              {Object.entries((assessment as DiagnosticAssessment).scores!).map(
                ([key, value]) => (
                  <div key={key} className="text-center p-2 bg-slate-50 rounded-lg">
                    <p className="text-lg font-bold text-slate-900">{value}%</p>
                    <p className="text-[10px] text-slate-500 leading-tight">
                      {key
                        .split("_")
                        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                        .join(" ")}
                    </p>
                  </div>
                )
              )}
            </div>

            {(assessment as DiagnosticAssessment).rank_prediction && (
              <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-blue-600">
                      Predicted Rank Range
                    </p>
                    <p className="text-xl font-bold text-blue-900">
                      {(assessment as DiagnosticAssessment).rank_prediction!
                        .predicted_rank_range}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Confidence</p>
                    <p className="text-lg font-semibold text-slate-700">
                      {(assessment as DiagnosticAssessment).rank_prediction!
                        .confidence_level}
                      %
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Possibility Layer Content */}
        {!isDiagnostic &&
          isCompleted &&
          (assessment as PossibilityAssessment).top_categories.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-700 mb-3">
                Top Career Matches:
              </p>
              {(assessment as PossibilityAssessment).top_categories.map(
                (cat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2 bg-slate-50 rounded-lg"
                  >
                    <span className="text-sm text-slate-700">{cat.name}</span>
                    <span
                      className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                        cat.fit_score >= 80
                          ? "bg-emerald-100 text-emerald-700"
                          : cat.fit_score >= 70
                          ? "bg-blue-100 text-blue-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {cat.fit_score}% fit
                    </span>
                  </div>
                )
              )}
            </div>
          )}

        {/* In Progress Content */}
        {isInProgress && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">Progress</span>
              <span className="font-semibold text-slate-900">
                {calculateProgress()}%
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                style={{ width: `${calculateProgress()}%` }}
              />
            </div>
            <p className="text-xs text-amber-600 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              Continue where you left off
            </p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="px-4 pb-4 flex gap-2">
        <button
          onClick={isInProgress ? handleAction : handleViewDetails}
          className={`flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r ${gradient} text-white font-medium text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity`}
        >
          {isInProgress ? "Continue" : "View Details"}
          <ChevronRight className="w-4 h-4" />
        </button>
        {isCompleted && (
          <button
            onClick={handleAction}
            className="py-2.5 px-4 rounded-xl bg-slate-100 text-slate-700 font-medium text-sm hover:bg-slate-200 transition-colors"
            title="Retake Assessment"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
