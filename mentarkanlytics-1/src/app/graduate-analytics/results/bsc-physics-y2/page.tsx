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
} from "lucide-react";
import { BScPhysicsY2Analytics } from "@/lib/analytics/bsc-physics-y2-analytics";
import { AnalyticsBarChart, GaugeChart } from "@/components/charts";
import { CareerStimulationCTA } from "@/components/career-stimulation/CareerStimulationCTA";
import { transformY2Analytics } from "@/lib/career-stimulation/bscPhysicsAnalyticsTransformer";

export default function BScPhysicsY2ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BScPhysicsY2Analytics;
    ai?: any; // AIBlock structure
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
          <p className="text-slate-600 font-medium">Analyzing your Year 2 physics profile...</p>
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
            <span className="text-3xl">⚠️</span>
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
  const ai_descriptions = aiBlock?.status === 'success' || aiBlock?.status === 'fallback' 
    ? aiBlock.data 
    : null;

  // Define analytics cards with icons and colors
  const analyticsCards = [
    {
      title: "Specialization Profile",
      icon: Target,
      color: "blue",
      gradient: "from-blue-500 to-indigo-600",
      value: analytics.primary_analytics.specialization_profile.theoretical,
      type: "specialization",
      description: analytics.primary_analytics.specialization_profile.description,
    },
    {
      title: "Advanced Foundations",
      icon: Brain,
      color: "purple",
      gradient: "from-purple-500 to-pink-600",
      value: analytics.primary_analytics.advanced_foundations.score,
      band: analytics.primary_analytics.advanced_foundations.band,
      description: analytics.primary_analytics.advanced_foundations.description,
    },
    {
      title: "Research Readiness",
      icon: FlaskConical,
      color: "green",
      gradient: "from-green-500 to-emerald-600",
      value: analytics.primary_analytics.research_readiness.score,
      band: analytics.primary_analytics.research_readiness.band,
      description: analytics.primary_analytics.research_readiness.description,
    },
    {
      title: "Skill Gap Analysis",
      icon: Code,
      color: "orange",
      gradient: "from-orange-500 to-red-600",
      value: 0,
      type: "skill_gap",
      description: analytics.primary_analytics.skill_gap_analysis.description,
    },
    {
      title: "Trajectory Health",
      icon: TrendingUp,
      color: "teal",
      gradient: "from-teal-500 to-cyan-600",
      value: 0,
      type: "trajectory",
      description: analytics.primary_analytics.trajectory_health.description,
    },
    {
      title: "Competitive Standing",
      icon: Award,
      color: "yellow",
      gradient: "from-yellow-500 to-orange-600",
      value: analytics.primary_analytics.competitive_standing.percentile_estimate,
      band: analytics.primary_analytics.competitive_standing.tier,
      description: analytics.primary_analytics.competitive_standing.description,
    },
    {
      title: "Pivot Feasibility",
      icon: Lightbulb,
      color: "pink",
      gradient: "from-pink-500 to-rose-600",
      value: analytics.primary_analytics.pivot_feasibility.score,
      band: analytics.primary_analytics.pivot_feasibility.readiness,
      description: analytics.primary_analytics.pivot_feasibility.description,
    },
    {
      title: "Masters vs Job Matrix",
      icon: Briefcase,
      color: "indigo",
      gradient: "from-indigo-500 to-purple-600",
      value: 0,
      type: "masters_job",
      description: analytics.primary_analytics.masters_vs_job_matrix.description,
    },
  ];

  const handleExploreCareerPaths = () => {
    // Store current context
    sessionStorage.setItem(
      "graduate-context",
      JSON.stringify({
        branch: "physics",
        year: 2,
        stream: "BSC_PHYSICS",
      })
    );
    router.push("/graduate-analytics/simulation/select?branch=BSC_PHYSICS&year=2");
  };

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
              <h1 className="text-xl font-bold text-slate-800">B.Sc Physics Year 2 Analytics</h1>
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
              <h2 className="text-3xl font-bold mb-2">Your Year 2 Physics Profile</h2>
              <p className="text-blue-100 text-lg max-w-2xl">
                You're halfway through! This analysis looks at your specialization direction,
                competitive readiness, and decision timeline for M.Sc vs Job.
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
              card.band === "high"
                ? "text-green-700 bg-green-100"
                : card.band === "moderate" || card.band === "mid-tier" || card.band === "medium"
                  ? "text-yellow-700 bg-yellow-100"
                  : card.band === "low" || card.band === "low-tier"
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
                          {card.band.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Score Gauge (only for cards with numeric scores) */}
                {card.value > 0 && !card.type && (
                  <div className="mb-4">
                    <GaugeChart
                      value={card.value}
                      color={
                        card.band === "high" || card.band === "top-tier"
                          ? "#10b981"
                          : card.band === "moderate" || card.band === "mid-tier"
                            ? "#f59e0b"
                            : "#ef4444"
                      }
                    />
                  </div>
                )}

                {/* AI Description */}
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

          {/* Specialization Roadmap */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3">Specialization Roadmap</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-semibold text-blue-800 mb-2">If Theoretical</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {analytics.enhanced_analytics.specialization_roadmap.if_theoretical.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-semibold text-green-800 mb-2">If Experimental</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {analytics.enhanced_analytics.specialization_roadmap.if_experimental.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <h5 className="font-semibold text-purple-800 mb-2">If Computational</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {analytics.enhanced_analytics.specialization_roadmap.if_computational.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Exam Preparation Timeline */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3">Exam Preparation Timeline</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Award className="text-blue-600" size={24} />
                  <h5 className="font-semibold text-blue-800">JAM Physics</h5>
                </div>
                <div className="mb-3">
                  <span className="text-xs font-medium text-blue-700">Timeline: </span>
                  <span className="text-sm text-slate-600">
                    {analytics.enhanced_analytics.exam_preparation_timeline.for_jam.timeline}
                  </span>
                </div>
                <div className="text-sm text-slate-600">
                  <span className="font-medium">Key Topics:</span>
                  <ul className="mt-1 space-y-1">
                    {analytics.enhanced_analytics.exam_preparation_timeline.for_jam.topics
                      .slice(0, 3)
                      .map((topic, idx) => (
                        <li key={idx}>• {topic}</li>
                      ))}
                  </ul>
                </div>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="text-green-600" size={24} />
                  <h5 className="font-semibold text-green-800">GATE Physics</h5>
                </div>
                <div className="mb-3">
                  <span className="text-xs font-medium text-green-700">Timeline: </span>
                  <span className="text-sm text-slate-600">
                    {analytics.enhanced_analytics.exam_preparation_timeline.for_gate.timeline}
                  </span>
                </div>
                <div className="text-sm text-slate-600">
                  <span className="font-medium">Key Topics:</span>
                  <ul className="mt-1 space-y-1">
                    {analytics.enhanced_analytics.exam_preparation_timeline.for_gate.topics
                      .slice(0, 3)
                      .map((topic, idx) => (
                        <li key={idx}>• {topic}</li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Risk Mitigation Plan */}
          <div>
            <h4 className="text-lg font-semibold text-slate-700 mb-3">Risk Mitigation Plan</h4>
            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-6">
              <div className="space-y-4">
                <div>
                  <span className="font-medium text-red-800">If No IIT: </span>
                  <span className="text-sm text-slate-600">
                    {analytics.enhanced_analytics.risk_mitigation_plan.risk_no_iit}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-red-800">If PhD Struggles: </span>
                  <span className="text-sm text-slate-600">
                    {analytics.enhanced_analytics.risk_mitigation_plan.risk_phd_failure}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-red-800">If No Jobs: </span>
                  <span className="text-sm text-slate-600">
                    {analytics.enhanced_analytics.risk_mitigation_plan.risk_no_jobs}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-slate-700">Backup Plans:</span>
                  <ul className="mt-2 space-y-1 text-sm text-slate-600">
                    {analytics.enhanced_analytics.risk_mitigation_plan.backup_plans.map((plan, idx) => (
                      <li key={idx}>• {plan}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Career Stimulation CTA */}
        {userId && analyticsData && (
          <CareerStimulationCTA
            userId={userId}
            year={academicYear as 1 | 2}
            analytics={transformY2Analytics(analyticsData.analytics, userId, 20)}
          />
        )}
      </div>
    </div>
  );
}

