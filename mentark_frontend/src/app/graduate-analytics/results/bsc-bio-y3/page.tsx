"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  Brain,
  Target,
  TrendingUp,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Briefcase,
  MapPin,
  DollarSign,
  Compass,
  Clock,
  BarChart3,
  Zap,
} from "lucide-react";
import { BScBioY3Analytics } from "@/lib/analytics/bsc-bio-y3-analytics";
import { BScBioY3AIDescriptions } from "@/lib/ai/bscBioY3AILanguageLayer";
import { GaugeChart } from "@/components/charts";

// =====================================================
// STRUCTURED DESCRIPTION COMPONENT
// =====================================================

interface StructuredDescriptionDisplayProps {
  structured: {
    what_this_means: string[];
    who_typically_shows_this: string[];
    what_it_typically_indicates: string[];
    what_to_be_mindful_of: string[];
    how_it_can_evolve: string[];
  };
  textColor?: string;
  bulletColor?: string;
  compact?: boolean;
}

function StructuredDescriptionDisplay({
  structured,
  textColor = "text-slate-700",
  bulletColor = "text-[var(--color-electric)]",
  compact = false,
}: StructuredDescriptionDisplayProps) {
  const sections = [
    { title: "What This Means", items: structured.what_this_means },
    { title: "Who Typically Shows This", items: structured.who_typically_shows_this },
    { title: "What It Typically Indicates", items: structured.what_it_typically_indicates },
    { title: "What to Be Mindful Of", items: structured.what_to_be_mindful_of },
    { title: "How It Can Evolve", items: structured.how_it_can_evolve },
  ];

  return (
    <div className={`space-y-4 ${compact ? "text-sm" : ""}`}>
      {sections.map((section, idx) => (
        <div key={idx} className="space-y-2">
          <h4 className={`font-semibold ${textColor} ${compact ? "text-sm" : "text-base"}`}>
            {section.title}
          </h4>
          <ul className="space-y-1.5">
            {section.items.map((item, itemIdx) => (
              <li key={itemIdx} className="flex items-start gap-2">
                <span className={`${bulletColor} mt-1.5 flex-shrink-0`}>•</span>
                <span className={textColor}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

// =====================================================
// ANALYTICS CARD COMPONENT
// =====================================================

interface AnalyticsCardProps {
  title: string;
  icon: React.ReactNode;
  score: number;
  band: string;
  summary: string;
  structured: any;
  color: string;
  bgGradient: string;
}

function AnalyticsCard({
  title,
  icon,
  score,
  band,
  summary,
  structured,
  color,
  bgGradient,
}: AnalyticsCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl ${bgGradient} p-6 shadow-lg border border-white/20`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${color} bg-white/20`}>
            {icon}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="text-white/80 text-sm">{band}</p>
          </div>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-white/80 hover:text-white transition-colors"
        >
          {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
      </div>

      <div className="mb-4">
        <GaugeChart value={score} height={120} />
      </div>

      <p className="text-white/90 mb-4 text-sm leading-relaxed">{summary}</p>

      {expanded && structured && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-4 pt-4 border-t border-white/20"
        >
          <div className="bg-white/10 rounded-lg p-4">
            <StructuredDescriptionDisplay
              structured={structured}
              textColor="text-white"
              bulletColor="text-yellow-300"
            />
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

// =====================================================
// MAIN RESULTS PAGE
// =====================================================

export default function BScBioY3ResultsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [analytics, setAnalytics] = useState<BScBioY3Analytics | null>(null);
  const [aiDescriptions, setAiDescriptions] = useState<BScBioY3AIDescriptions | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const userId = searchParams.get("user_id") || sessionStorage.getItem("user_id");
        
        if (!userId) {
          setError("User ID not found. Please complete the assessment first.");
          setLoading(false);
          return;
        }

        const response = await fetch(
          `/api/analytics/bsc-bio?user_id=${userId}&academic_year=3`
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch analytics: ${response.statusText}`);
        }

        const data = await response.json();
        
        if (data.success && data.data) {
          setAnalytics(data.data.analytics);
          // Extract AI descriptions directly
          setAiDescriptions(data.data.ai_descriptions || null);
        } else {
          throw new Error(data.error || "Failed to load analytics");
        }
      } catch (err) {
        console.error("Error fetching analytics:", err);
        setError(err instanceof Error ? err.message : "Failed to load analytics");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [searchParams]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[var(--color-electric)] mx-auto mb-4"></div>
          <p className="text-slate-600 text-lg">Loading your insights...</p>
        </div>
      </div>
    );
  }

  if (error || !analytics) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-6 text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Error Loading Results</h2>
          <p className="text-slate-600 mb-6">{error || "Analytics data not available"}</p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-6 py-2 bg-[var(--color-electric)] text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            Return to Questions
          </button>
        </div>
      </div>
    );
  }

  const { indices, primary_analytics, enhanced_analytics } = analytics;
  const descriptions = aiDescriptions;

  const analyticsCards = [
    {
      key: "specialization_clarity",
      title: "Specialization Clarity",
      icon: <Target className="w-5 h-5" />,
      score: indices.specialization_clarity_score,
      band: indices.specialization_clarity_band,
      summary: descriptions?.specialization_clarity?.summary || primary_analytics.specialization_clarity.description,
      structured: descriptions?.specialization_clarity?.structured,
      color: "text-blue-500",
      bgGradient: "bg-gradient-to-br from-blue-500 to-blue-600",
    },
    {
      key: "competitive_exam_readiness",
      title: "Competitive Exam Readiness",
      icon: <BookOpen className="w-5 h-5" />,
      score: indices.competitive_readiness_score,
      band: indices.competitive_readiness_band,
      summary: descriptions?.competitive_exam_readiness?.summary || primary_analytics.competitive_exam_readiness.description,
      structured: descriptions?.competitive_exam_readiness?.structured,
      color: "text-purple-500",
      bgGradient: "bg-gradient-to-br from-purple-500 to-purple-600",
    },
    {
      key: "financial_reality",
      title: "Financial Reality",
      icon: <DollarSign className="w-5 h-5" />,
      score: indices.financial_feasibility_score,
      band: indices.financial_feasibility_band,
      summary: descriptions?.financial_reality?.summary || primary_analytics.financial_reality.description,
      structured: descriptions?.financial_reality?.structured,
      color: "text-green-500",
      bgGradient: "bg-gradient-to-br from-green-500 to-green-600",
    },
    {
      key: "career_commitment",
      title: "Career Commitment",
      icon: <Briefcase className="w-5 h-5" />,
      score: indices.career_commitment_score,
      band: indices.career_commitment_band,
      summary: descriptions?.career_commitment?.summary || primary_analytics.career_commitment.description,
      structured: descriptions?.career_commitment?.structured,
      color: "text-orange-500",
      bgGradient: "bg-gradient-to-br from-orange-500 to-orange-600",
    },
    {
      key: "application_readiness",
      title: "Application Readiness",
      icon: <Zap className="w-5 h-5" />,
      score: indices.application_readiness_score,
      band: indices.application_readiness_band,
      summary: descriptions?.application_readiness?.summary || primary_analytics.application_readiness.description,
      structured: descriptions?.application_readiness?.structured,
      color: "text-cyan-500",
      bgGradient: "bg-gradient-to-br from-cyan-500 to-cyan-600",
    },
    {
      key: "research_vs_industry_clarity",
      title: "Research vs Industry Clarity",
      icon: <Compass className="w-5 h-5" />,
      score: indices.research_vs_industry_clarity_score,
      band: indices.research_vs_industry_band,
      summary: descriptions?.research_vs_industry_clarity?.summary || primary_analytics.research_vs_industry_clarity.description,
      structured: descriptions?.research_vs_industry_clarity?.structured,
      color: "text-indigo-500",
      bgGradient: "bg-gradient-to-br from-indigo-500 to-indigo-600",
    },
    {
      key: "geographic_mobility",
      title: "Geographic Mobility",
      icon: <MapPin className="w-5 h-5" />,
      score: indices.geographic_flexibility_score,
      band: "flexible",
      summary: descriptions?.geographic_mobility?.summary || primary_analytics.geographic_mobility.description,
      structured: descriptions?.geographic_mobility?.structured,
      color: "text-pink-500",
      bgGradient: "bg-gradient-to-br from-pink-500 to-pink-600",
    },
    {
      key: "decision_anxiety",
      title: "Decision Anxiety",
      icon: <Brain className="w-5 h-5" />,
      score: indices.decision_confidence_score,
      band: indices.decision_confidence_band,
      summary: descriptions?.decision_anxiety?.summary || primary_analytics.decision_anxiety.description,
      structured: descriptions?.decision_anxiety?.structured,
      color: "text-red-500",
      bgGradient: "bg-gradient-to-br from-red-500 to-red-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push("/graduate-analytics/questions")}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-slate-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-slate-800">
                  B.Sc Biotechnology Year 3 Analytics
                </h1>
                <p className="text-slate-600 text-sm">Decision Clarity & Commitment</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Primary Analytics Cards */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-[var(--color-electric)]" />
            Your Analytics Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {analyticsCards.map((card) => {
              const { key: cardKey, ...cardProps } = card;
              return <AnalyticsCard key={cardKey} {...cardProps} />;
            })}
          </div>
        </div>

        {/* Enhanced Analytics Sections */}
        <div className="space-y-6">
          {/* Specialization Roadmap */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <Compass className="w-6 h-6 text-[var(--color-electric)]" />
                Specialization Roadmap
              </h3>
              <button
                onClick={() => setExpandedSection(expandedSection === "roadmap" ? null : "roadmap")}
                className="text-slate-600 hover:text-slate-800"
              >
                {expandedSection === "roadmap" ? <ChevronUp /> : <ChevronDown />}
              </button>
            </div>
            {expandedSection === "roadmap" && (
              <div className="space-y-4 mt-4">
                {Object.entries(enhanced_analytics.specialization_roadmap).map(([key, items]) => (
                  <div key={key} className="bg-slate-50 rounded-lg p-4">
                    <h4 className="font-semibold text-slate-800 mb-2 capitalize">
                      {key.replace("if_", "").replace(/_/g, " ")}
                    </h4>
                    <ul className="space-y-1">
                      {items.map((item, idx) => (
                        <li key={idx} className="text-slate-600 flex items-start gap-2">
                          <span className="text-[var(--color-electric)] mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Exam Preparation Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <Clock className="w-6 h-6 text-[var(--color-electric)]" />
                Exam Preparation Timeline
              </h3>
              <button
                onClick={() => setExpandedSection(expandedSection === "timeline" ? null : "timeline")}
                className="text-slate-600 hover:text-slate-800"
              >
                {expandedSection === "timeline" ? <ChevronUp /> : <ChevronDown />}
              </button>
            </div>
            {expandedSection === "timeline" && (
              <div className="space-y-4 mt-4">
                <div className="bg-slate-50 rounded-lg p-4">
                  <h4 className="font-semibold text-slate-800 mb-2">GATE Biotechnology</h4>
                  <p className="text-slate-600 mb-2">Timeline: {enhanced_analytics.exam_preparation_timeline.for_gate.timeline}</p>
                  <div className="flex flex-wrap gap-2">
                    {enhanced_analytics.exam_preparation_timeline.for_gate.topics.map((topic, idx) => (
                      <span key={idx} className="px-3 py-1 bg-[var(--color-electric)]/10 text-[var(--color-electric)] rounded-full text-sm">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-slate-50 rounded-lg p-4">
                  <h4 className="font-semibold text-slate-800 mb-2">CSIR-NET Life Sciences</h4>
                  <p className="text-slate-600 mb-2">Timeline: {enhanced_analytics.exam_preparation_timeline.for_csir_net.timeline}</p>
                  <div className="flex flex-wrap gap-2">
                    {enhanced_analytics.exam_preparation_timeline.for_csir_net.topics.map((topic, idx) => (
                      <span key={idx} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Risk Mitigation Plan */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-orange-500" />
                Risk Mitigation Plan
              </h3>
              <button
                onClick={() => setExpandedSection(expandedSection === "risks" ? null : "risks")}
                className="text-slate-600 hover:text-slate-800"
              >
                {expandedSection === "risks" ? <ChevronUp /> : <ChevronDown />}
              </button>
            </div>
            {expandedSection === "risks" && (
              <div className="space-y-4 mt-4">
                <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                  <h4 className="font-semibold text-slate-800 mb-2">Risk: No Top Program</h4>
                  <p className="text-slate-600">{enhanced_analytics.risk_mitigation_plan.risk_no_top_program}</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                  <h4 className="font-semibold text-slate-800 mb-2">Risk: PhD Struggles</h4>
                  <p className="text-slate-600">{enhanced_analytics.risk_mitigation_plan.risk_phd_struggles}</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                  <h4 className="font-semibold text-slate-800 mb-2">Risk: No Jobs</h4>
                  <p className="text-slate-600">{enhanced_analytics.risk_mitigation_plan.risk_no_jobs}</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <h4 className="font-semibold text-slate-800 mb-2">Backup Plans</h4>
                  <ul className="space-y-1">
                    {enhanced_analytics.risk_mitigation_plan.backup_plans.map((plan, idx) => (
                      <li key={idx} className="text-slate-600 flex items-start gap-2">
                        <span className="text-blue-500 mt-1">•</span>
                        <span>{plan}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </motion.div>

          {/* Career Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <Target className="w-6 h-6 text-[var(--color-electric)]" />
                Career Recommendations
              </h3>
              <button
                onClick={() => setExpandedSection(expandedSection === "careers" ? null : "careers")}
                className="text-slate-600 hover:text-slate-800"
              >
                {expandedSection === "careers" ? <ChevronUp /> : <ChevronDown />}
              </button>
            </div>
            {expandedSection === "careers" && (
              <div className="space-y-4 mt-4">
                {enhanced_analytics.career_recommendations.map((rec, idx) => (
                  <div key={idx} className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-slate-800">{rec.path}</h4>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-slate-600">Score: {rec.overall_score}%</span>
                        <BarChart3 className="w-4 h-4 text-slate-600" />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-3">
                      <div>
                        <p className="text-xs text-slate-500">Alignment</p>
                        <p className="text-sm font-semibold text-slate-800">{rec.alignment_score}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Feasibility</p>
                        <p className="text-sm font-semibold text-slate-800">{rec.feasibility_score}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Financial</p>
                        <p className="text-sm font-semibold text-slate-800">{rec.financial_feasibility}%</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs font-semibold text-slate-700 mb-1">Strengths:</p>
                        <ul className="space-y-1">
                          {rec.rationale.strengths.map((strength, sIdx) => (
                            <li key={sIdx} className="text-sm text-slate-600 flex items-start gap-2">
                              <CheckCircle2 className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                              <span>{strength}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-700 mb-1">Considerations:</p>
                        <ul className="space-y-1">
                          {rec.rationale.considerations.map((consideration, cIdx) => (
                            <li key={cIdx} className="text-sm text-slate-600 flex items-start gap-2">
                              <AlertCircle className="w-3 h-3 text-orange-500 mt-0.5 flex-shrink-0" />
                              <span>{consideration}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Focus Areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 border border-slate-200"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <Lightbulb className="w-6 h-6 text-[var(--color-electric)]" />
                Focus Areas
              </h3>
              <button
                onClick={() => setExpandedSection(expandedSection === "focus" ? null : "focus")}
                className="text-slate-600 hover:text-slate-800"
              >
                {expandedSection === "focus" ? <ChevronUp /> : <ChevronDown />}
              </button>
            </div>
            {expandedSection === "focus" && (
              <div className="space-y-4 mt-4">
                {enhanced_analytics.focus_areas.map((area, idx) => (
                  <div key={idx} className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-slate-800">{area.area}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        area.priority === 'high' ? 'bg-red-100 text-red-700' :
                        area.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {area.priority.toUpperCase()} PRIORITY
                      </span>
                    </div>
                    <p className="text-slate-600 text-sm mb-3">{area.rationale}</p>
                    <div>
                      <p className="text-xs font-semibold text-slate-700 mb-2">Action Items:</p>
                      <ul className="space-y-1">
                        {area.action_items.map((item, itemIdx) => (
                          <li key={itemIdx} className="text-sm text-slate-600 flex items-start gap-2">
                            <span className="text-[var(--color-electric)] mt-1">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}


