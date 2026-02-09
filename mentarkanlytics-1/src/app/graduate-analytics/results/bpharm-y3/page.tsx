"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  GraduationCap,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  TrendingUp,
  Lightbulb,
  Target,
  Clock,
  Zap,
  Info,
  ChevronRight,
} from "lucide-react";
import { BPharmY3Analytics } from "@/lib/analytics/bpharm-y3-analytics";
import { BPharmY3AIDescriptions } from "@/lib/ai/bpharmY3AILanguageLayer";
import { bpharmY3CareerClusters, bpharmY3StimulationPaths, bpharmY3InsightCardLabels } from "@/lib/data/bpharm-y3-content";
import { AnalyticsBarChart } from "@/components/charts";
import { StimulationPathSlider } from "@/components/graduate-analytics/StimulationPathSlider";
import AIStatusBanner from "@/components/ai/AIStatusBanner";
import { AIBlock } from "@/lib/ai/contracts/AIBlock";
import { shouldShowAIStatusBanner } from "@/lib/ai/utils/frontendHelpers";

// =====================================================
// STRUCTURED EXPLANATION DISPLAY
// =====================================================

interface StructuredExplanationProps {
  explanation: {
    what_this_path_involves: string;
    who_usually_feels_comfortable: string;
    what_it_demands_2_3_years: string;
    what_to_be_mindful_of: string;
    how_it_typically_evolves_5_8_years: string;
  };
}

function StructuredExplanationDisplay({ explanation }: StructuredExplanationProps) {
  const sections = [
    { key: 'what_this_path_involves', label: 'What This Path Involves', icon: '💡' },
    { key: 'who_usually_feels_comfortable', label: 'Who Usually Feels Comfortable', icon: '👥' },
    { key: 'what_it_demands_2_3_years', label: 'What It Demands (2-3 Years)', icon: '⏳' },
    { key: 'what_to_be_mindful_of', label: 'What to Be Mindful Of', icon: '⚠️' },
    { key: 'how_it_typically_evolves_5_8_years', label: 'How It Typically Evolves (5-8 Years)', icon: '🔄' },
  ] as const;

  return (
    <div className="space-y-4">
      {sections.map((section, idx) => {
        const text = explanation[section.key];
        if (!text) return null;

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
            <p className="text-slate-700 text-sm leading-relaxed">{text}</p>
          </motion.div>
        );
      })}
    </div>
  );
}

// =====================================================
// MAIN RESULTS PAGE
// =====================================================

