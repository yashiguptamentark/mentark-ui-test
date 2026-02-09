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
  BookOpen,
  GraduationCap,
  TrendingUp,
  Briefcase,
  DollarSign,
  Award,
  Code,
  Lightbulb,
  Atom,
} from "lucide-react";
import { BScChemistryY2Analytics } from "@/lib/analytics/bsc-chemistry-y2-analytics";
import { GaugeChart, AnalyticsBarChart } from "@/components/charts";
import AIStatusBanner from "@/components/ai/AIStatusBanner";

export default function BScChemistryY2ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BScChemistryY2Analytics;
    ai?: any;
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
          <p className="text-slate-600 font-medium">Analyzing your Year 2 chemistry profile...</p>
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
  const ai_descriptions = aiBlock?.status === 'success' || aiBlock?.status === 'fallback' 
    ? aiBlock.data 
    : null;

  // Define analytics cards
  const analyticsCards = [
    {
      title: "Specialization Profile",
      icon: Target,
      gradient: "from-blue-500 to-indigo-600",
      value: analytics.indices.organic_score,
      type: "specialization",
      description: analytics.primary_analytics.specialization_profile.description,
    },
    {
      title: "Advanced Foundations",
      icon: Brain,
      gradient: "from-purple-500 to-pink-600",
      value: analytics.indices.advanced_foundations_score,
      band: analytics.indices.advanced_foundations_band,
      description: analytics.primary_analytics.advanced_foundations.description,
    },
    {
      title: "Research Readiness",
      icon: FlaskConical,
      gradient: "from-green-500 to-emerald-600",
      value: analytics.indices.research_readiness,
      band: analytics.indices.research_readiness_band,
      description: analytics.primary_analytics.research_readiness.description,
    },
    {
      title: "Skill Gap Analysis",
      icon: Code,
      gradient: "from-orange-500 to-red-600",
      value: 0,
      type: "skill_gap",
      description: analytics.primary_analytics.skill_gap_analysis.description,
    },
    {
      title: "Trajectory Health",
      icon: TrendingUp,
      gradient: "from-teal-500 to-cyan-600",
      value: analytics.indices.trajectory_health,
      description: analytics.primary_analytics.trajectory_health.description,
    },
    {
      title: "Competitive Standing",
      icon: Award,
      gradient: "from-yellow-500 to-orange-600",
      value: analytics.indices.competitive_percentile_estimate,
      band: analytics.indices.competitive_tier,
      description: analytics.primary_analytics.competitive_standing.description,
    },
    {
      title: "Pivot Feasibility",
      icon: Lightbulb,
      gradient: "from-pink-500 to-rose-600",
      value: analytics.indices.pivot_feasibility,
      description: analytics.primary_analytics.pivot_feasibility.description,
    },
    {
      title: "Masters vs Job Matrix",
      icon: Briefcase,
      gradient: "from-indigo-500 to-purple-600",
      value: 0,
      type: "masters_job",
      description: analytics.primary_analytics.masters_vs_job_matrix.description,
    },
  ];

  const handleExploreCareerPaths = () => {
    sessionStorage.setItem(
      "graduate-context",
      JSON.stringify({
        branch: "chemistry",
        year: 2,
        stream: "BSC_CHEMISTRY",
      })
    );
    router.push("/graduate-analytics/simulation/select?branch=BSC_CHEMISTRY&year=2");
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
              <h1 className="text-xl font-bold text-slate-800">B.Sc Chemistry Year 2 Analytics</h1>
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
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 mb-8 text-white"
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">Your Year 2 Chemistry Profile</h2>
              <p className="text-blue-100 text-lg max-w-2xl">
                You're halfway through! This analysis looks at your specialization direction,
                competitive readiness, and decision timeline for M.Sc vs Job.
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <FlaskConical size={48} className="text-white" />
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {analyticsCards.map((card, index) => {
            const Icon = card.icon;
            const bandColor =
              card.band === "strong" || card.band === "top-5" || card.band === "on-track"
                ? "text-green-700 bg-green-100"
                : card.band === "adequate" || card.band === "top-20" || card.band === "developing"
                  ? "text-yellow-700 bg-yellow-100"
                  : card.band === "shaky" || card.band === "top-40" || card.band === "early"
                    ? "text-orange-700 bg-orange-100"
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
                          {card.band.toUpperCase()}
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

                {card.type === "specialization" && analytics.primary_analytics.specialization_profile && (
                  <div className="mb-4">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="bg-blue-50 p-2 rounded">
                        <div className="font-semibold text-blue-700">Organic</div>
                        <div className="text-blue-600">{analytics.indices.organic_score}/100</div>
                      </div>
                      <div className="bg-green-50 p-2 rounded">
                        <div className="font-semibold text-green-700">Inorganic</div>
                        <div className="text-green-600">{analytics.indices.inorganic_score}/100</div>
                      </div>
                      <div className="bg-purple-50 p-2 rounded">
                        <div className="font-semibold text-purple-700">Physical</div>
                        <div className="text-purple-600">{analytics.indices.physical_score}/100</div>
                      </div>
                      <div className="bg-orange-50 p-2 rounded">
                        <div className="font-semibold text-orange-700">Analytical</div>
                        <div className="text-orange-600">{analytics.indices.analytical_score}/100</div>
                      </div>
                    </div>
                  </div>
                )}

                {card.type === "masters_job" && analytics.primary_analytics.masters_vs_job_matrix && (
                  <div className="mb-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">M.Sc:</span>
                        <span className="text-blue-600">{analytics.indices.msc_score}/100</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">M.Tech:</span>
                        <span className="text-purple-600">{analytics.indices.mtech_score}/100</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">Job:</span>
                        <span className="text-orange-600">{analytics.indices.job_score}/100</span>
                      </div>
                      <div className="mt-2 pt-2 border-t">
                        <span className="font-semibold text-green-700">Recommended: {analytics.indices.recommended_path.toUpperCase()}</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="text-sm text-slate-600 leading-relaxed">
                  {card.description}
                </div>
              </motion.div>
            );
          })}
        </div>

        {analytics.enhanced_analytics && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Lightbulb className="text-[var(--color-amber)]" size={28} />
              Enhanced Analytics
            </h3>

            {analytics.enhanced_analytics.specialization_roadmap && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-slate-700 mb-3">Specialization Roadmap</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  {Object.entries(analytics.enhanced_analytics.specialization_roadmap).map(([key, items]) => (
                    <div key={key} className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-100">
                      <h5 className="font-semibold text-blue-800 mb-2 capitalize">{key.replace('if_', '').replace('_', ' ')}</h5>
                      <ul className="list-disc list-inside space-y-1 text-sm text-slate-600">
                        {Array.isArray(items) && items.map((item: string, idx: number) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-6"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
            <div className="flex items-start justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">Explore Career Paths</h3>
                <p className="text-blue-100 max-w-2xl">
                  Explore personalized pathways based on your Year 2 chemistry profile and readiness.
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
