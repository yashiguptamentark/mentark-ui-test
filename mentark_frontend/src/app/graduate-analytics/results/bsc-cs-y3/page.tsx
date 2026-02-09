"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Target,
  Briefcase,
  DollarSign,
  Award,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Code,
  FileText,
  Users,
  MapPin,
  Lightbulb,
  Clock,
  Heart,
  Brain,
  Zap,
} from "lucide-react";
import { BScCsY3Analytics } from "@/lib/analytics/bsc-cs-y3-analytics";
import { GaugeChart } from "@/components/charts";
import { CsCareerStimulationCTA } from "@/components/career-stimulation/CsCareerStimulationCTA";
import { transformCsY3Analytics } from "@/lib/career-stimulation/bscCsAnalyticsTransformer";
import { hasCsCareerStimulationTemplates } from "@/lib/career-stimulation/csContent";

export default function BScCsY3ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BScCsY3Analytics;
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
          <p className="text-slate-600 font-medium">Analyzing your Year 3 Computer Science profile...</p>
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
      title: "Placement Readiness",
      icon: Target,
      color: "blue",
      gradient: "from-blue-500 to-indigo-600",
      value: primary_analytics.placement_readiness.score,
      band: primary_analytics.placement_readiness.band,
      description: primary_analytics.placement_readiness.description,
    },
    {
      title: "Interview Performance",
      icon: CheckCircle,
      color: "green",
      gradient: "from-green-500 to-emerald-600",
      value: primary_analytics.interview_performance.score,
      band: primary_analytics.interview_performance.band,
      description: primary_analytics.interview_performance.description,
    },
    {
      title: "Job Search Strategy",
      icon: Briefcase,
      color: "purple",
      gradient: "from-purple-500 to-pink-600",
      value: primary_analytics.job_search_strategy.score,
      band: primary_analytics.job_search_strategy.band,
      description: primary_analytics.job_search_strategy.description,
    },
    {
      title: "Offer Evaluation",
      icon: Award,
      color: "orange",
      gradient: "from-orange-500 to-red-600",
      value: primary_analytics.offer_evaluation.readiness,
      band: primary_analytics.offer_evaluation.band,
      description: primary_analytics.offer_evaluation.description,
    },
    {
      title: "Financial Decision",
      icon: DollarSign,
      color: "yellow",
      gradient: "from-yellow-500 to-amber-600",
      value: primary_analytics.financial_decision.clarity,
      band: primary_analytics.financial_decision.band,
      description: primary_analytics.financial_decision.description,
    },
    {
      title: "Career Commitment",
      icon: Heart,
      color: "pink",
      gradient: "from-pink-500 to-rose-600",
      value: primary_analytics.career_commitment.score,
      band: primary_analytics.career_commitment.band,
      description: primary_analytics.career_commitment.description,
    },
    {
      title: "Specialization Finalization",
      icon: Brain,
      color: "indigo",
      gradient: "from-indigo-500 to-purple-600",
      value: primary_analytics.specialization_finalization.score,
      band: primary_analytics.specialization_finalization.band,
      description: primary_analytics.specialization_finalization.description,
    },
    {
      title: "Decision Anxiety",
      icon: AlertCircle,
      color: "red",
      gradient: "from-red-500 to-orange-600",
      value: indices.decision_anxiety_index,
      band: indices.decision_anxiety_band,
      description: primary_analytics.decision_anxiety.description,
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
              <h1 className="text-xl font-bold text-slate-800">B.Sc Computer Science Year 3 Analytics</h1>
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
              <h2 className="text-3xl font-bold mb-2">Your Year 3 CS Profile</h2>
              <p className="text-blue-100 text-lg max-w-2xl">
                Final year! This analysis looks at your placement readiness, interview performance,
                job search strategy, and final career decisions.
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
              card.band === "ready" || card.band === "excellent" || card.band === "strategic" || card.band === "prepared" || card.band === "clear" || card.band === "very-committed" || card.band === "finalized" || card.band === "low"
                ? "text-green-700 bg-green-100"
                : card.band === "almost-ready" || card.band === "good" || card.band === "moderate" || card.band === "developing" || card.band === "committed" || card.band === "almost-finalized" || card.band === "moderate"
                  ? "text-yellow-700 bg-yellow-100"
                  : card.band === "getting-ready" || card.band === "average" || card.band === "basic" || card.band === "unprepared" || card.band === "uncertain" || card.band === "exploring" || card.band === "developing" || card.band === "high"
                    ? "text-orange-700 bg-orange-100"
                    : "text-red-700 bg-red-100";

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
                    </div>
                  </div>
                </div>

                {/* Score Gauge */}
                {card.value > 0 && (
                  <div className="mb-4">
                    <GaugeChart
                      value={card.value}
                      color={
                        card.band === "ready" || card.band === "excellent" || card.band === "strategic" || card.band === "prepared" || card.band === "clear" || card.band === "very-committed" || card.band === "finalized" || card.band === "low"
                          ? "#10b981"
                          : card.band === "almost-ready" || card.band === "good" || card.band === "moderate" || card.band === "developing" || card.band === "committed" || card.band === "almost-finalized" || card.band === "moderate"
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

          {/* Placement Timeline */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <Clock className="text-blue-500" size={20} />
              Placement Timeline
            </h4>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-slate-600 space-y-2">
                    <div>
                      <span className="font-medium text-slate-700">Coding Prep: </span>
                      {enhanced_analytics.placement_timeline.coding_prep_status}
                    </div>
                    <div>
                      <span className="font-medium text-slate-700">System Design: </span>
                      {enhanced_analytics.placement_timeline.system_design_status}
                    </div>
                    <div>
                      <span className="font-medium text-slate-700">Interview Practice: </span>
                      {enhanced_analytics.placement_timeline.interview_practice_status}
                    </div>
                    <div>
                      <span className="font-medium text-slate-700">Portfolio Building: </span>
                      {enhanced_analytics.placement_timeline.portfolio_building_status}
                    </div>
                  </div>
                </div>
                <div className="bg-white/60 rounded-lg p-4">
                  <div className="text-sm font-medium text-blue-800 mb-2">Timeline Recommendation</div>
                  <div className="text-sm text-slate-600">{enhanced_analytics.placement_timeline.timeline_recommendation}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interview Improvement Plan */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <Target className="text-green-500" size={20} />
              Interview Improvement Plan
            </h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                  <Code size={18} />
                  Coding Improvements
                </h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.interview_improvement_plan.coding_improvements.slice(0, 4).map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <h5 className="font-semibold text-purple-800 mb-2 flex items-center gap-2">
                  <Users size={18} />
                  Behavioral Improvements
                </h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.interview_improvement_plan.behavioral_improvements.slice(0, 4).map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                  <Zap size={18} />
                  System Design Improvements
                </h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.interview_improvement_plan.system_design_improvements.slice(0, 4).map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
            {enhanced_analytics.interview_improvement_plan.mock_interview_recommendation && (
              <div className="mt-4 bg-indigo-50 rounded-lg p-4">
                <div className="text-sm font-medium text-indigo-800 mb-1">Mock Interview Recommendation</div>
                <div className="text-sm text-slate-600">{enhanced_analytics.interview_improvement_plan.mock_interview_recommendation}</div>
              </div>
            )}
          </div>

          {/* Job Search Action Plan */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <Briefcase className="text-purple-500" size={20} />
              Job Search Action Plan
            </h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-semibold text-blue-800 mb-2">Target Companies</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.job_search_action_plan.target_companies.slice(0, 5).map((company, idx) => (
                    <li key={idx}>• {company}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-semibold text-green-800 mb-2">Application Strategy</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.job_search_action_plan.application_strategy.slice(0, 5).map((strategy, idx) => (
                    <li key={idx}>• {strategy}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <h5 className="font-semibold text-purple-800 mb-2">Networking Actions</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.job_search_action_plan.networking_actions.slice(0, 5).map((action, idx) => (
                    <li key={idx}>• {action}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <h5 className="font-semibold text-orange-800 mb-2">Resume Improvements</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.job_search_action_plan.resume_improvements.slice(0, 5).map((improvement, idx) => (
                    <li key={idx}>• {improvement}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Offer Evaluation Framework */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <Award className="text-orange-500" size={20} />
              Offer Evaluation Framework
            </h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-yellow-50 rounded-lg p-4">
                <h5 className="font-semibold text-yellow-800 mb-2">Salary Considerations</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.offer_evaluation_framework.salary_considerations.slice(0, 4).map((consideration, idx) => (
                    <li key={idx}>• {consideration}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-semibold text-blue-800 mb-2">Company Factors</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.offer_evaluation_framework.company_factors.slice(0, 4).map((factor, idx) => (
                    <li key={idx}>• {factor}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-semibold text-green-800 mb-2">Role Factors</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.offer_evaluation_framework.role_factors.slice(0, 4).map((factor, idx) => (
                    <li key={idx}>• {factor}</li>
                  ))}
                </ul>
              </div>
            </div>
            {enhanced_analytics.offer_evaluation_framework.decision_timeline && (
              <div className="mt-4 bg-indigo-50 rounded-lg p-4">
                <div className="text-sm font-medium text-indigo-800 mb-1">Decision Timeline</div>
                <div className="text-sm text-slate-600">{enhanced_analytics.offer_evaluation_framework.decision_timeline}</div>
              </div>
            )}
          </div>

          {/* Financial Planning */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <DollarSign className="text-yellow-500" size={20} />
              Financial Planning
            </h4>
            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg p-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-slate-600 space-y-3">
                    <div>
                      <div className="font-medium text-slate-700 mb-1">Salary Expectations Guidance</div>
                      <div>{enhanced_analytics.financial_planning.salary_expectations_guidance}</div>
                    </div>
                    <div>
                      <div className="font-medium text-slate-700 mb-1">Loan Repayment Planning</div>
                      <div>{enhanced_analytics.financial_planning.loan_repayment_planning}</div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-600 space-y-3">
                    <div>
                      <div className="font-medium text-slate-700 mb-1">Family Communication Guide</div>
                      <div>{enhanced_analytics.financial_planning.family_communication_guide}</div>
                    </div>
                    <div>
                      <div className="font-medium text-slate-700 mb-1">Negotiation Strategy</div>
                      <div>{enhanced_analytics.financial_planning.negotiation_strategy}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Career Path Recommendations */}
          <div className="mb-8">
            <h4 className="text-lg font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <TrendingUp className="text-pink-500" size={20} />
              Career Path Recommendations
            </h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <h5 className="font-semibold text-blue-800 mb-2">If Tech Committed</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.career_path_recommendations.if_tech_committed.slice(0, 5).map((rec, idx) => (
                    <li key={idx}>• {rec}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <h5 className="font-semibold text-purple-800 mb-2">If M.Tech Considering</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.career_path_recommendations.if_mtech_considering.slice(0, 5).map((rec, idx) => (
                    <li key={idx}>• {rec}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <h5 className="font-semibold text-green-800 mb-2">If Pivot Considering</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.career_path_recommendations.if_pivot_considering.slice(0, 5).map((rec, idx) => (
                    <li key={idx}>• {rec}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <h5 className="font-semibold text-orange-800 mb-2">If Uncertain</h5>
                <ul className="text-sm text-slate-600 space-y-1">
                  {enhanced_analytics.career_path_recommendations.if_uncertain.slice(0, 5).map((rec, idx) => (
                    <li key={idx}>• {rec}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Anxiety Management */}
          <div>
            <h4 className="text-lg font-semibold text-slate-700 mb-3 flex items-center gap-2">
              <Heart className="text-red-500" size={20} />
              Anxiety Management
            </h4>
            <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="text-sm text-slate-600 space-y-3">
                  <div>
                    <div className="font-medium text-slate-700 mb-1">Peer Comparison Strategy</div>
                    <div>{enhanced_analytics.anxiety_management.peer_comparison_strategy}</div>
                  </div>
                  <div>
                    <div className="font-medium text-slate-700 mb-1">Time Management</div>
                    <div>{enhanced_analytics.anxiety_management.time_management}</div>
                  </div>
                  <div>
                    <div className="font-medium text-slate-700 mb-1">Support System Building</div>
                    <div>{enhanced_analytics.anxiety_management.support_system_building}</div>
                  </div>
                </div>
                <div className="text-sm text-slate-600 space-y-3">
                  <div>
                    <div className="font-medium text-slate-700 mb-1">Goal Setting Guidance</div>
                    <div>{enhanced_analytics.anxiety_management.goal_setting_guidance}</div>
                  </div>
                  <div>
                    <div className="font-medium text-slate-700 mb-1">Decision Making Framework</div>
                    <div>{enhanced_analytics.anxiety_management.decision_making_framework}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Career Stimulation CTA - Only show if templates exist (Year 3) */}
        {userId && analyticsData && hasCsCareerStimulationTemplates(3) && (
          <div className="max-w-7xl mx-auto px-6 pb-12">
            <CsCareerStimulationCTA
              userId={userId}
              year={academicYear as 3}
              csAnalytics={analyticsData.analytics}
            />
          </div>
        )}
      </div>
    </div>
  );
}




