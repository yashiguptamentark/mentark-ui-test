"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Brain,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  ExternalLink,
  GraduationCap,
  Heart,
  Lightbulb,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { AnalyticsBarChart, AnalyticsRadarChart } from "@/components/charts";
import { BAPsychY3Analytics, BAPsychY3CategoryId, BAPsychY3CategoryResult } from "@/lib/analytics/ba-psychology-y3/types";
import { BAPsychY3AIDescriptions, StructuredDescription } from "@/lib/ai/baPsychY3AILanguageLayer";
import { BACareerStimulationCTA } from "@/components/career-stimulation/BACareerStimulationCTA";

interface StructuredDescriptionDisplayProps {
  structured: StructuredDescription;
}

function StructuredDescriptionDisplay({ structured }: StructuredDescriptionDisplayProps) {
  const sections = [
    { key: "what_this_means", label: "What This Means", icon: "💡" },
    { key: "who_typically_shows_this", label: "Who Typically Shows This", icon: "👥" },
    { key: "what_it_typically_indicates", label: "What It Typically Indicates", icon: "📊" },
    { key: "what_to_be_mindful_of", label: "What to Be Mindful Of", icon: "⚠️" },
    { key: "how_it_can_evolve", label: "How It Can Evolve", icon: "🔄" },
  ] as const;

  return (
    <div className="space-y-4">
      {sections.map((section, idx) => {
        const items = structured[section.key];
        if (!items || items.length === 0) return null;
        return (
          <motion.div
            key={section.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-4 border border-slate-200"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{section.icon}</span>
              <h5 className="font-semibold text-slate-900 text-sm">{section.label}</h5>
            </div>
            <ul className="space-y-1.5">
              {items.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-slate-600 mt-1.5 text-xs">•</span>
                  <span className="text-slate-700 text-sm leading-relaxed flex-1">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        );
      })}
    </div>
  );
}

interface CategoryCardProps {
  category: BAPsychY3CategoryResult;
  rank: number;
  aiInsight?: string;
  onClick: () => void;
}

function CategoryCard({ category, rank, aiInsight, onClick }: CategoryCardProps) {
  const getCategoryIcon = (id: BAPsychY3CategoryId) => {
    switch (id) {
      case "clinical_psychology":
        return <Brain className="h-5 w-5" />;
      case "io_psychology":
        return <Briefcase className="h-5 w-5" />;
      case "counseling_psychology":
        return <Heart className="h-5 w-5" />;
      case "research_academia":
        return <GraduationCap className="h-5 w-5" />;
      default:
        return <Compass className="h-5 w-5" />;
    }
  };

  const getAlignmentColor = (alignment: string) => {
    switch (alignment) {
      case "strong":
        return "bg-green-100 text-green-700 border-green-200";
      case "moderate":
        return "bg-amber-100 text-amber-700 border-amber-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.08 }}
      className={`bg-white rounded-xl p-6 shadow-lg border-2 cursor-pointer hover:shadow-xl transition-all group ${
        category.blocked ? "border-red-200" : "border-slate-200 hover:border-indigo-300"
      }`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`p-2 rounded-xl text-white ${
              category.blocked ? "bg-red-400" : "bg-gradient-to-r from-indigo-600 to-violet-600"
            }`}
          >
            {getCategoryIcon(category.category_id)}
          </div>
          <div>
            <h3 className="font-bold text-slate-900">{category.label}</h3>
            <p className="text-sm text-slate-500">{category.one_liner}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-indigo-600">{category.score}%</div>
          <span className={`text-xs px-2 py-1 rounded-full border ${getAlignmentColor(category.alignment)}`}>
            {category.alignment}
          </span>
        </div>
      </div>

      {category.blocked && category.blocker_reasons.length > 0 && (
        <div className="mb-4 p-3 bg-red-50 rounded-lg border border-red-200">
          <div className="flex items-center gap-2 text-red-700 mb-2">
            <AlertTriangle className="h-4 w-4" />
            <span className="font-semibold text-sm">Execution Blockers</span>
          </div>
          <ul className="space-y-1">
            {category.blocker_reasons.map((reason, idx) => (
              <li key={idx} className="text-sm text-red-600 flex items-start gap-2">
                <span>•</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {aiInsight && (
        <div className="mb-4 p-3 bg-indigo-50 rounded-lg border border-indigo-200">
          <div className="flex items-center gap-2 text-indigo-700 mb-1">
            <Sparkles className="h-4 w-4" />
            <span className="font-semibold text-sm">Year 3 AI Insight</span>
          </div>
          <p className="text-sm text-indigo-700">{aiInsight}</p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div>
          <h4 className="font-semibold text-slate-900 text-sm mb-2 flex items-center gap-2">
            <Target className="h-4 w-4 text-indigo-600" />
            Next 6 Months
          </h4>
          <ul className="space-y-1">
            {category.next_6_months_actions.slice(0, 3).map((item, idx) => (
              <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                <span className="text-indigo-500">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 text-sm mb-2 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-amber-600" />
            Watch Outs
          </h4>
          <ul className="space-y-1">
            {category.what_to_watch.slice(0, 3).map((item, idx) => (
              <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                <span className="text-amber-600">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
        <span className="text-sm text-slate-500">View decision + portfolio plan</span>
        <ArrowRight className="h-5 w-5 text-indigo-600 group-hover:translate-x-1 transition-transform" />
      </div>
    </motion.div>
  );
}

export default function BAPsychY3ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BAPsychY3Analytics;
    ai_descriptions?: BAPsychY3AIDescriptions | null;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const stored = sessionStorage.getItem("ba-psychology-y3-analytics");
        if (stored) {
          setAnalyticsData(JSON.parse(stored));
          setLoading(false);
          // Get userId for CTA
          const storedUserId = sessionStorage.getItem("career-simulation-user-id");
          if (storedUserId) setUserId(storedUserId);
          return;
        }

        const storedUserId = sessionStorage.getItem("career-simulation-user-id");
        if (!storedUserId) {
          setError("Missing user ID. Please start from the beginning.");
          setLoading(false);
          return;
        }
        
        setUserId(storedUserId);

        const response = await fetch(`/api/analytics/ba-psychology-y3?user_id=${storedUserId}`);
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to fetch analytics");
        }

        const data = await response.json();
        sessionStorage.setItem("ba-psychology-y3-analytics", JSON.stringify(data));
        setAnalyticsData(data);
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load analytics");
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4" />
          <p className="text-slate-600">Loading your Year 3 analytics...</p>
        </div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <p className="text-slate-600 mb-4">{error || "Failed to load analytics"}</p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:shadow-lg transition"
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  const { analytics, ai_descriptions } = analyticsData;
  const { indices, categories, decision_support, transition_readiness, action_plan, parent_conversation_points } = analytics;

  const indicesData = [
    { subject: "Clinical", value: indices.clinical_orientation },
    { subject: "I/O", value: indices.organizational_orientation },
    { subject: "Counseling", value: indices.counseling_orientation },
    { subject: "Research", value: indices.research_orientation },
    { subject: "Portfolio", value: indices.portfolio_strength },
    { subject: "Admissions", value: indices.admissions_readiness },
    { subject: "Transition", value: indices.transition_readiness },
    { subject: "Clarity", value: indices.clarity_development },
  ];

  const categoryBarData = categories.map((c) => ({ name: c.label, value: c.score }));

  const handleCategoryClick = (categoryId: BAPsychY3CategoryId) => {
    sessionStorage.setItem("ba-psychology-y3-analytics", JSON.stringify(analyticsData));
    router.push(`/graduate-analytics/ba-psychology-y3/simulation?category=${categoryId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50">
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => router.push("/graduate-analytics/questions")} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <ArrowLeft className="h-5 w-5 text-slate-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">BA Psychology</h1>
                <p className="text-sm text-slate-600">Year 3 — Decision Support & Transition Readiness</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="h-6 w-6 text-indigo-600" />
              <span className="font-semibold text-indigo-700">Execution Mode</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <Building2 className="h-8 w-8" />
              <span className="text-2xl font-bold">{indices.transition_readiness}%</span>
            </div>
            <h3 className="font-semibold mb-1">Transition Readiness</h3>
            <p className="text-sm text-indigo-100">{transition_readiness.readiness_band} ({transition_readiness.readiness_score}%)</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-gradient-to-br from-blue-600 to-cyan-700 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <Target className="h-8 w-8" />
              <span className="text-2xl font-bold">{indices.admissions_readiness}%</span>
            </div>
            <h3 className="font-semibold mb-1">Admissions Readiness</h3>
            <p className="text-sm text-blue-100">exam + timeline discipline</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-gradient-to-br from-emerald-600 to-green-700 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="h-8 w-8" />
              <span className="text-2xl font-bold">{indices.portfolio_strength}%</span>
            </div>
            <h3 className="font-semibold mb-1">Portfolio Strength</h3>
            <p className="text-sm text-emerald-100">evidence of work</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <Lightbulb className="h-8 w-8" />
              <span className="text-2xl font-bold capitalize">{decision_support.decision_readiness}</span>
            </div>
            <h3 className="font-semibold mb-1">Decision Readiness</h3>
            <p className="text-sm text-amber-100">primary + backup plan</p>
          </motion.div>
        </div>

        {/* AI blocks */}
        {ai_descriptions?.decisionSupport && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="h-5 w-5 text-indigo-600" />
              <h3 className="text-lg font-bold text-slate-900">AI Decision Support</h3>
            </div>
            <StructuredDescriptionDisplay structured={ai_descriptions.decisionSupport} />
          </motion.div>
        )}

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <BarChart3 className="h-5 w-5 text-indigo-600" />
              <h3 className="text-lg font-bold text-slate-900">Year 3 Readiness Profile</h3>
            </div>
            <div className="h-80">
              <AnalyticsRadarChart data={indicesData} />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <Target className="h-5 w-5 text-indigo-600" />
              <h3 className="text-lg font-bold text-slate-900">Career Path Fit Scores</h3>
            </div>
            <div className="h-80">
              <AnalyticsBarChart data={categoryBarData} />
            </div>
          </motion.div>
        </div>

        {/* Action plan (3/6/12 months) */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-xl p-6 mb-8 border border-indigo-200">
          <div className="flex items-center gap-3 mb-4">
            <Building2 className="h-5 w-5 text-indigo-600" />
            <h3 className="text-lg font-bold text-slate-900">Execution Plan</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-indigo-100 p-4">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Next 3 Months</h4>
              <ul className="space-y-2">
                {transition_readiness.next_3_months.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl border border-indigo-100 p-4">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Next 6 Months</h4>
              <ul className="space-y-2">
                {transition_readiness.next_6_months.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl border border-indigo-100 p-4">
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Next 12 Months</h4>
              <ul className="space-y-2">
                {transition_readiness.next_12_months.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Parent conversation */}
        {parent_conversation_points?.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 mb-8 border border-violet-200">
            <div className="flex items-center gap-3 mb-4">
              <Users className="h-5 w-5 text-violet-600" />
              <h3 className="text-lg font-bold text-slate-900">Parent Conversation Points (Year 3)</h3>
            </div>
            <ul className="space-y-3">
              {parent_conversation_points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-violet-100">
                  <span className="text-violet-600 mt-0.5">•</span>
                  <span className="text-slate-700 text-sm">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Categories */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Compass className="h-6 w-6 text-indigo-600" />
            <h2 className="text-xl font-bold text-slate-900">Paths (Decision + Portfolio View)</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((category, idx) => (
              <CategoryCard
                key={category.category_id}
                category={category}
                rank={idx}
                aiInsight={ai_descriptions?.categoryInsights?.[category.category_id]}
                onClick={() => handleCategoryClick(category.category_id)}
              />
            ))}
          </div>
        </motion.div>

        {/* Resource searches */}
        {ai_descriptions?.resourceSearches?.length ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Search className="h-5 w-5 text-indigo-600" />
              <h3 className="text-lg font-bold text-slate-900">Suggested Searches</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {ai_descriptions.resourceSearches.map((q, idx) => (
                <a
                  key={idx}
                  href={`https://www.google.com/search?q=${encodeURIComponent(q)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-indigo-100 text-slate-700 hover:text-indigo-700 rounded-lg text-sm transition"
                >
                  <span>{q}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </motion.div>
        ) : null}

        {/* Career Stimulation CTA */}
        {userId && (
          <BACareerStimulationCTA
            userId={userId}
            year={3}
            stream="psychology"
          />
        )}
      </div>
    </div>
  );
}



