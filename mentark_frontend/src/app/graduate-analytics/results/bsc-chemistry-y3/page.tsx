"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Target,
  Brain,
  Zap,
  FlaskConical,
  GraduationCap,
  TrendingUp,
  Briefcase,
  DollarSign,
  Award,
  Code,
  Lightbulb,
  MapPin,
  AlertCircle,
} from "lucide-react";
import { BScChemistryY3Analytics } from "@/lib/analytics/bsc-chemistry-y3-analytics";
import { GaugeChart, AnalyticsBarChart } from "@/components/charts";
import AIStatusBanner from "@/components/ai/AIStatusBanner";

export default function BScChemistryY3ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BScChemistryY3Analytics;
    ai?: any;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [academicYear, setAcademicYear] = useState<number>(3);

  useEffect(() => {
    const storedUserId = sessionStorage.getItem("career-simulation-user-id");
    const storedContext = sessionStorage.getItem("graduate-context");

    let userId: string | null = null;
    let academicYear = 3;

    if (storedUserId) {
      userId = storedUserId;
      setUserId(userId);
    }

    if (storedContext) {
      try {
        const context = JSON.parse(storedContext);
        if (context.year) {
          academicYear = context.year;
          setAcademicYear(academicYear);
        }
      } catch (e) {
        console.error("Failed to parse graduate context:", e);
      }
    }

    if (!userId) {
      setError("Missing user ID. Please start from the beginning.");
      setLoading(false);
      return;
    }

    const fetchAnalytics = async () => {
      try {
        const response = await fetch(
          `/api/analytics/bsc-chemistry?user_id=${userId}&academic_year=${academicYear}`
        );

        if (!response.ok) {
          let errorMessage = "Failed to fetch analytics";
          try {
            const errorData = await response.json();
            errorMessage = errorData.error || errorMessage;
          } catch {
            errorMessage = response.statusText || errorMessage;
          }
          throw new Error(errorMessage);
        }

        const result = await response.json();
        setAnalyticsData(result.data);
      } catch (err) {
        console.error("Error fetching analytics:", err);
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[var(--color-electric)]/10 via-[var(--color-sky)]/10 to-[var(--color-amber)]/10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-[var(--color-electric)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600 font-medium">Analyzing your Year 3 chemistry profile...</p>
        </motion.div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[var(--color-electric)]/10 via-[var(--color-sky)]/10 to-[var(--color-amber)]/10 p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center"
        >
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Error</h2>
          <p className="text-slate-600 mb-6">{error || "Failed to load analytics data"}</p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-6 py-3 bg-[var(--color-electric)] text-white rounded-lg hover:bg-[var(--color-electric)]/90 transition-colors"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  const { analytics, ai: aiBlock } = analyticsData;
  
  // Extract AI descriptions from AIBlock structure
  // API returns: { ai: { data: { analytics: [...], ai_descriptions: {...} } } }
  const ai_descriptions = aiBlock?.status === 'success' || aiBlock?.status === 'fallback' 
    ? (aiBlock.data as any)?.ai_descriptions || null
    : null;
  
  // Use AI descriptions if available, otherwise fallback to analytics strings
  const getDescription = (aiKey: string, fallback: string) => {
    return ai_descriptions?.[aiKey] || fallback;
  };

  const analyticsCards = [
    {
      title: "Specialization Clarity",
      icon: Target,
      gradient: "from-blue-500 to-indigo-600",
      value: analytics.indices.specialization_clarity_score,
      band: analytics.indices.specialization_clarity_band,
      description: getDescription('specialization_clarity', analytics.specialization_clarity),
    },
    {
      title: "Competitive Exam Readiness",
      icon: Award,
      gradient: "from-yellow-500 to-orange-600",
      value: analytics.indices.competitive_readiness_score,
      band: analytics.indices.competitive_readiness_band,
      description: getDescription('competitive_exam_readiness', analytics.competitive_exam_readiness),
    },
    {
      title: "Financial Reality",
      icon: DollarSign,
      gradient: "from-green-500 to-emerald-600",
      value: analytics.indices.financial_feasibility_score,
      band: analytics.indices.financial_feasibility_band,
      description: getDescription('financial_feasibility', analytics.financial_reality),
    },
    {
      title: "Career Commitment",
      icon: GraduationCap,
      gradient: "from-purple-500 to-pink-600",
      value: analytics.indices.career_commitment_score,
      band: analytics.indices.career_commitment_band,
      description: getDescription('career_commitment', analytics.career_commitment),
    },
    {
      title: "Application Readiness",
      icon: Code,
      gradient: "from-orange-500 to-red-600",
      value: analytics.indices.application_readiness_score,
      band: analytics.indices.application_readiness_band,
      description: getDescription('application_readiness', analytics.application_readiness),
    },
    {
      title: "Research vs Industry Clarity",
      icon: FlaskConical,
      gradient: "from-teal-500 to-cyan-600",
      value: analytics.indices.research_vs_industry_clarity,
      band: analytics.indices.research_vs_industry_band,
      description: getDescription('research_vs_industry', analytics.research_vs_industry_clarity),
    },
    {
      title: "Geographic Mobility",
      icon: MapPin,
      gradient: "from-indigo-500 to-purple-600",
      value: analytics.indices.geographic_flexibility_score,
      description: getDescription('geographic_mobility', analytics.geographic_mobility),
    },
    {
      title: "Decision Anxiety",
      icon: AlertCircle,
      gradient: "from-red-500 to-pink-600",
      value: analytics.indices.decision_confidence_score,
      band: analytics.indices.decision_confidence_band,
      description: getDescription('decision_clarity', analytics.decision_anxiety),
    },
  ];

  const handleExploreCareerPaths = () => {
    sessionStorage.setItem(
      "graduate-context",
      JSON.stringify({
        branch: "chemistry",
        year: 3,
        stream: "BSC_CHEMISTRY",
      })
    );
    router.push("/graduate-analytics/simulation/select?branch=BSC_CHEMISTRY&year=3");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pb-16">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/questions")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Back</span>
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="text-purple-500" size={24} />
              <h1 className="text-xl font-bold text-slate-800">B.Sc Chemistry Year 3 Analytics</h1>
            </div>
            <div className="w-20" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {aiBlock?.status !== 'success' && (
          <div className="mb-6">
            <AIStatusBanner status={aiBlock?.status} message={aiBlock?.error_message} />
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-xl p-8 mb-8 text-white"
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">Your Year 3 Chemistry Decision Point</h2>
              <p className="text-purple-100 text-lg max-w-2xl">
                It's decision time! This analysis helps you choose between M.Sc, M.Tech, or Job,
                with clarity on financial feasibility, competitive readiness, and career commitment.
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <GraduationCap size={48} className="text-white" />
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {analyticsCards.map((card, index) => {
            const Icon = card.icon;
            const bandColor =
              card.band === "very_clear" || card.band === "ready" || card.band === "feasible" || card.band === "very_committed" || card.band === "high"
                ? "text-green-700 bg-green-100"
                : card.band === "somewhat_clear" || card.band === "building" || card.band === "challenging" || card.band === "committed" || card.band === "medium"
                  ? "text-yellow-700 bg-yellow-100"
                  : card.band === "unclear" || card.band === "not_ready" || card.band === "not_feasible" || card.band === "low_commitment" || card.band === "low"
                    ? "text-red-700 bg-red-100"
                    : "text-blue-700 bg-blue-100";

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${card.gradient}`}>
                      <Icon className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800">{card.title}</h3>
                      {card.band && (
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${bandColor}`}>
                          {card.band.replace(/_/g, ' ').toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {card.value > 0 && (
                  <div className="mb-4">
                    <GaugeChart
                      value={card.value}
                      color={
                        card.value >= 70
                          ? "#10b981"
                          : card.value >= 50
                            ? "#f59e0b"
                            : "#ef4444"
                      }
                    />
                  </div>
                )}

                <div className="text-sm text-slate-600 leading-relaxed">
                  {card.description}
                </div>
              </motion.div>
            );
          })}
        </div>

        {analytics.indices.gate_csir_readiness && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Lightbulb className="text-[var(--color-amber)]" size={28} />
              Competitive Exam Readiness
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-100">
                <h4 className="font-semibold text-blue-800 mb-3">GATE Chemistry</h4>
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {analytics.indices.gate_csir_readiness.gate_readiness_score}/100
                </div>
                <p className="text-sm text-slate-600 mb-2">
                  Confidence Tier: {analytics.indices.gate_csir_readiness.gate_confidence_tier.replace(/_/g, ' ')}
                </p>
                <p className="text-sm text-slate-600">
                  Overall: {analytics.indices.gate_csir_readiness.overall_readiness}
                </p>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-100">
                <h4 className="font-semibold text-green-800 mb-3">CSIR-NET</h4>
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {analytics.indices.gate_csir_readiness.csir_readiness_score}/100
                </div>
                <p className="text-sm text-slate-600 mb-2">
                  Confidence Tier: {analytics.indices.gate_csir_readiness.csir_confidence_tier.replace(/_/g, ' ')}
                </p>
                <p className="text-sm text-slate-600">
                  Overall: {analytics.indices.gate_csir_readiness.overall_readiness}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {analytics.recommended_paths && analytics.recommended_paths.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Recommended Career Paths</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {analytics.recommended_paths.map((path, idx) => (
                <div
                  key={path.path_id}
                  className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-100"
                >
                  <h4 className="font-semibold text-blue-800 mb-2">{path.path_name}</h4>
                  <div className="flex items-center gap-4 mb-2">
                    <div>
                      <span className="text-xs text-slate-600">Fit Score:</span>
                      <div className="text-2xl font-bold text-blue-600">{path.fit_score}/100</div>
                    </div>
                    <div>
                      <span className="text-xs text-slate-600">Feasibility:</span>
                      <div className="text-2xl font-bold text-green-600">{path.feasibility_score}/100</div>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{path.description}</p>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    path.confidence === 'high' ? 'bg-green-100 text-green-700' :
                    path.confidence === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {path.confidence.toUpperCase()} CONFIDENCE
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-6"
        >
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-xl p-8 text-white">
            <div className="flex items-start justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">Explore Career Paths</h3>
                <p className="text-purple-100 max-w-2xl">
                  Explore realistic pathways from your Year 3 chemistry profile with a guided simulation.
                </p>
              </div>
              <button
                onClick={handleExploreCareerPaths}
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-white text-purple-700 rounded-xl font-bold hover:bg-purple-50 transition-colors"
              >
                Explore
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
