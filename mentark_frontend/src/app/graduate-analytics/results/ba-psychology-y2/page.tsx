"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Target,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  Users,
  Briefcase,
  BookOpen,
  Lightbulb,
  Compass,
  Heart,
  Zap,
  Brain,
  GraduationCap,
  Search,
  ExternalLink,
  Building,
  ClipboardCheck,
} from "lucide-react";
import { BAPsychY2Analytics, BAPsychY2CategoryId, BAPsychY2CategoryResult } from "@/lib/analytics/ba-psychology-y2/types";
import { BA_PSYCH_Y2_SIMULATIONS } from "@/lib/analytics/ba-psychology-y2/content";
import { BAPsychY2AIDescriptions, StructuredDescription } from "@/lib/ai/baPsychY2AILanguageLayer";
import { AnalyticsRadarChart, AnalyticsBarChart } from "@/components/charts";
import { BACareerStimulationCTA } from "@/components/career-stimulation/BACareerStimulationCTA";

// ============================================================================
// STRUCTURED DESCRIPTION COMPONENT
// ============================================================================

interface StructuredDescriptionDisplayProps {
  structured: StructuredDescription;
  textColor?: string;
  bulletColor?: string;
}

function StructuredDescriptionDisplay({
  structured,
  textColor = "text-slate-700",
  bulletColor = "text-slate-600",
}: StructuredDescriptionDisplayProps) {
  const sections = [
    { key: 'what_this_means', label: 'What This Means', icon: '💡' },
    { key: 'who_typically_shows_this', label: 'Who Typically Shows This', icon: '👥' },
    { key: 'what_it_typically_indicates', label: 'What It Typically Indicates', icon: '📊' },
    { key: 'what_to_be_mindful_of', label: 'What to Be Mindful Of', icon: '⚠️' },
    { key: 'how_it_can_evolve', label: 'How It Can Evolve', icon: '🔄' },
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
            transition={{ delay: idx * 0.1 }}
            className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-4 border border-slate-200"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{section.icon}</span>
              <h5 className="font-semibold text-slate-900 text-sm">{section.label}</h5>
            </div>
            <ul className="space-y-1.5">
              {items.map((item, itemIdx) => (
                <li key={itemIdx} className="flex items-start gap-2">
                  <span className={`${bulletColor} mt-1.5 text-xs`}>•</span>
                  <span className={`${textColor} text-sm leading-relaxed flex-1`}>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        );
      })}
    </div>
  );
}

// ============================================================================
// CATEGORY CARD COMPONENT
// ============================================================================

interface CategoryCardProps {
  category: BAPsychY2CategoryResult;
  rank: number;
  aiInsight?: string;
  onClick: () => void;
}

