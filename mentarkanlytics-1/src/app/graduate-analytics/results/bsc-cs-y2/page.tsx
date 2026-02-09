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
  Code,
  BookOpen,
  GraduationCap,
  TrendingUp,
  Briefcase,
  DollarSign,
  Award,
  Lightbulb,
  Cpu,
  Database,
  Shield,
  Globe,
  Layers,
} from "lucide-react";
import { BScCsY2Analytics } from "@/lib/analytics/bsc-cs-y2-analytics";
import { AnalyticsBarChart, GaugeChart } from "@/components/charts";
import { CsCareerStimulationCTA } from "@/components/career-stimulation/CsCareerStimulationCTA";
import { transformCsY2Analytics } from "@/lib/career-stimulation/bscCsAnalyticsTransformer";
import { hasCsCareerStimulationTemplates } from "@/lib/career-stimulation/csContent";

export default function BScCsY2ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BScCsY2Analytics;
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
          `/api/analytics/bsc-cs?user_id=${userId}&academic_year=${academicYear}`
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-600 font-medium">Analyzing your Year 2 Computer Science profile...</p>
        </motion.div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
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
            Back to Questions
          </button>
        </motion.div>
      </div>
    );
  }

  const { analytics, ai_descriptions } = analyticsData;
  const { indices, primary_analytics, enhanced_analytics } = analytics;

  // Define analytics cards with icons and colors
  const analyticsCards = [
    {
      title: "Specialization Profile",
      icon: Target,
      color: "blue",
      gradient: "from-blue-500 to-indigo-600",
      value: 0,
      type: "specialization",
      description: primary_analytics.specialization_profile.description,
      archetype: primary_analytics.specialization_profile.archetype,
    },
    {
      title: "Advanced Foundations",
      icon: Brain,
      color: "purple",
      gradient: "from-purple-500 to-pink-600",
      value: primary_analytics.advanced_foundations.score,
      band: primary_analytics.advanced_foundations.band,
      description: primary_analytics.advanced_foundations.description,
    },
    {
      title: "Research Readiness",
      icon: BookOpen,
      color: "green",
      gradient: "from-green-500 to-emerald-600",
      value: primary_analytics.research_readiness.score,
      band: primary_analytics.research_readiness.band,
      description: primary_analytics.research_readiness.description,
    },
    {
      title: "Skill Building Momentum",
      icon: Zap,
      color: "orange",
      gradient: "from-orange-500 to-red-600",
      value: indices.skill_building_momentum_index,
      band: indices.skill_building_momentum_band,
      description: primary_analytics.skill_building_momentum.description,
    },
    {
      title: "Trajectory Health",
      icon: TrendingUp,
      color: "teal",
      gradient: "from-teal-500 to-cyan-600",
      value: indices.trajectory_health,
      type: "trajectory",
      description: primary_analytics.trajectory_health.description,
    },
    {
      title: "Competitive Positioning",
      icon: Award,
      color: "yellow",
      gradient: "from-yellow-500 to-orange-600",
      value: indices.competitive_positioning_index,
      band: indices.competitive_positioning_band,
      description: primary_analytics.competitive_positioning.description,
    },
    {
      title: "Financial Decision",
      icon: DollarSign,
      color: "pink",
      gradient: "from-pink-500 to-rose-600",
      value: indices.financial_pressure_index,
      band: indices.financial_pressure_band,
      description: primary_analytics.financial_decision.description,
    },
    {
      title: "Career Decision Matrix",
      icon: Briefcase,
      color: "indigo",
      gradient: "from-indigo-500 to-purple-600",
      value: 0,
      type: "mtech_job",
      description: primary_analytics.career_decision_matrix.description,
      recommendation: primary_analytics.career_decision_matrix.recommendation,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pb-16">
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
              <Code className="text-blue-500" size={24} />
              <h1 className="text-xl font-bold text-slate-800">B.Sc Computer Science Year 2 Analytics</h1>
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
          className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-8 mb-8 text-white"
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">Your Year 2 CS Profile</h2>
              <p className="text-blue-100 text-lg max-w-2xl">
                You're halfway through! This analysis looks at your specialization direction,
                competitive readiness, skill building momentum, and decision timeline for M.Tech vs Job.
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <Code size={48} className="text-white" />
            </div>
          </div>
        </motion.div>

        {/* Analytics Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {analyticsCards.map((card, index) => {
            const Icon = card.icon;
            const bandColor =
              card.band === "high" || card.band === "top-tier" || card.band === "strong" || card.band === "research-ready"
                ? "text-green-700 bg-green-100"
                : card.band === "moderate" || card.band === "mid-tier" || card.band === "adequate" || card.band === "developing" || card.band === "competitive"
                  ? "text-yellow-700 bg-yellow-100"
                  : card.band === "low" || card.band === "low-tier" || card.band === "shaky" || card.band === "early" || card.band === "needs-work"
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
                          {card.band.toUpperCase().replace(/-/g, ' ')}
                        </span>
                      )}
                      {card.archetype && (
                        <span className="text-xs font-medium px-2 py-1 rounded-full text-blue-700 bg-blue-100">
                          {card.archetype.toUpperCase().replace(/_/g, ' ')}
                        </span>
                      )}
                      {card.recommendation && (
                        <span className="text-xs font-medium px-2 py-1 rounded-full text-indigo-700 bg-indigo-100">
                          {card.recommendation.toUpperCase()}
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
                        card.band === "high" || card.band === "top-tier" || card.band === "strong"
                          ? "#10b981"
                          : card.band === "moderate" || card.band === "mid-tier" || card.band === "adequate"
                            ? "#f59e0b"
                            : "#ef4444"
                      }
                    />
                  </div>
                )}

                {/* Specialization Profile - Show Radar Chart */}
                {card.type === "specialization" && (
                  <div className="mb-4">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <Cpu size={16} className="text-blue-500" />
                        <span>Systems: {primary_analytics.specialization_profile.systems}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Brain size={16} className="text-purple-500" />
                        <span>AI/ML: {primary_analytics.specialization_profile.ai_ml}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Globe size={16} className="text-green-500" />
                        <span>Web: {primary_analytics.specialization_profile.web}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Database size={16} className="text-orange-500" />
                        <span>Data: {primary_analytics.specialization_profile.data_science}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield size={16} className="text-red-500" />
                        <span>Security: {primary_analytics.specialization_profile.security}%</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Career Decision Matrix - Show Scores */}
                {card.type === "mtech_job" && (
                  <div className="mb-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-blue-50 rounded-lg p-3 text-center">
                        <div className="text-xs text-blue-600 font-medium mb-1">M.Tech Score</div>
                        <div className="text-2xl font-bold text-blue-700">{primary_analytics.career_decision_matrix.mtech_score}%</div>
                      </div>
                      <div className="bg-green-50 rounded-lg p-3 text-center">
                        <div className="text-xs text-green-600 font-medium mb-1">Job Score</div>
                        <div className="text-2xl font-bold text-green-700">{primary_analytics.career_decision_matrix.job_score}%</div>
                      </div>
                    </div>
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

          {/* Specialization Roadmap */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3">Specialization Roadmap</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                  <Cpu size={18} />
                  If Systems
                </h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.specialization_roadmap.if_systems.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <h5 className="font-semibold text-purple-800 mb-2 flex items-center gap-2">
                  <Brain size={18} />
                  If AI/ML
                </h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.specialization_roadmap.if_ai_ml.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                  <Globe size={18} />
                  If Web
                </h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.specialization_roadmap.if_web.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <h5 className="font-semibold text-orange-800 mb-2 flex items-center gap-2">
                  <Database size={18} />
                  If Data Science
                </h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.specialization_roadmap.if_data_science.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-50 rounded-lg p-4">
                <h5 className="font-semibold text-red-800 mb-2 flex items-center gap-2">
                  <Shield size={18} />
                  If Security
                </h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.specialization_roadmap.if_security.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-indigo-50 rounded-lg p-4">
                <h5 className="font-semibold text-indigo-800 mb-2 flex items-center gap-2">
                  <Layers size={18} />
                  If Balanced
                </h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.specialization_roadmap.if_balanced.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Interview Preparation Timeline */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3">Interview Preparation Timeline</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Code className="text-blue-600" size={24} />
                  <h5 className="font-semibold text-blue-800">Coding Interview Prep</h5>
                </div>
                <div className="mb-3">
                  <span className="text-xs font-medium text-blue-700">Timeline: </span>
                  <span className="text-sm text-slate-600">
                    {enhanced_analytics.interview_preparation_timeline.coding_interview_prep.timeline}
                  </span>
                </div>
                <div className="text-sm text-slate-600">
                  <span className="font-medium">Key Topics:</span>
                  <ul className="mt-1 space-y-1">
                    {enhanced_analytics.interview_preparation_timeline.coding_interview_prep.topics
                      .slice(0, 4)
                      .map((topic, idx) => (
                        <li key={idx}>• {topic}</li>
                      ))}
                  </ul>
                </div>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Layers className="text-green-600" size={24} />
                  <h5 className="font-semibold text-green-800">System Design Prep</h5>
                </div>
                <div className="mb-3">
                  <span className="text-xs font-medium text-green-700">Timeline: </span>
                  <span className="text-sm text-slate-600">
                    {enhanced_analytics.interview_preparation_timeline.system_design_prep.timeline}
                  </span>
                </div>
                <div className="text-sm text-slate-600">
                  <span className="font-medium">Key Topics:</span>
                  <ul className="mt-1 space-y-1">
                    {enhanced_analytics.interview_preparation_timeline.system_design_prep.topics
                      .slice(0, 4)
                      .map((topic, idx) => (
                        <li key={idx}>• {topic}</li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Risk Mitigation Plan */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3">Risk Mitigation Plan</h4>
            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-6">
              <div className="space-y-4">
                <div>
                  <span className="font-medium text-red-800">If No Internship: </span>
                  <span className="text-sm text-slate-600">
                    {enhanced_analytics.risk_mitigation_plan.risk_no_internship}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-red-800">If Interview Failure: </span>
                  <span className="text-sm text-slate-600">
                    {enhanced_analytics.risk_mitigation_plan.risk_interview_failure}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-red-800">If Skill Gaps: </span>
                  <span className="text-sm text-slate-600">
                    {enhanced_analytics.risk_mitigation_plan.risk_skill_gaps}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-slate-700">Backup Plans:</span>
                  <ul className="mt-2 space-y-1 text-sm text-slate-600">
                    {enhanced_analytics.risk_mitigation_plan.backup_plans.map((plan, idx) => (
                      <li key={idx}>• {plan}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Skill Gap Analysis */}
          <div>
            <h4 className="text-lg font-semibold text-slate-700 mb-3">Skill Gap Analysis</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-semibold text-blue-800 mb-2">For M.Tech</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.skill_gap_analysis.for_mtech.slice(0, 5).map((gap, idx) => (
                    <li key={idx}>• {gap}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-semibold text-green-800 mb-2">For Job (Backend)</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.skill_gap_analysis.for_job_backend.slice(0, 5).map((gap, idx) => (
                    <li key={idx}>• {gap}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <h5 className="font-semibold text-purple-800 mb-2">For Job (Frontend)</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.skill_gap_analysis.for_job_frontend.slice(0, 5).map((gap, idx) => (
                    <li key={idx}>• {gap}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <h5 className="font-semibold text-orange-800 mb-2">For Job (ML)</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.skill_gap_analysis.for_job_ml.slice(0, 5).map((gap, idx) => (
                    <li key={idx}>• {gap}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Career Stimulation CTA - Only show if templates exist (Year 2) */}
        {userId && analyticsData && hasCsCareerStimulationTemplates(2) && (
          <div className="max-w-7xl mx-auto px-6 pb-12">
            <CsCareerStimulationCTA
              userId={userId}
              year={academicYear as 2}
              csAnalytics={analyticsData.analytics}
            />
          </div>
        )}
      </div>
    </div>
  );
}

