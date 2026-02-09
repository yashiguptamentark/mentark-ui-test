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
} from "lucide-react";
import { BScMathY1Analytics } from "@/lib/analytics/bsc-math-y1-analytics";
import { GaugeChart } from "@/components/charts";
import AIStatusBanner from "@/components/ai/AIStatusBanner";

export default function BScMathY1ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BScMathY1Analytics;
    ai_descriptions?: any;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [academicYear, setAcademicYear] = useState<number>(1);

  useEffect(() => {
    const storedUserId = sessionStorage.getItem("career-simulation-user-id");
    const storedContext = sessionStorage.getItem("graduate-context");

    let userId: string | null = null;
    let academicYear = 1;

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
          <p className="text-slate-600 font-medium">Analyzing your Year 1 mathematics profile...</p>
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
            Back to Questions
          </button>
        </motion.div>
      </div>
    );
  }

  const { analytics, ai_descriptions } = analyticsData;

  // Define analytics cards with icons and colors
  // Use AI descriptions when available, fallback to analytics strings
  const analyticsCards = [
    {
      title: "Abstraction Readiness",
      icon: FunctionSquare,
      color: "electric",
      gradient: "from-[var(--color-electric)] to-[var(--color-sky)]",
      value: analytics.indices.abstraction_readiness,
      description: ai_descriptions?.abstraction_readiness || analytics.abstraction_readiness_assessment,
    },
    {
      title: "Proof Comfort",
      icon: Calculator,
      color: "amber",
      gradient: "from-[var(--color-amber)] to-[var(--color-orange)]",
      value: analytics.indices.proof_comfort,
      description: ai_descriptions?.proof_comfort || analytics.proof_comfort_level,
    },
    {
      title: "Learning Stability",
      icon: Brain,
      color: "mint",
      gradient: "from-[var(--color-mint)] to-emerald-500",
      value: analytics.indices.learning_stability,
      description: ai_descriptions?.learning_stability || analytics.learning_stability_pattern,
    },
    {
      title: "Mathematical Thinking Style",
      icon: Lightbulb,
      color: "sky",
      gradient: "from-[var(--color-sky)] to-cyan-500",
      value: 0,
      description: ai_descriptions?.mathematical_thinking_style || analytics.mathematical_thinking_style,
    },
    {
      title: "Foundation Strength",
      icon: Award,
      color: "purple",
      gradient: "from-purple-500 to-violet-600",
      value: analytics.foundation_readiness?.score || 0,
      description: ai_descriptions?.foundation_strength || analytics.foundation_strength,
    },
    {
      title: "Transition Readiness",
      icon: TrendingUp,
      color: "indigo",
      gradient: "from-indigo-500 to-purple-600",
      value: 0,
      description: ai_descriptions?.transition_readiness || analytics.transition_readiness,
    },
    {
      title: "Resilience & Persistence",
      icon: Zap,
      color: "orange",
      gradient: "from-orange-500 to-red-500",
      value: analytics.indices.learning_stability,
      description: ai_descriptions?.resilience_persistence || analytics.learning_stability_pattern,
    },
    {
      title: "Financial Reality",
      icon: DollarSign,
      color: "teal",
      gradient: "from-teal-500 to-cyan-500",
      value: analytics.indices.financial_pressure_index,
      description: ai_descriptions?.financial_reality || `Financial pressure level: ${analytics.indices.financial_pressure_band}`,
    },
  ];

  const handleExploreCareerPaths = () => {
    sessionStorage.setItem(
      "graduate-context",
      JSON.stringify({
        branch: "mathematics",
        year: 1,
        stream: "BSC_MATH",
      })
    );
    router.push("/graduate-analytics/simulation/select?branch=BSC_MATH&year=1");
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
              <h1 className="text-xl font-bold text-slate-800">B.Sc Mathematics Year 1 Analytics</h1>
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
              <h2 className="text-3xl font-bold mb-2">Your Year 1 Mathematics Foundation</h2>
              <p className="text-blue-100 text-lg max-w-2xl">
                Welcome to your mathematics journey! This analysis explores your abstraction readiness,
                proof comfort, learning stability, and mathematical thinking style.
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
                  {typeof card.description === 'string' 
                    ? card.description 
                    : card.description?.summary || card.description?.raw || JSON.stringify(card.description)}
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

          {/* Mathematical Thinking Style Breakdown */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3">Mathematical Thinking Style</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-[var(--color-electric)]/10 to-[var(--color-sky)]/10 rounded-lg p-4 border border-[var(--color-electric)]/20">
                <h5 className="font-semibold text-[var(--color-electric)] mb-2">Thinking Style</h5>
                <div className="text-xl font-bold text-[var(--color-electric)] mb-2 capitalize">
                  {analytics.indices.thinking_style.replace(/_/g, ' ')}
                </div>
                <p className="text-sm text-slate-600">
                  Your natural approach to mathematical problem-solving
                </p>
              </div>
              <div className="bg-gradient-to-br from-[var(--color-amber)]/10 to-orange-100 rounded-lg p-4 border border-[var(--color-amber)]/20">
                <h5 className="font-semibold text-orange-700 mb-2">Dominant Approach</h5>
                <div className="text-xl font-bold text-orange-600 mb-2 capitalize">
                  {analytics.indices.dominant_approach.replace(/_/g, ' ')}
                </div>
                <p className="text-sm text-slate-600">
                  Your primary method for engaging with mathematical concepts
                </p>
              </div>
            </div>
          </div>

          {/* Foundation Readiness */}
          {analytics.foundation_readiness && (
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-slate-700 mb-3">Foundation Readiness</h4>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-100">
                <div className="flex items-center gap-2 mb-3">
                  <Award className="text-[var(--color-electric)]" size={24} />
                  <h5 className="font-semibold text-blue-800">
                    {analytics.foundation_readiness.band.toUpperCase()} - Score: {analytics.foundation_readiness.score}/100
                  </h5>
                </div>
                {ai_descriptions?.foundation_readiness && (
                  <div className="mb-4 text-sm text-slate-700 leading-relaxed">
                    {typeof ai_descriptions.foundation_readiness === 'string'
                      ? ai_descriptions.foundation_readiness
                      : ai_descriptions.foundation_readiness?.summary || JSON.stringify(ai_descriptions.foundation_readiness)}
                  </div>
                )}
                {analytics.foundation_readiness.strengths.length > 0 && (
                  <div className="mb-3">
                    <h6 className="font-semibold text-green-700 mb-2">Strengths</h6>
                    <ul className="list-disc list-inside space-y-1 text-sm text-slate-600">
                      {analytics.foundation_readiness.strengths.map((strength, idx) => (
                        <li key={idx}>{strength}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {analytics.foundation_readiness.priority_areas.length > 0 && (
                  <div>
                    <h6 className="font-semibold text-orange-700 mb-2">Priority Areas</h6>
                    <ul className="list-disc list-inside space-y-1 text-sm text-slate-600">
                      {analytics.foundation_readiness.priority_areas.map((area, idx) => (
                        <li key={idx}>{area}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Learning Recommendations */}
          {analytics.learning_recommendations && (
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-slate-700 mb-3">Learning Recommendations</h4>
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg p-6 border border-emerald-100">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="text-emerald-600" size={24} />
                  <h5 className="font-semibold text-emerald-800">Primary Style: {analytics.learning_recommendations.primary_style}</h5>
                </div>
                {analytics.learning_recommendations.resources.length > 0 && (
                  <div className="mb-3">
                    <h6 className="font-semibold text-emerald-700 mb-2">Recommended Resources</h6>
                    <ul className="list-disc list-inside space-y-1 text-sm text-slate-600">
                      {analytics.learning_recommendations.resources.map((resource, idx) => (
                        <li key={idx}>{resource}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {analytics.learning_recommendations.focus_areas.length > 0 && (
                  <div>
                    <h6 className="font-semibold text-emerald-700 mb-2">Focus Areas</h6>
                    <ul className="list-disc list-inside space-y-1 text-sm text-slate-600">
                      {analytics.learning_recommendations.focus_areas.map((area, idx) => (
                        <li key={idx}>{area}</li>
                      ))}
                    </ul>
                  </div>
                )}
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
                  Explore personalized pathways based on your Year 1 mathematics profile and interests.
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