function CategoryCard({ category, rank, aiInsight, onClick }: CategoryCardProps) {
  const getCategoryIcon = (id: BAPsychY2CategoryId) => {
    switch (id) {
      case 'clinical_psychology': return <Brain className="h-5 w-5" />;
      case 'io_psychology': return <Briefcase className="h-5 w-5" />;
      case 'counseling_psychology': return <Heart className="h-5 w-5" />;
      case 'research_academia': return <GraduationCap className="h-5 w-5" />;
      default: return <Compass className="h-5 w-5" />;
    }
  };

  const getAlignmentColor = (alignment: string) => {
    switch (alignment) {
      case 'strong': return 'bg-green-100 text-green-700 border-green-200';
      case 'moderate': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.1 }}
      className={`
        bg-white rounded-xl p-6 shadow-lg border-2 cursor-pointer
        hover:shadow-xl transition-all group
        ${category.blocked ? 'border-red-200' : 'border-slate-200 hover:border-indigo-300'}
      `}
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`
            p-2 rounded-xl text-white
            ${category.blocked ? 'bg-red-400' : 'bg-gradient-to-r from-indigo-500 to-violet-500'}
          `}>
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

      {/* Blocker Warning */}
      {category.blocked && category.blocker_reasons.length > 0 && (
        <div className="mb-4 p-3 bg-red-50 rounded-lg border border-red-200">
          <div className="flex items-center gap-2 text-red-700 mb-2">
            <AlertTriangle className="h-4 w-4" />
            <span className="font-semibold text-sm">Potential Blockers</span>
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

      {/* AI Insight */}
      {aiInsight && (
        <div className="mb-4 p-3 bg-indigo-50 rounded-lg border border-indigo-200">
          <div className="flex items-center gap-2 text-indigo-700 mb-1">
            <Sparkles className="h-4 w-4" />
            <span className="font-semibold text-sm">Year 2 AI Insight</span>
          </div>
          <p className="text-sm text-indigo-700">{aiInsight}</p>
        </div>
      )}

      {/* Year 2 Milestones */}
      {category.year2_milestones.length > 0 && (
        <div className="mb-4">
          <h4 className="font-semibold text-slate-900 text-sm mb-2 flex items-center gap-2">
            <Target className="h-4 w-4 text-indigo-600" />
            Year 2 Milestones
          </h4>
          <ul className="space-y-1">
            {category.year2_milestones.slice(0, 3).map((item, idx) => (
              <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                <span className="text-indigo-500">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* CTA */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
        <span className="text-sm text-slate-500">Explore this path</span>
        <ArrowRight className="h-5 w-5 text-indigo-500 group-hover:translate-x-1 transition-transform" />
      </div>
    </motion.div>
  );
}

// ============================================================================
// MAIN PAGE
// ============================================================================

export default function BAPsychY2ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<{
    analytics: BAPsychY2Analytics;
    ai_descriptions?: BAPsychY2AIDescriptions | null;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const storedData = sessionStorage.getItem("ba-psychology-y2-analytics");
        if (storedData) {
          const data = JSON.parse(storedData);
          setAnalyticsData(data);
          setLoading(false);
          return;
        }

        const storedUserId = sessionStorage.getItem("career-simulation-user-id");
        if (!storedUserId) {
          setError("Missing user ID. Please start from the beginning.");
          setLoading(false);
          return;
        }
        
        setUserId(storedUserId);

        const response = await fetch(`/api/analytics/ba-psychology-y2?user_id=${storedUserId}`);
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to fetch analytics");
        }

        const data = await response.json();
        sessionStorage.setItem("ba-psychology-y2-analytics", JSON.stringify(data));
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
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-violet-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your Year 2 analytics...</p>
        </div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-violet-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <p className="text-slate-600 mb-4">{error || "Failed to load analytics"}</p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-6 py-3 bg-indigo-500 text-white rounded-xl font-medium hover:shadow-lg transition"
          >
            Back to Questions
          </button>
        </div>
      </div>
    );
  }

  const { analytics, ai_descriptions } = analyticsData;
  const { indices, categories, clarity_development, foundation_strength, path_narrowing, interest_discovery, parent_conversation_points, foundation_building_checklist, clarity_development_path } = analytics;

  // Prepare chart data
  const indicesData = [
    { subject: 'Clinical', value: indices.clinical_orientation },
    { subject: 'I/O', value: indices.organizational_orientation },
    { subject: 'Counseling', value: indices.counseling_orientation },
    { subject: 'Research', value: indices.research_orientation },
    { subject: 'Empathy', value: indices.empathy_quotient },
    { subject: 'Scientific', value: indices.scientific_mindset },
    { subject: 'People', value: indices.people_comfort },
    { subject: 'Commitment', value: indices.long_term_commitment },
  ];

  const categoryBarData = categories.map(c => ({
    name: c.label,
    value: c.score,
  }));

  const handleCategoryClick = (categoryId: BAPsychY2CategoryId) => {
    sessionStorage.setItem("ba-psychology-y2-analytics", JSON.stringify(analyticsData));
    router.push(`/graduate-analytics/ba-psychology-y2/simulation?category=${categoryId}`);
  };

  const getClarityColor = (level: string) => {
    switch (level) {
      case 'clear': return 'bg-green-100 text-green-700';
      case 'forming': return 'bg-blue-100 text-blue-700';
      case 'mixed': return 'bg-amber-100 text-amber-700';
      default: return 'bg-red-100 text-red-700';
    }
  };

  const getFoundationColor = (strength: string) => {
    switch (strength) {
      case 'strong': return 'bg-green-100 text-green-700';
      case 'building': return 'bg-blue-100 text-blue-700';
      case 'early': return 'bg-amber-100 text-amber-700';
      default: return 'bg-red-100 text-red-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-violet-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push("/graduate-analytics/questions")}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-slate-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">BA Psychology</h1>
                <p className="text-sm text-slate-600">Year 2 Analytics - Foundation Building</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Building className="h-6 w-6 text-indigo-500" />
              <span className="font-semibold text-indigo-600">Foundation Mode</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl p-6 text-white shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <Building className="h-8 w-8" />
              <span className="text-2xl font-bold">{indices.foundation_strength}%</span>
            </div>
            <h3 className="font-semibold mb-1">Foundation Strength</h3>
            <p className="text-sm text-indigo-100 capitalize">{foundation_strength.overall_strength}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl p-6 text-white shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <Lightbulb className="h-8 w-8" />
              <span className={`text-sm px-2 py-1 rounded-full ${getClarityColor(clarity_development.clarity_level)} font-medium`}>
                {clarity_development.clarity_level}
              </span>
            </div>
            <h3 className="font-semibold mb-1">Clarity Level</h3>
            <p className="text-sm text-blue-100 capitalize">{clarity_development.clarity_trajectory} trajectory</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl p-6 text-white shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <Target className="h-8 w-8" />
              <span className="text-2xl font-bold">{clarity_development.top_path_confidence}%</span>
            </div>
            <h3 className="font-semibold mb-1">Path Confidence</h3>
            <p className="text-sm text-green-100">{path_narrowing.primary_path.replace('_', ' ')}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl p-6 text-white shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="h-8 w-8" />
              <span className="text-2xl font-bold capitalize">{path_narrowing.narrowing_status}</span>
            </div>
            <h3 className="font-semibold mb-1">Narrowing Status</h3>
            <p className="text-sm text-amber-100">{clarity_development.decision_readiness}</p>
          </motion.div>
        </div>

        {/* AI Foundation Snapshot */}
        {ai_descriptions?.foundationSnapshot && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="h-5 w-5 text-indigo-600" />
              <h3 className="text-lg font-bold text-slate-900">AI-Enhanced Foundation Snapshot</h3>
            </div>
            <StructuredDescriptionDisplay structured={ai_descriptions.foundationSnapshot} />
          </motion.div>
        )}

        {/* Clarity Development Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Lightbulb className="h-5 w-5 text-amber-600" />
            <h3 className="text-lg font-bold text-slate-900">Clarity Development</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-slate-900 mb-3">Current Status</h4>
              <p className="text-slate-600 mb-4">{clarity_development_path.current_clarity}</p>
              
              <h4 className="font-semibold text-slate-900 mb-2">Timeline Expectations</h4>
              <p className="text-slate-600">{clarity_development_path.timeline_expectations}</p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">How Clarity Develops</h4>
              <ul className="space-y-2">
                {clarity_development_path.how_clarity_develops.slice(0, 4).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-600">
                    <CheckCircle2 className="h-4 w-4 text-amber-500 mt-1 flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <BarChart3 className="h-5 w-5 text-indigo-600" />
              <h3 className="text-lg font-bold text-slate-900">Orientation Profile</h3>
            </div>
            <div className="h-80">
              <AnalyticsRadarChart data={indicesData} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Target className="h-5 w-5 text-indigo-600" />
              <h3 className="text-lg font-bold text-slate-900">Career Path Fit</h3>
            </div>
            <div className="h-80">
              <AnalyticsBarChart data={categoryBarData} />
            </div>
          </motion.div>
        </div>

        {/* Foundation Building Checklist */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-50 to-violet-50 rounded-xl p-6 mb-8 border border-indigo-200"
        >
          <div className="flex items-center gap-3 mb-4">
            <ClipboardCheck className="h-5 w-5 text-indigo-600" />
            <h3 className="text-lg font-bold text-slate-900">Year 2 Foundation Checklist</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Skills to Develop</h4>
              <ul className="space-y-1">
                {foundation_building_checklist.skills_to_develop.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-indigo-500">□</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Experiences to Gain</h4>
              <ul className="space-y-1">
                {foundation_building_checklist.experiences_to_gain.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-indigo-500">□</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Knowledge to Build</h4>
              <ul className="space-y-1">
                {foundation_building_checklist.knowledge_to_build.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-indigo-500">□</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2 text-sm">Activities to Try</h4>
              <ul className="space-y-1">
                {foundation_building_checklist.activities_to_try.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                    <span className="text-indigo-500">□</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Parent Conversation Points */}
        {parent_conversation_points && parent_conversation_points.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-6 mb-8 border border-violet-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <Users className="h-5 w-5 text-violet-600" />
              <h3 className="text-lg font-bold text-slate-900">Year 2 Parent Update Points</h3>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              Share these points with parents to explain your Year 2 progress:
            </p>
            <ul className="space-y-3">
              {parent_conversation_points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-violet-100">
                  <span className="text-violet-500 mt-0.5">•</span>
                  <span className="text-slate-700 text-sm">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Career Path Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <Compass className="h-6 w-6 text-indigo-600" />
            <h2 className="text-xl font-bold text-slate-900">Psychology Career Paths - Year 2 View</h2>
          </div>
          <p className="text-sm text-slate-600 mb-6">
            Click any path to explore Year 2 foundation building requirements. Focus on building toward your preferred path(s).
          </p>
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

        {/* Resource Searches */}
        {ai_descriptions?.resourceSearches && ai_descriptions.resourceSearches.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <Search className="h-5 w-5 text-indigo-600" />
              <h3 className="text-lg font-bold text-slate-900">Year 2 Research Topics</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {ai_descriptions.resourceSearches.map((search, idx) => (
                <a
                  key={idx}
                  href={`https://www.google.com/search?q=${encodeURIComponent(search)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-indigo-100 text-slate-700 hover:text-indigo-700 rounded-lg text-sm transition"
                >
                  <span>{search}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </motion.div>
        )}

        {/* Career Stimulation CTA */}
        {userId && (
          <BACareerStimulationCTA
            userId={userId}
            year={2}
            stream="psychology"
          />
        )}
      </div>
    </div>
  );
}


