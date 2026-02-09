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
  BookOpen,
  GraduationCap,
  TrendingUp,
  Briefcase,
  DollarSign,
  Award,
  Lightbulb,
  Calculator,
  FunctionSquare,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { BScMathY3Analytics } from "@/lib/analytics/bsc-math-y3-analytics";
import { GaugeChart } from "@/components/charts";
import AIStatusBanner from "@/components/ai/AIStatusBanner";

export default function BScMathY3ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BScMathY3Analytics;
    ai_descriptions?: any;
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
          `/api/analytics/bsc-math?user_id=${userId}&academic_year=${academicYear}`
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

        // Robust JSON parsing with error handling
        let result;
        try {
          const text = await response.text();
          result = JSON.parse(text);
        } catch (parseError) {
          console.error("JSON parsing error:", parseError);
          throw new Error("Invalid response format from server");
        }

        // Validate response structure
        if (!result || !result.success || !result.data) {
          throw new Error("Invalid response structure from analytics API");
        }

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
          <p className="text-slate-600 font-medium">Analyzing your Year 3 mathematics profile...</p>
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
            <AlertCircle className="text-red-500" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Error</h2>
          <p className="text-slate-600 mb-6">{error || "Failed to load analytics data"}</p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-6 py-3 bg-[var(--color-electric)] text-white rounded-lg hover:bg-[var(--color-electric)]/90 transition-colors"
          >
            Back to Questions
          </button>
        </motion.div>
      </div>
    );
  }

  const { analytics, ai_descriptions } = analyticsData;

  // Helper to extract description from AI or fallback
  const getDescription = (key: string, fallback: string) => {
    if (!ai_descriptions?.[key]) return fallback;
    const desc = ai_descriptions[key];
    if (typeof desc === 'string') return desc;
    if (desc?.summary) return desc.summary;
    if (desc?.structured?.summary) return desc.structured.summary;
    return fallback;
  };

  // Define analytics cards with icons and colors (8 primary cards for Y3)
  const analyticsCards = [
    {
      title: "Specialization Clarity",
      icon: Target,
      color: "electric",
      gradient: "from-[var(--color-electric)] to-[var(--color-sky)]",
      value: analytics.indices.specialization_clarity_score,
      description: getDescription('specialization_clarity', analytics.specialization_clarity),
    },
    {
      title: "Competitive Readiness",
      icon: Award,
      color: "amber",
      gradient: "from-[var(--color-amber)] to-[var(--color-orange)]",
      value: analytics.indices.competitive_readiness_score,
      description: getDescription('competitive_readiness', analytics.competitive_exam_readiness),
    },
    {
      title: "Financial Feasibility",
      icon: DollarSign,
      color: "mint",
      gradient: "from-[var(--color-mint)] to-emerald-500",
      value: analytics.indices.financial_feasibility_score,
      description: getDescription('financial_feasibility', analytics.financial_reality),
    },
    {
      title: "Career Commitment",
      icon: Briefcase,
      color: "sky",
      gradient: "from-[var(--color-sky)] to-cyan-500",
      value: analytics.indices.career_commitment_score,
      description: getDescription('career_commitment', analytics.career_commitment),
    },
    {
      title: "Application Readiness",
      icon: CheckCircle2,
      color: "purple",
      gradient: "from-purple-500 to-violet-600",
      value: analytics.indices.application_readiness_score,
      description: getDescription('application_readiness', analytics.application_readiness),
    },
    {
      title: "Research vs Industry Clarity",
      icon: Lightbulb,
      color: "indigo",
      gradient: "from-indigo-500 to-purple-600",
      value: analytics.indices.research_vs_industry_clarity,
      description: getDescription('research_vs_industry_clarity', analytics.research_vs_industry_clarity),
    },
    {
      title: "Geographic Flexibility",
      icon: TrendingUp,
      color: "orange",
      gradient: "from-orange-500 to-red-500",
      value: analytics.indices.geographic_flexibility_score,
      description: getDescription('geographic_flexibility', analytics.geographic_mobility),
    },
    {
      title: "Decision Confidence",
      icon: Brain,
      color: "teal",
      gradient: "from-teal-500 to-cyan-500",
      value: analytics.indices.decision_confidence_score,
      description: getDescription('decision_confidence', analytics.decision_anxiety),
    },
  ];

  const handleExploreCareerPaths = () => {
    sessionStorage.setItem(
      "graduate-context",
      JSON.stringify({
        branch: "mathematics",
        year: 3,
        stream: "BSC_MATH",
      })
    );
    router.push("/graduate-analytics/simulation/select?branch=BSC_MATH&year=3");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--color-electric)]/10 via-[var(--color-sky)]/10 to-[var(--color-amber)]/10 pb-16">
      {/* Header */}
      <div className="bg-white/95 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-10">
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
              <Sparkles className="text-[var(--color-electric)]" size={24} />
              <h1 className="text-xl font-bold text-slate-800">B.Sc Mathematics Year 3 Analytics</h1>
            </div>
            <div className="w-20" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* AI Status Banner */}

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[var(--color-electric)] to-[var(--color-sky)] rounded-2xl shadow-xl p-8 mb-8 text-white"
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">Your Year 3 Mathematics Decision Point</h2>
              <p className="text-blue-100 text-lg max-w-2xl">
                This is your decision moment. Explore your specialization clarity, competitive readiness,
                financial feasibility, and career commitment as you prepare for the next phase.
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <FunctionSquare size={48} className="text-white" />
            </div>
          </div>
        </motion.div>

        {/* Analytics Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {analyticsCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-slate-100"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${card.gradient}`}>
                      <Icon className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800">{card.title}</h3>
                    </div>
                  </div>
                </div>

                {/* Score Gauge */}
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

                {/* Description */}
                <div className="text-sm text-slate-600 leading-relaxed">
                  {card.description}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Enhanced Analytics Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8 border border-slate-100"
        >
          <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Lightbulb className="text-[var(--color-amber)]" size={28} />
            Enhanced Analytics
          </h3>

          {/* JAM/NET Readiness */}
          {analytics.jam_net_readiness && (
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-slate-700 mb-3">Competitive Exam Readiness</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-[var(--color-electric)]/10 to-[var(--color-sky)]/10 rounded-lg p-4 border border-[var(--color-electric)]/20">
                  <h5 className="font-semibold text-[var(--color-electric)] mb-2">JAM Readiness</h5>
                  <div className="text-2xl font-bold text-[var(--color-electric)] mb-2">
                    {analytics.jam_net_readiness.jam_readiness_score}/100
                  </div>
                  <p className="text-sm text-slate-600 capitalize">
                    Confidence: {analytics.jam_net_readiness.jam_confidence_tier.replace(/_/g, ' ')}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-[var(--color-amber)]/10 to-orange-100 rounded-lg p-4 border border-[var(--color-amber)]/20">
                  <h5 className="font-semibold text-orange-700 mb-2">NET Readiness</h5>
                  <div className="text-2xl font-bold text-orange-600 mb-2">
                    {analytics.jam_net_readiness.net_readiness_score}/100
                  </div>
                  <p className="text-sm text-slate-600 capitalize">
                    Confidence: {analytics.jam_net_readiness.net_confidence_tier.replace(/_/g, ' ')}
                  </p>
                </div>
              </div>
              <div className="mt-4 bg-blue-50 rounded-lg p-4 border border-blue-100">
                <p className="text-sm text-slate-700">
                  <strong>Overall Readiness:</strong> {analytics.jam_net_readiness.overall_readiness.replace(/_/g, ' ').toUpperCase()}
                </p>
              </div>
            </div>
          )}

          {/* Financial Feasibility Analysis */}
          {analytics.financial_feasibility && (
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-slate-700 mb-3">Financial Feasibility Analysis</h4>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-100">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-semibold text-blue-800 mb-2">PG Financial Feasibility</h5>
                    <p className="text-slate-700 capitalize">
                      {analytics.financial_feasibility.pg_financial_feasibility.replace(/_/g, ' ')}
                    </p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-blue-800 mb-2">Income Urgency</h5>
                    <p className="text-slate-700 capitalize">
                      {analytics.financial_feasibility.income_urgency_level.replace(/_/g, ' ')}
                    </p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-blue-800 mb-2">Loan Impact</h5>
                    <p className="text-slate-700 capitalize">
                      {analytics.financial_feasibility.loan_impact.replace(/_/g, ' ')}
                    </p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-blue-800 mb-2">Risk Tolerance</h5>
                    <p className="text-slate-700 capitalize">
                      {analytics.financial_feasibility.risk_tolerance.replace(/_/g, ' ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Application Portfolio */}
          {analytics.application_portfolio && (
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-slate-700 mb-3">Application Portfolio</h4>
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg p-6 border border-emerald-100">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h5 className="font-semibold text-emerald-800 mb-2">Portfolio Strength</h5>
                    <div className="text-2xl font-bold text-emerald-600 mb-2">
                      {analytics.application_portfolio.portfolio_strength_score}/100
                    </div>
                    <p className="text-sm text-slate-600 capitalize">
                      {analytics.application_portfolio.portfolio_band.replace(/_/g, ' ')}
                    </p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-emerald-800 mb-2">GitHub Presence</h5>
                    <p className="text-slate-700 capitalize">
                      {analytics.application_portfolio.github_presence}
                    </p>
                  </div>
                </div>
                {analytics.application_portfolio.project_types.length > 0 && (
                  <div className="mb-3">
                    <h6 className="font-semibold text-emerald-700 mb-2">Project Types</h6>
                    <div className="flex flex-wrap gap-2">
                      {analytics.application_portfolio.project_types.map((type, idx) => (
                        <span key={idx} className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm">
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {analytics.application_portfolio.skill_gaps.length > 0 && (
                  <div>
                    <h6 className="font-semibold text-orange-700 mb-2">Skill Gaps to Address</h6>
                    <ul className="list-disc list-inside text-sm text-slate-600">
                      {analytics.application_portfolio.skill_gaps.map((gap, idx) => (
                        <li key={idx}>{gap}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Decision Clarity Analysis */}
          {analytics.decision_clarity && (
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-slate-700 mb-3">Decision Clarity Analysis</h4>
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-lg p-6 border border-purple-100">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-semibold text-purple-800">Clarity Score</h5>
                    <div className="text-2xl font-bold text-purple-600">
                      {analytics.decision_clarity.clarity_score}/100
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 capitalize">
                    {analytics.decision_clarity.clarity_band.replace(/_/g, ' ')}
                  </p>
                </div>
                {analytics.decision_clarity.primary_worries.length > 0 && (
                  <div>
                    <h6 className="font-semibold text-purple-700 mb-2">Primary Concerns</h6>
                    <ul className="list-disc list-inside text-sm text-slate-600">
                      {analytics.decision_clarity.primary_worries.map((worry, idx) => (
                        <li key={idx}>{worry}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Recommended Paths */}
          {analytics.recommended_paths && analytics.recommended_paths.length > 0 && (
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-slate-700 mb-3">Recommended Career Paths</h4>
              <div className="space-y-4">
                {analytics.recommended_paths.slice(0, 3).map((path, idx) => (
                  <div key={idx} className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg p-6 border border-emerald-100">
                    <div className="flex items-start justify-between mb-3">
                      <h5 className="font-semibold text-emerald-800 text-lg">{path.path_name}</h5>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-emerald-600">{Math.round(path.fit_score)}%</div>
                        <div className="text-xs text-slate-600">Fit Score</div>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 mb-2">{path.description}</p>
                    <div className="flex items-center gap-4 text-xs">
                      <span className={`px-2 py-1 rounded font-medium ${
                        path.confidence === 'high' ? 'bg-green-100 text-green-800' :
                        path.confidence === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {path.confidence.toUpperCase()} Confidence
                      </span>
                      <span className="text-slate-600">Feasibility: {Math.round(path.feasibility_score)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Career Stimulation CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-6"
        >
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-8 text-white">
            <div className="flex items-start justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">Explore Career Paths</h3>
                <p className="text-blue-100 max-w-2xl">
                  Explore personalized pathways based on your Year 3 mathematics profile, specialization clarity, and career goals.
                </p>
              </div>
              <button
                onClick={handleExploreCareerPaths}
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-700 rounded-xl font-bold hover:bg-blue-50 transition-colors"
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
