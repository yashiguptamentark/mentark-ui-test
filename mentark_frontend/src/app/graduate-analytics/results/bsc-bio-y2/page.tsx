"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  Target,
  Brain,
  FlaskConical,
  BookOpen,
  GraduationCap,
  TrendingUp,
  Briefcase,
  DollarSign,
  Award,
  Code,
  Lightbulb,
  Users,
  CheckCircle2,
  AlertCircle,
  Dna,
  Microscope,
} from "lucide-react";
import { BScBioY2Analytics } from "@/lib/analytics/bsc-bio-y2-analytics";
import { GaugeChart } from "@/components/charts";

export default function BScBioY2ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BScBioY2Analytics;
    ai_descriptions?: any;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [academicYear, setAcademicYear] = useState<number>(2);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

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
          `/api/analytics/bsc-bio?user_id=${userId}&academic_year=${academicYear}`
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
          <p className="text-slate-600 font-medium">Analyzing your Year 2 biotechnology profile...</p>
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
          className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center"
        >
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Error Loading Analytics</h2>
          <p className="text-slate-600 mb-6">{error || "Failed to load analytics data"}</p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-6 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors"
          >
            Go Back Home
          </button>
        </motion.div>
      </div>
    );
  }

  const { analytics, ai_descriptions } = analyticsData;
  const { indices, primary_analytics, enhanced_analytics } = analytics;

  // Define 8 primary analytics cards
  const analyticsCards = [
    {
      id: 'specialization_discovery',
      title: "Specialization Discovery",
      icon: Target,
      color: "blue",
      gradient: "from-blue-500 to-indigo-600",
      value: indices.specialization_clarity_index,
      band: indices.specialization_clarity_band,
      card: primary_analytics.specialization_discovery,
      aiDescription: ai_descriptions?.specialization_discovery,
      details: {
        archetype: indices.specialization_archetype,
        top_areas: primary_analytics.specialization_discovery.top_areas,
        orientation: primary_analytics.specialization_discovery.orientation,
      },
    },
    {
      id: 'research_readiness',
      title: "Research Readiness",
      icon: FlaskConical,
      color: "purple",
      gradient: "from-purple-500 to-pink-600",
      value: indices.research_readiness_index,
      band: indices.research_readiness_band,
      card: primary_analytics.research_readiness,
      aiDescription: ai_descriptions?.research_readiness,
      details: {
        project_experience: primary_analytics.research_readiness.indicators.project_experience,
        literature_reading: primary_analytics.research_readiness.indicators.literature_reading,
        scientific_writing: primary_analytics.research_readiness.indicators.scientific_writing,
      },
    },
    {
      id: 'advanced_foundations',
      title: "Advanced Foundations",
      icon: Brain,
      color: "green",
      gradient: "from-green-500 to-emerald-600",
      value: indices.advanced_foundations_score,
      band: indices.advanced_foundations_band,
      card: primary_analytics.advanced_foundations,
      aiDescription: ai_descriptions?.advanced_foundations,
      details: {
        strengths: primary_analytics.advanced_foundations.strengths,
        gaps: primary_analytics.advanced_foundations.gaps,
      },
    },
    {
      id: 'skill_building_momentum',
      title: "Skill Building Momentum",
      icon: Code,
      color: "orange",
      gradient: "from-orange-500 to-red-600",
      value: indices.skill_building_momentum_index,
      band: indices.skill_building_momentum_band,
      card: primary_analytics.skill_building_momentum,
      aiDescription: ai_descriptions?.skill_building_momentum,
      details: {
        momentum_level: primary_analytics.skill_building_momentum.momentum_level,
        active_skills: primary_analytics.skill_building_momentum.active_skills,
        portfolio_status: primary_analytics.skill_building_momentum.portfolio_status,
      },
    },
    {
      id: 'competitive_positioning',
      title: "Competitive Positioning",
      icon: Award,
      color: "yellow",
      gradient: "from-yellow-500 to-orange-600",
      value: indices.competitive_readiness_index,
      band: indices.competitive_readiness_band,
      card: primary_analytics.competitive_positioning,
      aiDescription: ai_descriptions?.competitive_positioning,
      details: {
        readiness_level: primary_analytics.competitive_positioning.readiness_level,
        exam_preparation: primary_analytics.competitive_positioning.exam_preparation,
        confidence_level: primary_analytics.competitive_positioning.confidence_level,
      },
    },
    {
      id: 'financial_planning',
      title: "Financial Planning",
      icon: DollarSign,
      color: "red",
      gradient: "from-red-500 to-pink-600",
      value: 100 - indices.financial_pressure_index, // Invert for display
      band: indices.financial_pressure_band,
      card: primary_analytics.financial_planning,
      aiDescription: ai_descriptions?.financial_planning,
      details: {
        pressure_level: primary_analytics.financial_planning.pressure_level,
        family_support: primary_analytics.financial_planning.family_support,
        stipend_acceptance: primary_analytics.financial_planning.stipend_acceptance,
      },
    },
    {
      id: 'career_path_clarity',
      title: "Career Path Clarity",
      icon: Briefcase,
      color: "indigo",
      gradient: "from-indigo-500 to-purple-600",
      value: indices.academic_path_commitment_index,
      band: indices.academic_path_commitment_band,
      card: primary_analytics.career_path_clarity,
      aiDescription: ai_descriptions?.career_path_clarity,
      details: {
        clarity_level: primary_analytics.career_path_clarity.clarity_level,
        masters_vs_job: primary_analytics.career_path_clarity.masters_vs_job,
        timeline_patience: primary_analytics.career_path_clarity.timeline_patience,
      },
    },
    {
      id: 'trajectory_health',
      title: "Trajectory Health",
      icon: TrendingUp,
      color: "teal",
      gradient: "from-teal-500 to-cyan-600",
      value: indices.trajectory_health_index,
      band: indices.trajectory_status,
      card: primary_analytics.trajectory_health,
      aiDescription: ai_descriptions?.trajectory_health,
      details: {
        status: primary_analytics.trajectory_health.status,
        commitment_level: primary_analytics.trajectory_health.commitment_level,
        pivot_consideration: primary_analytics.trajectory_health.pivot_consideration,
      },
    },
  ];

  const getBandColor = (band: string) => {
    if (band === 'high' || band === 'research-ready' || band === 'strong' || band === 'top-tier' || band === 'very-committed' || band === 'on-track') {
      return "text-green-700 bg-green-100 border-green-300";
    } else if (band === 'moderate' || band === 'developing' || band === 'adequate' || band === 'competitive' || band === 'committed' || band === 'drifting') {
      return "text-yellow-700 bg-yellow-100 border-yellow-300";
    } else if (band === 'low' || band === 'early' || band === 'shaky' || band === 'needs-work' || band === 'uncertain' || band === 'off-track') {
      return "text-red-700 bg-red-100 border-red-300";
    }
    return "text-blue-700 bg-blue-100 border-blue-300";
  };

  const getGaugeColor = (band: string) => {
    if (band === 'high' || band === 'research-ready' || band === 'strong' || band === 'top-tier' || band === 'very-committed' || band === 'on-track') {
      return "#10b981";
    } else if (band === 'moderate' || band === 'developing' || band === 'adequate' || band === 'competitive' || band === 'committed' || band === 'drifting') {
      return "#f59e0b";
    } else if (band === 'low' || band === 'early' || band === 'shaky' || band === 'needs-work' || band === 'uncertain' || band === 'off-track') {
      return "#ef4444";
    }
    return "#3b82f6";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pb-16">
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
              <div className="text-2xl">🧬</div>
              <h1 className="text-xl font-bold text-slate-800">B.Sc Biotechnology - Year 2 Analytics</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl">
                <Sparkles className="w-5 h-5" />
                <span className="font-semibold">{analytics.confidence_score}% Confidence</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl shadow-xl p-8 mb-8 text-white"
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">Your Year 2 Biotechnology Profile</h2>
              <p className="text-green-100 text-lg max-w-2xl">
                You're halfway through! This analysis looks at your specialization direction,
                research readiness, competitive positioning, and career path clarity.
              </p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
              <GraduationCap size={48} className="text-white" />
            </div>
          </div>
        </motion.div>

        {/* Analytics Cards Grid (8 cards with expandable details) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {analyticsCards.map((card, index) => {
            const Icon = card.icon;
            const bandColor = getBandColor(card.band);

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer"
                onClick={() => setExpandedCard(expandedCard === card.id ? null : card.id)}
              >
                {/* Card Header */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${card.gradient}`}>
                      <Icon className="text-white" size={24} />
                    </div>
                    <span className={`text-xs font-medium px-3 py-1 rounded-full border ${bandColor}`}>
                      {card.band.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-800 mb-2 text-lg">{card.title}</h3>

                  {/* Score Gauge */}
                  <div className="mb-4">
                    <GaugeChart
                      value={card.value}
                      max={100}
                      color={getGaugeColor(card.band)}
                    />
                  </div>

                  {/* AI Description Summary */}
                  <div className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {card.aiDescription?.summary || card.card.description || "Click to view detailed analysis."}
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedCard === card.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="border-t border-slate-200 p-6 bg-slate-50"
                  >
                    <h4 className="font-semibold text-slate-800 mb-3">Detailed Analysis</h4>
                    
                    {/* Structured Description */}
                    {card.aiDescription?.structured && (
                      <div className="space-y-4 text-sm">
                        <div>
                          <p className="font-semibold text-slate-700 mb-2">What This Means:</p>
                          <ul className="text-slate-600 space-y-1">
                            {card.aiDescription.structured.what_this_means?.slice(0, 3).map((item: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-green-500 mt-1">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-700 mb-2">What to Be Mindful Of:</p>
                          <ul className="text-slate-600 space-y-1">
                            {card.aiDescription.structured.what_to_be_mindful_of?.slice(0, 2).map((item: string, idx: number) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="text-orange-500 mt-1">•</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* Card-Specific Details */}
                    {card.details && (
                      <div className="mt-4 pt-4 border-t border-slate-300">
                        <p className="font-semibold text-slate-700 mb-2">Key Metrics:</p>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          {Object.entries(card.details).slice(0, 4).map(([key, value]) => (
                            <div key={key} className="text-slate-600">
                              <span className="font-medium capitalize">{key.replace(/_/g, ' ')}:</span>{' '}
                              <span className="text-slate-800">
                                {Array.isArray(value) ? value.length : typeof value === 'object' ? JSON.stringify(value).slice(0, 30) : String(value)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedCard(null);
                      }}
                      className="mt-4 text-xs text-green-600 hover:text-green-800 font-medium"
                    >
                      Collapse
                    </button>
                  </motion.div>
                )}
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
            <h4 className="text-lg font-semibold text-slate-700 mb-4">Specialization Roadmap</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-semibold text-blue-800 mb-2">If Theoretical</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.specialization_roadmap.if_theoretical.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-semibold text-green-800 mb-2">If Applied</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.specialization_roadmap.if_applied.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <h5 className="font-semibold text-purple-800 mb-2">If Computational</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.specialization_roadmap.if_computational.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Exam Preparation Timeline */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-4">Exam Preparation Timeline</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Award className="text-blue-600" size={24} />
                  <h5 className="font-semibold text-blue-800">GATE Biotechnology</h5>
                </div>
                <div className="mb-3">
                  <span className="text-xs font-medium text-blue-700">Timeline: </span>
                  <span className="text-sm text-slate-600">
                    {enhanced_analytics.exam_preparation_timeline.for_gate.timeline}
                  </span>
                </div>
                <div className="text-sm text-slate-600">
                  <span className="font-medium">Key Topics:</span>
                  <ul className="mt-1 space-y-1">
                    {enhanced_analytics.exam_preparation_timeline.for_gate.topics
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
                  <h5 className="font-semibold text-green-800">CSIR-NET Life Sciences</h5>
                </div>
                <div className="mb-3">
                  <span className="text-xs font-medium text-green-700">Timeline: </span>
                  <span className="text-sm text-slate-600">
                    {enhanced_analytics.exam_preparation_timeline.for_csir_net.timeline}
                  </span>
                </div>
                <div className="text-sm text-slate-600">
                  <span className="font-medium">Key Topics:</span>
                  <ul className="mt-1 space-y-1">
                    {enhanced_analytics.exam_preparation_timeline.for_csir_net.topics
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
                  <span className="font-medium text-red-800">If No Top Program: </span>
                  <span className="text-sm text-slate-600">
                    {enhanced_analytics.risk_mitigation_plan.risk_no_top_program}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-red-800">If PhD Struggles: </span>
                  <span className="text-sm text-slate-600">
                    {enhanced_analytics.risk_mitigation_plan.risk_phd_struggles}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-red-800">If No Jobs: </span>
                  <span className="text-sm text-slate-600">
                    {enhanced_analytics.risk_mitigation_plan.risk_no_jobs}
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
        </motion.div>

        {/* Career Recommendations */}
        {enhanced_analytics.career_recommendations.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Briefcase className="text-green-500" size={28} />
              Recommended Career Paths
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {enhanced_analytics.career_recommendations.map((rec, idx) => (
                <div key={idx} className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-bold text-slate-800">{rec.path}</h4>
                    <span className="px-3 py-1 bg-green-500 text-white rounded-full text-xs font-semibold">
                      {rec.overall_score}/100
                    </span>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-slate-600 mb-1">Alignment: {rec.alignment_score}/100</p>
                      <p className="text-slate-600 mb-1">Feasibility: {rec.feasibility_score}/100</p>
                      <p className="text-slate-600 mb-1">Financial Feasibility: {rec.financial_feasibility}/100</p>
                    </div>
                    {rec.rationale.strengths.length > 0 && (
                      <div>
                        <p className="font-semibold text-green-800 mb-2">Strengths:</p>
                        <ul className="text-slate-700 space-y-1">
                          {rec.rationale.strengths.slice(0, 2).map((strength, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <span>{strength}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {rec.rationale.considerations.length > 0 && (
                      <div>
                        <p className="font-semibold text-orange-800 mb-2">Considerations:</p>
                        <ul className="text-slate-700 space-y-1">
                          {rec.rationale.considerations.slice(0, 2).map((consideration, cIdx) => (
                            <li key={cIdx} className="flex items-start gap-2">
                              <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
                              <span>{consideration}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Focus Areas */}
        {enhanced_analytics.focus_areas.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Target className="text-emerald-500" size={28} />
              Focus Areas
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {enhanced_analytics.focus_areas.map((area, idx) => (
                <div key={idx} className={`border-2 rounded-xl p-6 ${
                  area.priority === 'high' ? 'border-red-300 bg-red-50' :
                  area.priority === 'medium' ? 'border-yellow-300 bg-yellow-50' :
                  'border-blue-300 bg-blue-50'
                }`}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-slate-800">{area.area}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      area.priority === 'high' ? 'bg-red-500 text-white' :
                      area.priority === 'medium' ? 'bg-yellow-500 text-white' :
                      'bg-blue-500 text-white'
                    }`}>
                      {area.priority.toUpperCase()} PRIORITY
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 mb-4">{area.rationale}</p>
                  {area.action_items.length > 0 && (
                    <div>
                      <p className="font-semibold text-slate-700 mb-2 text-xs">Action Items:</p>
                      <ul className="space-y-1">
                        {area.action_items.slice(0, 3).map((item, itemIdx) => (
                          <li key={itemIdx} className="text-xs text-slate-600 flex items-start gap-2">
                            <span className="text-green-500 mt-1">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
