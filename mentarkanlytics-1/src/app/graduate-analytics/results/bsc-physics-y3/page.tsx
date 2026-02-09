"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  Target,
  Brain,
  Zap,
  FlaskConical,
  BookOpen,
  GraduationCap,
  TrendingUp,
  Briefcase,
  DollarSign,
  Award,
  Code,
  Lightbulb,
  MapPin,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { BScPhysicsY3Analytics } from "@/lib/analytics/bsc-physics-y3-analytics";
import { AnalyticsBarChart, GaugeChart } from "@/components/charts";
import { CareerStimulationCTA } from "@/components/career-stimulation/CareerStimulationCTA";
import { transformY3Analytics } from "@/lib/career-stimulation/bscPhysicsAnalyticsTransformer";

export default function BScPhysicsY3ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BScPhysicsY3Analytics;
    ai?: any; // AIBlock structure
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
          `/api/analytics/bsc-physics?user_id=${userId}&academic_year=${academicYear}`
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600 font-medium">Analyzing your Year 3 physics profile...</p>
        </motion.div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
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
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  const { analytics, ai: aiBlock } = analyticsData;
  
  // Extract AI descriptions from AIBlock structure
  const aiDescriptions = aiBlock?.status === 'success' || aiBlock?.status === 'fallback' 
    ? aiBlock.data 
    : null;

  // Define analytics cards with icons and colors
  const analyticsCards = [
    {
      title: "Specialization Clarity",
      icon: Target,
      color: "blue",
      gradient: "from-blue-500 to-indigo-600",
      value: analytics.indices.specialization_clarity_score,
      band: analytics.indices.specialization_clarity_band,
      description: analytics.specialization_clarity,
    },
    {
      title: "Competitive Exam Readiness",
      icon: Award,
      color: "yellow",
      gradient: "from-yellow-500 to-orange-600",
      value: analytics.indices.competitive_readiness_score,
      band: analytics.indices.competitive_readiness_band,
      description: analytics.competitive_exam_readiness,
    },
    {
      title: "Financial Reality",
      icon: DollarSign,
      color: "green",
      gradient: "from-green-500 to-emerald-600",
      value: analytics.indices.financial_feasibility_score,
      band: analytics.indices.financial_feasibility_band,
      description: analytics.financial_reality,
    },
    {
      title: "Career Commitment",
      icon: GraduationCap,
      color: "purple",
      gradient: "from-purple-500 to-pink-600",
      value: analytics.indices.career_commitment_score,
      band: analytics.indices.career_commitment_band,
      description: analytics.career_commitment,
    },
    {
      title: "Application Readiness",
      icon: Code,
      color: "orange",
      gradient: "from-orange-500 to-red-600",
      value: analytics.indices.application_readiness_score,
      band: analytics.indices.application_readiness_band,
      description: analytics.application_readiness,
    },
    {
      title: "Research vs Industry Clarity",
      icon: FlaskConical,
      color: "teal",
      gradient: "from-teal-500 to-cyan-600",
      value: analytics.indices.research_vs_industry_clarity,
      band: analytics.indices.research_vs_industry_band,
      description: analytics.research_vs_industry_clarity,
    },
    {
      title: "Geographic Mobility",
      icon: MapPin,
      color: "pink",
      gradient: "from-pink-500 to-rose-600",
      value: analytics.indices.geographic_flexibility_score,
      description: analytics.geographic_mobility,
    },
    {
      title: "Decision Anxiety",
      icon: AlertCircle,
      color: "indigo",
      gradient: "from-indigo-500 to-purple-600",
      value: analytics.indices.decision_confidence_score,
      band: analytics.indices.decision_confidence_band,
      description: analytics.decision_anxiety,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pb-16">
      {/* Header */}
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
              <h1 className="text-xl font-bold text-slate-800">B.Sc Physics Year 3 Analytics</h1>
            </div>
            <div className="w-20" /> {/* Spacer for centering */}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 mb-8 text-white"
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">Your Year 3 Decision Profile</h2>
              <p className="text-blue-100 text-lg max-w-2xl">
                This is your decision year. This analysis helps you understand what you are,
                what you want, and what you can do. Based on your clarity, readiness, and constraints.
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <GraduationCap size={48} className="text-white" />
            </div>
          </div>
        </motion.div>

        {/* Analytics Cards Grid */}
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
                {/* Card Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${card.gradient}`}>
                      <Icon className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800">{card.title}</h3>
                      {card.band && (
                        <span className={`text-xs font-medium px-2 py-1 rounded-full ${bandColor}`}>
                          {card.band.replace(/_/g, ' ').toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Score Gauge */}
                {card.value > 0 && (
                  <div className="mb-4">
                    <GaugeChart
                      value={card.value}
                      color={
                        card.band === "very_clear" || card.band === "ready" || card.band === "feasible" || card.band === "very_committed" || card.band === "high"
                          ? "#10b981"
                          : card.band === "somewhat_clear" || card.band === "building" || card.band === "challenging" || card.band === "committed" || card.band === "medium"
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
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Lightbulb className="text-yellow-500" size={28} />
            Enhanced Analytics
          </h3>

          {/* JAM/GATE Readiness */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3">JAM/GATE Readiness</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-semibold text-blue-800 mb-2">JAM Readiness</h5>
                <div className="mb-2">
                  <GaugeChart value={analytics.jam_gate_readiness.jam_readiness_score} color="#3b82f6" />
                </div>
                <p className="text-sm text-slate-600">
                  Confidence Tier: <span className="font-medium">{analytics.jam_gate_readiness.jam_confidence_tier.replace(/_/g, ' ')}</span>
                </p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-semibold text-green-800 mb-2">GATE Readiness</h5>
                <div className="mb-2">
                  <GaugeChart value={analytics.jam_gate_readiness.gate_readiness_score} color="#10b981" />
                </div>
                <p className="text-sm text-slate-600">
                  Confidence Tier: <span className="font-medium">{analytics.jam_gate_readiness.gate_confidence_tier.replace(/_/g, ' ')}</span>
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-600 mt-3">
              Overall Readiness: <span className="font-medium">{analytics.jam_gate_readiness.overall_readiness.replace(/_/g, ' ')}</span>
            </p>
          </div>

          {/* Application Portfolio */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3">Application Portfolio</h4>
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-purple-800">Portfolio Strength</span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  analytics.application_portfolio.portfolio_band === 'strong' ? 'bg-green-100 text-green-700' :
                  analytics.application_portfolio.portfolio_band === 'moderate' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {analytics.application_portfolio.portfolio_band.toUpperCase()}
                </span>
              </div>
              <div className="mb-3">
                <GaugeChart value={analytics.application_portfolio.portfolio_strength_score} color="#8b5cf6" />
              </div>
              <div className="space-y-2">
                <div>
                  <span className="text-sm font-medium text-slate-700">Project Types: </span>
                  <span className="text-sm text-slate-600">
                    {analytics.application_portfolio.project_types.length > 0
                      ? analytics.application_portfolio.project_types.join(', ')
                      : 'None'}
                  </span>
                </div>
                <div>
                  <span className="text-sm font-medium text-slate-700">GitHub Presence: </span>
                  <span className="text-sm text-slate-600 capitalize">
                    {analytics.application_portfolio.github_presence}
                  </span>
                </div>
                {analytics.application_portfolio.skill_gaps.length > 0 && (
                  <div>
                    <span className="text-sm font-medium text-red-700">Skill Gaps: </span>
                    <span className="text-sm text-slate-600">
                      {analytics.application_portfolio.skill_gaps.join(', ')}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Financial Feasibility */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3">Financial Feasibility Analysis</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-semibold text-green-800 mb-2">PG Financial Feasibility</h5>
                <p className={`text-lg font-bold ${
                  analytics.financial_feasibility.pg_financial_feasibility === 'feasible' ? 'text-green-700' :
                  analytics.financial_feasibility.pg_financial_feasibility === 'challenging' ? 'text-yellow-700' :
                  'text-red-700'
                }`}>
                  {analytics.financial_feasibility.pg_financial_feasibility.replace(/_/g, ' ').toUpperCase()}
                </p>
              </div>
              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-semibold text-blue-800 mb-2">Family Support</h5>
                <p className="text-lg font-bold text-blue-700 capitalize">
                  {analytics.financial_feasibility.family_support_level}
                </p>
              </div>
              <div className="bg-yellow-50 rounded-lg p-4">
                <h5 className="font-semibold text-yellow-800 mb-2">Income Urgency</h5>
                <p className="text-lg font-bold text-yellow-700 capitalize">
                  {analytics.financial_feasibility.income_urgency_level.replace(/_/g, ' ')}
                </p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <h5 className="font-semibold text-purple-800 mb-2">Risk Tolerance</h5>
                <p className="text-lg font-bold text-purple-700 capitalize">
                  {analytics.financial_feasibility.risk_tolerance}
                </p>
              </div>
            </div>
          </div>

          {/* Decision Clarity */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3">Decision Clarity Analysis</h4>
            <div className="bg-indigo-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-indigo-800">Clarity Score</span>
                <span className="text-2xl font-bold text-indigo-700">
                  {analytics.decision_clarity.clarity_score}/100
                </span>
              </div>
              <div className="mb-3">
                <GaugeChart value={analytics.decision_clarity.clarity_score} color="#6366f1" />
              </div>
              <div className="space-y-2">
                <div>
                  <span className="text-sm font-medium text-slate-700">Clarity Band: </span>
                  <span className="text-sm font-medium text-indigo-700 capitalize">
                    {analytics.decision_clarity.clarity_band.replace(/_/g, ' ')}
                  </span>
                </div>
                {analytics.decision_clarity.primary_worries.length > 0 && (
                  <div>
                    <span className="text-sm font-medium text-slate-700">Primary Worries: </span>
                    <span className="text-sm text-slate-600">
                      {analytics.decision_clarity.primary_worries.map(w => w.replace(/_/g, ' ')).join(', ')}
                    </span>
                  </div>
                )}
                <div>
                  <span className="text-sm font-medium text-slate-700">Time Pressure: </span>
                  <span className="text-sm text-slate-600 capitalize">
                    {analytics.decision_clarity.time_pressure_level.replace(/_/g, ' ')}
                  </span>
                </div>
                <div>
                  <span className="text-sm font-medium text-slate-700">Support System: </span>
                  <span className="text-sm text-slate-600 capitalize">
                    {analytics.decision_clarity.support_system_strength}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Recommended Paths */}
        {analytics.recommended_paths && analytics.recommended_paths.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Target className="text-blue-500" size={28} />
              Recommended Career Paths
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {analytics.recommended_paths.map((path, index) => (
                <motion.div
                  key={path.path_id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  className="border-2 border-slate-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-slate-800">{path.path_name}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      path.confidence === 'high' ? 'bg-green-100 text-green-700' :
                      path.confidence === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {path.confidence.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">{path.description}</p>
                  <div className="flex gap-4 text-xs">
                    <div>
                      <span className="text-slate-500">Fit Score: </span>
                      <span className="font-medium text-slate-700">{path.fit_score}/100</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Feasibility: </span>
                      <span className="font-medium text-slate-700">{path.feasibility_score}/100</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Career Stimulation CTA */}
        {userId && analyticsData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
          >
            <CareerStimulationCTA
              userId={userId}
              year={3 as 1 | 2 | 3}
              analytics={transformY3Analytics(analyticsData.analytics, userId, 21)}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}

