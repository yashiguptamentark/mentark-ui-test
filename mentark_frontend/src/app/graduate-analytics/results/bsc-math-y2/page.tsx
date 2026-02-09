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
  Code,
  Search,
} from "lucide-react";
import { BScMathY2Analytics } from "@/lib/analytics/bsc-math-y2-analytics";
import { GaugeChart } from "@/components/charts";
import AIStatusBanner from "@/components/ai/AIStatusBanner";

export default function BScMathY2ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BScMathY2Analytics;
    ai_descriptions?: any;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [academicYear, setAcademicYear] = useState<number>(2);

  useEffect(() => {
    const storedUserId = sessionStorage.getItem("career-simulation-user-id");
    const storedContext = sessionStorage.getItem("graduate-context");

    let userId: string | null = null;
    let academicYear = 2;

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
          <p className="text-slate-600 font-medium">Analyzing your Year 2 mathematics profile...</p>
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

  // Helper to extract description from AI or fallback
  const getDescription = (key: string, fallback: string) => {
    if (!ai_descriptions?.[key]) return fallback;
    const desc = ai_descriptions[key];
    if (typeof desc === 'string') return desc;
    if (desc?.summary) return desc.summary;
    if (desc?.structured?.summary) return desc.structured.summary;
    return fallback;
  };

  // Define analytics cards with icons and colors (8 primary cards for Y2)
  const analyticsCards = [
    {
      title: "Specialization Discovery",
      icon: Search,
      color: "electric",
      gradient: "from-[var(--color-electric)] to-[var(--color-sky)]",
      value: analytics.indices.specialization_clarity_index,
      description: getDescription('specialization_discovery', analytics.specialization_discovery.summary),
    },
    {
      title: "Research Readiness",
      icon: GraduationCap,
      color: "amber",
      gradient: "from-[var(--color-amber)] to-[var(--color-orange)]",
      value: analytics.indices.research_readiness_index,
      description: getDescription('research_readiness', analytics.research_readiness.summary),
    },
    {
      title: "Computational Readiness",
      icon: Code,
      color: "mint",
      gradient: "from-[var(--color-mint)] to-emerald-500",
      value: analytics.indices.computational_readiness_index,
      description: getDescription('computational_readiness', analytics.computational_readiness.summary),
    },
    {
      title: "Competitive Positioning",
      icon: Target,
      color: "sky",
      gradient: "from-[var(--color-sky)] to-cyan-500",
      value: analytics.indices.competitive_readiness_index,
      description: getDescription('competitive_positioning', analytics.competitive_positioning.summary),
    },
    {
      title: "Financial Planning",
      icon: DollarSign,
      color: "purple",
      gradient: "from-purple-500 to-violet-600",
      value: analytics.indices.financial_pressure_index,
      description: getDescription('financial_planning', analytics.financial_planning.summary),
    },
    {
      title: "Career Path Clarity",
      icon: Briefcase,
      color: "indigo",
      gradient: "from-indigo-500 to-purple-600",
      value: analytics.indices.career_timeline_commitment_index,
      description: getDescription('career_path_clarity', analytics.career_path_clarity.summary),
    },
    {
      title: "Skill Building Momentum",
      icon: TrendingUp,
      color: "orange",
      gradient: "from-orange-500 to-red-500",
      value: analytics.indices.skill_building_momentum_index,
      description: getDescription('skill_building_momentum', analytics.skill_building_momentum.summary),
    },
    {
      title: "Mentorship & Guidance",
      icon: Lightbulb,
      color: "teal",
      gradient: "from-teal-500 to-cyan-500",
      value: 0,
      description: getDescription('mentorship_guidance', analytics.mentorship_guidance.summary),
    },
  ];

  const handleExploreCareerPaths = () => {
    sessionStorage.setItem(
      "graduate-context",
      JSON.stringify({
        branch: "mathematics",
        year: 2,
        stream: "BSC_MATH",
      })
    );
    router.push("/graduate-analytics/simulation/select?branch=BSC_MATH&year=2");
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
              <h1 className="text-xl font-bold text-slate-800">B.Sc Mathematics Year 2 Analytics</h1>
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
              <h2 className="text-3xl font-bold mb-2">Your Year 2 Mathematics Journey</h2>
              <p className="text-blue-100 text-lg max-w-2xl">
                Explore your specialization discovery, research readiness, computational skills,
                and competitive positioning as you navigate your second year.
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

          {/* Specialization Profile */}
          {analytics.specialization_profile && (
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-slate-700 mb-3">Specialization Profile</h4>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-100">
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h5 className="font-semibold text-blue-800 mb-2">Orientation</h5>
                    <p className="text-slate-700 capitalize">
                      {analytics.specialization_profile.pure_applied_orientation.replace(/_/g, ' ')}
                    </p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-blue-800 mb-2">Clarity Level</h5>
                    <p className="text-slate-700 capitalize">
                      {analytics.indices.specialization_clarity_band}
                    </p>
                  </div>
                </div>
                {analytics.specialization_profile.interdisciplinary_interests.length > 0 && (
                  <div>
                    <h6 className="font-semibold text-green-700 mb-2">Interdisciplinary Interests</h6>
                    <div className="flex flex-wrap gap-2">
                      {analytics.specialization_profile.interdisciplinary_interests
                        .filter((item) => item.interest > 0.5)
                        .slice(0, 5)
                        .map((item, idx) => (
                        <span key={idx} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                          {item.field.replace(/_/g, ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Career Recommendations */}
          {analytics.career_recommendations && analytics.career_recommendations.length > 0 && (
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-slate-700 mb-3">Top Career Recommendations</h4>
              <div className="space-y-4">
                {analytics.career_recommendations.slice(0, 3).map((rec, idx) => (
                  <div key={idx} className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg p-6 border border-emerald-100">
                    <div className="flex items-start justify-between mb-3">
                      <h5 className="font-semibold text-emerald-800 text-lg">{rec.path}</h5>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-emerald-600">{Math.round(rec.overall_score)}%</div>
                        <div className="text-xs text-slate-600">Overall Fit</div>
                      </div>
                    </div>
                    {rec.rationale.strengths.length > 0 && (
                      <div className="mb-2">
                        <h6 className="font-semibold text-emerald-700 mb-1 text-sm">Strengths</h6>
                        <ul className="list-disc list-inside text-sm text-slate-600">
                          {rec.rationale.strengths.slice(0, 3).map((strength, sIdx) => (
                            <li key={sIdx}>{strength}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Focus Areas */}
          {analytics.focus_areas && analytics.focus_areas.length > 0 && (
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-slate-700 mb-3">Priority Focus Areas</h4>
              <div className="space-y-3">
                {analytics.focus_areas.slice(0, 3).map((area, idx) => (
                  <div key={idx} className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-slate-800">{area.area}</h5>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        area.priority === 'high' ? 'bg-red-100 text-red-800' :
                        area.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {area.priority.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mb-2">{area.rationale}</p>
                    {area.action_items.length > 0 && (
                      <ul className="list-disc list-inside text-sm text-slate-600">
                        {area.action_items.slice(0, 2).map((item, aIdx) => (
                          <li key={aIdx}>{item}</li>
                        ))}
                      </ul>
                    )}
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
                  Explore personalized pathways based on your Year 2 mathematics profile and specialization interests.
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
