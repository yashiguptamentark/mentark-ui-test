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
  Microscope,
  Dna,
  Leaf,
} from "lucide-react";
import { BScBiologyY1Analytics } from "@/lib/analytics/bsc-biology-y1-analytics";
import { GaugeChart } from "@/components/charts";
import AIStatusBanner from "@/components/ai/AIStatusBanner";

export default function BScBiologyY1ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BScBiologyY1Analytics;
    ai?: any;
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
          `/api/analytics/bsc-biology?user_id=${userId}&academic_year=${academicYear}`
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
          <p className="text-slate-600 font-medium">Analyzing your Year 1 biology profile...</p>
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

  // Define analytics cards with icons and colors
  // Use AI descriptions when available, fallback to analytics strings
  const analyticsCards = [
    {
      title: "Identity & Choice Clarity",
      icon: Target,
      color: "electric",
      gradient: "from-[var(--color-electric)] to-[var(--color-sky)]",
      value: analytics.indices.career_clarity,
      description: ai_descriptions?.identity_clarity || analytics.identity_clarity,
    },
    {
      title: "Biology Triangle Position",
      icon: Dna,
      color: "amber",
      gradient: "from-[var(--color-amber)] to-[var(--color-orange)]",
      value: analytics.indices.theoretical_biology_score,
      description: ai_descriptions?.biology_triangle_position || analytics.biology_triangle_position,
    },
    {
      title: "Biological Foundation",
      icon: Microscope,
      color: "mint",
      gradient: "from-[var(--color-mint)] to-emerald-500",
      value: analytics.indices.foundation_readiness,
      description: ai_descriptions?.biological_foundation || analytics.biological_foundation,
    },
    {
      title: "Learning Orientation",
      icon: Brain,
      color: "sky",
      gradient: "from-[var(--color-sky)] to-cyan-500",
      value: 0,
      description: ai_descriptions?.learning_orientation || analytics.learning_orientation,
    },
    {
      title: "Lab & Experimental Readiness",
      icon: FlaskConical,
      color: "purple",
      gradient: "from-purple-500 to-violet-600",
      value: analytics.indices.experimental_biology_score,
      description: ai_descriptions?.lab_experimental_readiness || analytics.lab_experimental_readiness,
    },
    {
      title: "Career Awareness",
      icon: Briefcase,
      color: "indigo",
      gradient: "from-indigo-500 to-purple-600",
      value: analytics.indices.career_clarity,
      description: ai_descriptions?.career_awareness || analytics.career_awareness,
    },
    {
      title: "Resilience & Persistence",
      icon: Zap,
      color: "orange",
      gradient: "from-orange-500 to-red-500",
      value: analytics.indices.learning_resilience,
      description: ai_descriptions?.resilience_persistence || analytics.resilience_persistence,
    },
    {
      title: "Financial Reality",
      icon: DollarSign,
      color: "teal",
      gradient: "from-teal-500 to-cyan-500",
      value: analytics.indices.financial_pressure_index,
      description: ai_descriptions?.financial_reality || analytics.financial_reality,
    },
  ];

  const handleExploreCareerPaths = () => {
    sessionStorage.setItem(
      "graduate-context",
      JSON.stringify({
        branch: "biology",
        year: 1,
        stream: "BSC_BIOLOGY",
      })
    );
    router.push("/graduate-analytics/simulation/select?branch=BSC_BIOLOGY&year=1");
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
              <h1 className="text-xl font-bold text-slate-800">B.Sc Biology Year 1 Analytics</h1>
            </div>
            <div className="w-20" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* AI Status Banner */}
        {aiBlock?.status !== 'success' && (
          <div className="mb-6">
            <AIStatusBanner status={aiBlock?.status} message={aiBlock?.error_message} />
          </div>
        )}

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl shadow-xl p-8 mb-8 text-white"
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">Your Year 1 Biology Foundation</h2>
              <p className="text-green-100 text-lg max-w-2xl">
                Welcome to your biology journey! This analysis explores your theoretical curiosity,
                experimental affinity, systems thinking, and early career orientation.
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <Leaf size={48} className="text-white" />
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
                <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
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

          {/* Biology Triangle Breakdown */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3">Biology Triangle Scores</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-[var(--color-electric)]/10 to-[var(--color-sky)]/10 rounded-lg p-4 border border-[var(--color-electric)]/20">
                <h5 className="font-semibold text-[var(--color-electric)] mb-2">Theoretical</h5>
                <div className="text-2xl font-bold text-[var(--color-electric)] mb-2">
                  {analytics.indices.theoretical_biology_score}/100
                </div>
                <p className="text-sm text-slate-600">
                  Your theoretical curiosity and conceptual biology understanding
                </p>
              </div>
              <div className="bg-gradient-to-br from-[var(--color-mint)]/10 to-emerald-100 rounded-lg p-4 border border-[var(--color-mint)]/20">
                <h5 className="font-semibold text-emerald-700 mb-2">Experimental</h5>
                <div className="text-2xl font-bold text-emerald-600 mb-2">
                  {analytics.indices.experimental_biology_score}/100
                </div>
                <p className="text-sm text-slate-600">
                  Your affinity for lab work, microscopy, and hands-on experimentation
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-lg p-4 border border-green-200">
                <h5 className="font-semibold text-teal-700 mb-2">Systems Thinking</h5>
                <div className="text-2xl font-bold text-teal-600 mb-2">
                  {analytics.indices.systems_thinking_score}/100
                </div>
                <p className="text-sm text-slate-600">
                  Your ability to connect biological processes across levels
                </p>
              </div>
            </div>
          </div>

          {/* Foundation Readiness */}
          {analytics.foundation_readiness && (
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-slate-700 mb-3">Foundation Readiness</h4>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-100">
                <div className="flex items-center gap-2 mb-3">
                  <Award className="text-green-600" size={24} />
                  <h5 className="font-semibold text-green-800">
                    {analytics.foundation_readiness.band.toUpperCase()} - Score: {analytics.foundation_readiness.score}/100
                  </h5>
                </div>
                {ai_descriptions?.foundation_readiness && (
                  <div className="mb-4 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                    {ai_descriptions.foundation_readiness}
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

          {/* Career Clusters Preview */}
          {analytics.career_clusters_preview && analytics.career_clusters_preview.length > 0 && (
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-slate-700 mb-3">Top Career Clusters</h4>
              <div className="grid md:grid-cols-2 gap-4">
                {analytics.career_clusters_preview.slice(0, 4).map((cluster, idx) => (
                  <div
                    key={cluster.cluster_id}
                    className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-5 border border-green-100"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-green-800">{cluster.name}</h5>
                      <div className="text-sm font-bold text-green-600">{cluster.fit_score}%</div>
                    </div>
                    <div className="text-xs text-slate-600 mb-2">
                      <span className={`px-2 py-1 rounded ${cluster.band === 'high' ? 'bg-green-200 text-green-800' :
                          cluster.band === 'moderate' ? 'bg-yellow-200 text-yellow-800' :
                            'bg-orange-200 text-orange-800'
                        }`}>
                        {cluster.band}
                      </span>
                    </div>
                    {ai_descriptions?.career_cluster_descriptions?.[cluster.cluster_id] && (
                      <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                        {ai_descriptions.career_cluster_descriptions[cluster.cluster_id]}
                      </p>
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
          <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl shadow-xl p-8 text-white">
            <div className="flex items-start justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">Explore Career Paths</h3>
                <p className="text-emerald-100 max-w-2xl">
                  Want a guided simulation of where Biology can take you? Explore personalized pathways based on your profile.
                </p>
              </div>
              <button
                onClick={handleExploreCareerPaths}
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-700 rounded-xl font-bold hover:bg-emerald-50 transition-colors"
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
