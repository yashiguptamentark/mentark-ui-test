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
  Microscope,
  Dna,
  Leaf,
  Clock,
  BookOpen,
} from "lucide-react";
import { BScBiologyY2Analytics } from "@/lib/analytics/bsc-biology-y2-analytics";
import { GaugeChart, AnalyticsBarChart } from "@/components/charts";
import AIStatusBanner from "@/components/ai/AIStatusBanner";

export default function BScBiologyY2ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BScBiologyY2Analytics;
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600 font-medium">Analyzing your Year 2 biology profile...</p>
        </motion.div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-6">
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
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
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

  // Use AI descriptions when available, fallback to analytics strings
  const analyticsCards = [
    {
      title: "Specialization Profile",
      icon: Target,
      gradient: "from-blue-500 to-indigo-600",
      value: analytics.indices.molecular_biology_score,
      type: "specialization",
      description: ai_descriptions?.specialization_profile || analytics.primary_analytics.specialization_profile.description,
    },
    {
      title: "Advanced Foundations",
      icon: Brain,
      gradient: "from-purple-500 to-pink-600",
      value: analytics.indices.advanced_foundations_score,
      band: analytics.indices.advanced_foundations_band,
      description: ai_descriptions?.advanced_foundations || analytics.primary_analytics.advanced_foundations.description,
    },
    {
      title: "Research Readiness",
      icon: FlaskConical,
      gradient: "from-green-500 to-emerald-600",
      value: analytics.indices.research_readiness,
      band: analytics.indices.research_readiness_band,
      description: ai_descriptions?.research_readiness || analytics.primary_analytics.research_readiness.description,
    },
    {
      title: "Skill Gap Analysis",
      icon: Code,
      gradient: "from-orange-500 to-red-600",
      value: 0,
      type: "skill_gap",
      description: ai_descriptions?.skill_gap_analysis || analytics.primary_analytics.skill_gap_analysis.description,
    },
    {
      title: "Trajectory Health",
      icon: TrendingUp,
      gradient: "from-teal-500 to-cyan-600",
      value: analytics.indices.trajectory_health,
      description: ai_descriptions?.trajectory_health || analytics.primary_analytics.trajectory_health.description,
    },
    {
      title: "Competitive Standing",
      icon: Award,
      gradient: "from-yellow-500 to-orange-600",
      value: analytics.indices.competitive_percentile_estimate,
      band: analytics.indices.competitive_tier,
      description: ai_descriptions?.competitive_standing || analytics.primary_analytics.competitive_standing.description,
    },
    {
      title: "Pivot Feasibility",
      icon: Lightbulb,
      gradient: "from-pink-500 to-rose-600",
      value: analytics.indices.pivot_feasibility,
      description: ai_descriptions?.pivot_feasibility || analytics.primary_analytics.pivot_feasibility.description,
    },
    {
      title: "Masters vs Job Matrix",
      icon: Briefcase,
      gradient: "from-indigo-500 to-purple-600",
      value: 0,
      type: "masters_job",
      description: ai_descriptions?.career_decision_matrix || analytics.primary_analytics.masters_vs_job_matrix.description,
    },
  ];

  const handleExploreCareerPaths = () => {
    sessionStorage.setItem(
      "graduate-context",
      JSON.stringify({
        branch: "biology",
        year: 2,
        stream: "BSC_BIOLOGY",
      })
    );
    router.push("/graduate-analytics/simulation/select?branch=BSC_BIOLOGY&year=2");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pb-16">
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
              <Sparkles className="text-green-500" size={24} />
              <h1 className="text-xl font-bold text-slate-800">B.Sc Biology Year 2 Analytics</h1>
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
          className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl shadow-xl p-8 mb-8 text-white"
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">Your Year 2 Biology Profile</h2>
              <p className="text-green-100 text-lg max-w-2xl">
                You're halfway through! This analysis looks at your specialization direction,
                competitive readiness, and decision timeline for M.Sc vs Job.
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <Leaf size={48} className="text-white" />
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {analyticsCards.map((card, index) => {
            const Icon = card.icon;
            const bandColor =
              card.band === "strong" || card.band === "top-5" || card.band === "on-track" || card.band === "research-ready"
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
                          {card.band.toUpperCase().replace(/-/g, ' ')}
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
                        <div className="font-semibold text-blue-700">Molecular Biology</div>
                        <div className="text-blue-600">{analytics.indices.molecular_biology_score}/100</div>
                      </div>
                      <div className="bg-green-50 p-2 rounded">
                        <div className="font-semibold text-green-700">Genetics</div>
                        <div className="text-green-600">{analytics.indices.genetics_score}/100</div>
                      </div>
                      <div className="bg-emerald-50 p-2 rounded">
                        <div className="font-semibold text-emerald-700">Ecology</div>
                        <div className="text-emerald-600">{analytics.indices.ecology_score}/100</div>
                      </div>
                      <div className="bg-teal-50 p-2 rounded">
                        <div className="font-semibold text-teal-700">Microbiology</div>
                        <div className="text-teal-600">{analytics.indices.microbiology_score}/100</div>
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

                <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                  {card.description}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Action Timeline Section */}
        {ai_descriptions?.action_timeline && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-8 border border-slate-100"
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Clock className="text-green-600" size={28} />
              Action Timeline
            </h3>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-100">
              <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                {ai_descriptions.action_timeline}
              </div>
            </div>
          </motion.div>
        )}

        {/* Career Clusters Preview */}
        {ai_descriptions?.career_cluster_descriptions && analytics.indices && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-8 border border-slate-100"
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Briefcase className="text-indigo-600" size={28} />
              Top Career Clusters
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { cluster_id: 'research_academia', name: 'Research & Academia', fit_score: analytics.indices.msc_score },
                { cluster_id: 'biotech_pharma', name: 'Biotechnology & Pharma Industry', fit_score: analytics.indices.mtech_score },
                { cluster_id: 'industry_job', name: 'Industry Job', fit_score: analytics.indices.job_score },
                { cluster_id: 'teaching_education', name: 'Teaching & Education', fit_score: Math.round((analytics.signals?.industrial_orientation || 0) * 100) },
              ]
                .sort((a, b) => b.fit_score - a.fit_score)
                .slice(0, 4)
                .map((cluster) => (
                  <div
                    key={cluster.cluster_id}
                    className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-5 border border-green-100"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-green-800">{cluster.name}</h5>
                      <div className="text-sm font-bold text-green-600">{cluster.fit_score}%</div>
                    </div>
                    <div className="text-xs text-slate-600 mb-2">
                      <span className={`px-2 py-1 rounded ${cluster.fit_score >= 70 ? 'bg-green-200 text-green-800' :
                          cluster.fit_score >= 50 ? 'bg-yellow-200 text-yellow-800' :
                            'bg-orange-200 text-orange-800'
                        }`}>
                        {cluster.fit_score >= 70 ? 'high' : cluster.fit_score >= 50 ? 'moderate' : 'low'}
                      </span>
                    </div>
                    {ai_descriptions.career_cluster_descriptions?.[cluster.cluster_id] && (
                      <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                        {ai_descriptions.career_cluster_descriptions[cluster.cluster_id]}
                      </p>
                    )}
                  </div>
                ))}
            </div>
          </motion.div>
        )}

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
                    <div key={key} className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border border-green-100">
                      <h5 className="font-semibold text-green-800 mb-2 capitalize">{key.replace('if_', '').replace(/_/g, ' ')}</h5>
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

            {analytics.enhanced_analytics.exam_preparation_timeline && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-slate-700 mb-3">Exam Preparation Timeline</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  {analytics.enhanced_analytics.exam_preparation_timeline.for_gate_life_sciences && (
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-100">
                      <div className="flex items-center gap-2 mb-3">
                        <Award className="text-blue-600" size={24} />
                        <h5 className="font-semibold text-blue-800">GATE Life Sciences</h5>
                      </div>
                      <div className="mb-3">
                        <span className="text-xs font-medium text-blue-700">Timeline: </span>
                        <span className="text-sm text-slate-600">
                          {analytics.enhanced_analytics.exam_preparation_timeline.for_gate_life_sciences.timeline}
                        </span>
                      </div>
                      <div className="text-sm text-slate-600">
                        <span className="font-medium">Key Topics:</span>
                        <ul className="mt-1 space-y-1">
                          {analytics.enhanced_analytics.exam_preparation_timeline.for_gate_life_sciences.topics
                            .slice(0, 3)
                            .map((topic, idx) => (
                              <li key={idx}>• {topic}</li>
                            ))}
                        </ul>
                      </div>
                    </div>
                  )}
                  {analytics.enhanced_analytics.exam_preparation_timeline.for_csir_net && (
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-100">
                      <div className="flex items-center gap-2 mb-3">
                        <Award className="text-green-600" size={24} />
                        <h5 className="font-semibold text-green-800">CSIR-NET</h5>
                      </div>
                      <div className="mb-3">
                        <span className="text-xs font-medium text-green-700">Timeline: </span>
                        <span className="text-sm text-slate-600">
                          {analytics.enhanced_analytics.exam_preparation_timeline.for_csir_net.timeline}
                        </span>
                      </div>
                      <div className="text-sm text-slate-600">
                        <span className="font-medium">Key Topics:</span>
                        <ul className="mt-1 space-y-1">
                          {analytics.enhanced_analytics.exam_preparation_timeline.for_csir_net.topics
                            .slice(0, 3)
                            .map((topic, idx) => (
                              <li key={idx}>• {topic}</li>
                            ))}
                        </ul>
                      </div>
                    </div>
                  )}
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
          <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl shadow-xl p-8 text-white">
            <div className="flex items-start justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">Explore Career Paths</h3>
                <p className="text-emerald-100 max-w-2xl">
                  Ready to see your next steps? Explore personalized pathways based on your Year 2 profile.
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