export default function BPharmY3ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<BPharmY3Analytics & {
    yearContext?: { year: number; emphasis: string; keyQuestion: string };
    ai: AIBlock<BPharmY3AIDescriptions>;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  useEffect(() => {
    const storedUserId = sessionStorage.getItem("career-simulation-user-id");
    const storedContext = sessionStorage.getItem("graduate-context");

    let userIdValue: string | null = null;

    if (storedUserId) {
      userIdValue = storedUserId;
    }

    if (!userIdValue) {
      setError("Missing user ID. Please start from the beginning.");
      setLoading(false);
      return;
    }

    setUserId(userIdValue);

    const fetchAnalytics = async () => {
      try {
        const response = await fetch(
          `/api/analytics/bpharm?user_id=${userIdValue}&academic_year=3`
        );

        if (!response.ok) {
          let errorMessage = "Failed to fetch analytics dashboard";
          try {
            const errorData = await response.json();
            errorMessage = errorData.error || errorMessage;
          } catch {
            errorMessage = response.statusText || errorMessage;
          }
          throw new Error(errorMessage);
        }

        const result = await response.json();
        if (result.success && result.data) {
          setAnalyticsData(result.data);
        } else {
          throw new Error("Invalid response from analytics API");
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to load analytics dashboard";
        setError(errorMessage);
        if (process.env.NODE_ENV === 'development') {
          console.error("Failed to fetch analytics:", err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-700 font-medium">Loading your analytics...</p>
        </div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="h-8 w-8 text-red-600" />
          </div>
          <p className="text-red-700 font-semibold mb-2">Error Loading Analytics</p>
          <p className="text-slate-600 mb-6">{error || "Failed to load analytics dashboard"}</p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-6 py-3 rounded-xl bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition shadow-lg"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const ai = analyticsData.ai;
  const aiDescriptions = ai.status === 'success' ? ai.data : null;
  const bandColors = {
    low: "from-yellow-400 to-orange-500",
    moderate: "from-blue-400 to-cyan-500",
    high: "from-emerald-400 to-teal-500",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-indigo-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/questions")}
              className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition font-medium"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <div className="text-center">
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                B.Pharm Year 3 Analytics
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Direction & Differentiation Analytics
              </p>
            </div>
            <div className="w-20 sm:w-24"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Intro Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl border border-indigo-100 p-8 text-center"
        >
          <div className="max-w-3xl mx-auto">
            <div className="text-6xl mb-4">💊</div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Your Pharmacy Career Analytics
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Year 3 is about direction and differentiation. These insights help you build decision confidence, maintain dignity, and understand economic realism.
            </p>
          </div>
        </motion.div>

        {/* 8 Insight Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-xl border border-indigo-100 p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
              <Lightbulb className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Your Insight Cards</h3>
              <p className="text-sm text-slate-600">Understanding your patterns and readiness</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {analyticsData.insight_cards.map((card, idx) => {
              const label = bpharmY3InsightCardLabels[card.card_id] || {
                title: card.card_id.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
                icon: '💡',
                gradient: 'from-gray-400 to-gray-500',
              };
              const enhancedDescription = aiDescriptions?.insight_cards.find(c => c.card_id === card.card_id)?.enhanced_description || card.description;
              const isSelected = selectedCard === card.card_id;

              return (
                <motion.div
                  key={card.card_id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => setSelectedCard(isSelected ? null : card.card_id)}
                  className={`relative bg-gradient-to-br ${bandColors[card.band]} rounded-2xl p-6 cursor-pointer transform transition-all hover:scale-105 hover:shadow-xl ${
                    isSelected ? 'ring-4 ring-indigo-300 shadow-2xl' : ''
                  }`}
                >
                  <div className="text-white">
                    <div className="text-3xl mb-3">{label.icon}</div>
                    <h4 className="font-bold text-lg mb-2">{label.title}</h4>
                    <div className="text-xs text-white/90 mb-3 uppercase tracking-wide font-semibold">
                      {card.band} {Math.round(card.score * 100)}%
                    </div>
                    <AnimatePresence>
                      {isSelected && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-sm text-white/95 leading-relaxed mt-3 pt-3 border-t border-white/30"
                        >
                          {enhancedDescription}
                        </motion.p>
                      )}
                    </AnimatePresence>
                    {!isSelected && (
                      <p className="text-xs text-white/80 line-clamp-2 mt-2">
                        {card.description}
                      </p>
                    )}
                  </div>
                  <div className="absolute bottom-3 right-3 text-white/60">
                    <Zap className="h-4 w-4" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Career Clusters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-xl border border-indigo-100 p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Your Career Clusters</h3>
              <p className="text-sm text-slate-600">Career paths aligned with your profile (not ranked)</p>
            </div>
          </div>

          {/* Career Clusters Bar Chart */}
          {analyticsData.career_clusters && analyticsData.career_clusters.length > 0 && (
            <div className="mb-8">
              <AnalyticsBarChart
                data={analyticsData.career_clusters
                  .filter(cluster => cluster && typeof cluster.score === 'number')
                  .map(cluster => {
                    const clusterInfo = bpharmY3CareerClusters.find(c => c.id === cluster.cluster_id);
                    return {
                      name: clusterInfo?.name || cluster.cluster_name,
                      value: cluster.score || 0,
                      label: clusterInfo?.name || cluster.cluster_name,
                    };
                  })}
                height={300}
                colors={["#8b5cf6"]}
              />
            </div>
          )}

          {/* Career Cluster Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {analyticsData.career_clusters.slice(0, 3).map((cluster, idx) => {
              const clusterInfo = bpharmY3CareerClusters.find(c => c.id === cluster.cluster_id);
              const aiCluster = aiDescriptions?.career_clusters.find(c => c.cluster_id === cluster.cluster_id);

              if (!clusterInfo) return null;

              return (
                <motion.div
                  key={cluster.cluster_id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-slate-200"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`text-4xl bg-gradient-to-r ${clusterInfo.gradient} p-3 rounded-xl`}>
                        {clusterInfo.icon}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-slate-900">{clusterInfo.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-2xl font-bold text-indigo-600">
                            {Math.round(cluster.score * 100)}%
                          </span>
                          <span className="text-xs text-slate-500">fit score</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-slate-700 mb-4">{clusterInfo.description}</p>
                  <p className="text-sm text-slate-600 mb-4 italic">{clusterInfo.whoFits}</p>
                  
                  {aiCluster?.structured_explanation && (
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <StructuredExplanationDisplay explanation={aiCluster.structured_explanation} />
                    </div>
                  )}

                  {aiCluster?.reality_grounding && (
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <h5 className="font-semibold text-slate-900 mb-2 text-sm">Industry Reality</h5>
                      <div className="space-y-2 text-sm text-slate-600">
                        {aiCluster.reality_grounding.entry_routes.length > 0 && (
                          <div>
                            <span className="font-medium">Entry routes: </span>
                            {aiCluster.reality_grounding.entry_routes.join(', ')}
                          </div>
                        )}
                        {aiCluster.reality_grounding.typical_timeline && (
                          <div>
                            <span className="font-medium">Timeline: </span>
                            {aiCluster.reality_grounding.typical_timeline}
                          </div>
                        )}
                        {aiCluster.reality_grounding.industry_structure && (
                          <div>
                            <span className="font-medium">Structure: </span>
                            {aiCluster.reality_grounding.industry_structure}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="mt-4 pt-4 border-t border-slate-200">
                    <p className="text-xs font-semibold text-slate-700 mb-2">Typical Roles:</p>
                    <div className="flex flex-wrap gap-2">
                      {clusterInfo.typicalRoles.map((role, roleIdx) => (
                        <span
                          key={roleIdx}
                          className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Stimulations - Enhanced with Slide Navigation */}
        {analyticsData.selected_stimulations && analyticsData.selected_stimulations.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-3xl shadow-xl border border-indigo-100 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Your Path Stimulations</h3>
                  <p className="text-sm text-slate-600">Pattern-based journey insights (not predictions)</p>
                </div>
              </div>
              <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
                <Info className="h-4 w-4" />
                <span>Navigate through phases using controls</span>
              </div>
            </div>

            <div className="space-y-12">
              {analyticsData.selected_stimulations.map((stimulation, idx) => {
                const pathInfo = bpharmY3StimulationPaths.find(p => p.id === stimulation.stimulation_id);
                const aiStimulation = aiDescriptions?.stimulations.find(s => s.stimulation_id === stimulation.stimulation_id);

                if (!pathInfo) return null;

                const enhancedText = aiStimulation?.enhanced_text;

                return (
                  <motion.div
                    key={stimulation.stimulation_id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + idx * 0.15, duration: 0.5 }}
                  >
                    <StimulationPathSlider
                      stimulationId={stimulation.stimulation_id}
                      stimulationName={pathInfo.name}
                      description={pathInfo.description}
                      gradient={pathInfo.gradient}
                      icon={pathInfo.icon}
                      score={stimulation.score}
                      phases={{
                        early_phase: stimulation.early_phase_text,
                        mid_phase: stimulation.mid_phase_text,
                        longer_view: stimulation.longer_view_text,
                      }}
                      enhancedPhases={enhancedText}
                    />
                  </motion.div>
                );
              })}
            </div>

            {/* Path Stimulation CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-8 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-8 text-white"
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <Sparkles className="h-6 w-6" />
                    <h3 className="text-2xl font-bold">Explore Your Personalized Career Paths</h3>
                  </div>
                  <p className="text-white/90 text-sm md:text-base leading-relaxed">
                    Get AI-powered, personalized career path stimulation with detailed slides covering reality checks, 
                    financial planning, skill development, and next steps. Based on your Year 3 analytics profile.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const userId = sessionStorage.getItem("career-simulation-user-id");
                    if (userId) {
                      router.push(`/graduate-analytics/bpharm-y3/path-stimulation?user_id=${userId}`);
                    } else {
                      router.push("/graduate-analytics/bpharm-y3/path-stimulation");
                    }
                  }}
                  className="px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition shadow-lg whitespace-nowrap"
                >
                  View Path Stimulation
                  <ChevronRight className="inline-block h-5 w-5 ml-2" />
                </button>
              </div>
            </motion.div>

            {/* Analytics-Based Context */}
            <div className="mt-8 pt-8 border-t border-slate-200">
              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <Sparkles className="h-6 w-6 text-indigo-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-indigo-900 mb-2">
                      Understanding Your Stimulations
                    </h4>
                    <p className="text-sm text-indigo-800 leading-relaxed mb-3">
                      These path stimulations are based on your analytics profile. They show how paths typically unfold 
                      for students with similar patterns. Alignment scores reflect how closely your signals match each path's characteristics.
                    </p>
                    <ul className="text-sm text-indigo-700 space-y-1.5 list-disc list-inside">
                      <li>These are pattern-based insights, not predictions</li>
                      <li>Each phase shows what typically happens during that timeframe</li>
                      <li>AI-enhanced content provides additional context based on your profile</li>
                      <li>Use these to understand trade-offs and evolution patterns</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Optional Enhancement Cards */}
        {(aiDescriptions?.industry_reality_check || aiDescriptions?.skill_overlay_awareness) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {aiDescriptions.industry_reality_check && (
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-200">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="h-5 w-5 text-amber-600" />
                  <h5 className="font-semibold text-slate-900">Industry Reality Check</h5>
                </div>
                <p className="text-slate-700 leading-relaxed">{aiDescriptions.industry_reality_check.statement}</p>
              </div>
            )}

            {aiDescriptions.skill_overlay_awareness && (
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
                <div className="flex items-center gap-2 mb-3">
                  <GraduationCap className="h-5 w-5 text-blue-600" />
                  <h5 className="font-semibold text-slate-900">Skill Overlay Awareness</h5>
                </div>
                <p className="text-slate-700 leading-relaxed">{aiDescriptions.skill_overlay_awareness.statement}</p>
              </div>
            )}
          </motion.div>
        )}

        {/* Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl p-8 text-center text-white"
        >
          <h3 className="text-2xl font-bold mb-4">What's Next?</h3>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Use these insights to make informed decisions. Remember: these are patterns, not predictions. 
            Your path is yours to shape.
          </p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition shadow-lg"
          >
            Explore More Analytics
          </button>
        </motion.div>
      </div>
    </div>
  );
}

