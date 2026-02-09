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
  Search,
  Compass,
  Eye,
  BookOpen,
  Heart,
  Brain,
  TrendingDown,
  Info,
  ChevronRight,
} from "lucide-react";
import { BPharmY2Analytics } from "@/lib/analytics/bpharm-y2-analytics";
import { BPharmY2AIDescriptions } from "@/lib/ai/bpharmY2AILanguageLayer";
import { bpharmY2CareerClusters, bpharmY2MicroStimulationPaths, bpharmY2InsightCardLabels } from "@/lib/data/bpharm-y2-content";
import { AnalyticsBarChart } from "@/components/charts";
import { isDevelopment } from "@/lib/utils/env";
import { logger } from "@/lib/utils/logger";
import AIStatusBanner from "@/components/ai/AIStatusBanner";
import { AIBlock } from "@/lib/ai/contracts/AIBlock";
import { shouldShowAIStatusBanner } from "@/lib/ai/utils/frontendHelpers";

// =====================================================
// STRUCTURED EXPLANATION DISPLAY (Year 2 Version)
// =====================================================

interface StructuredExplanationProps {
  explanation: {
    what_this_path_involves: string;
    who_usually_feels_comfortable: string;
    what_students_often_discover: string;
    what_to_be_mindful_of: string;
    how_exploration_helps: string;
  };
}

function StructuredExplanationDisplay({ explanation }: StructuredExplanationProps) {
  const sections = [
    { key: 'what_this_path_involves', label: 'What This Path Involves', icon: '💡', description: 'Understanding the nature of this direction' },
    { key: 'who_usually_feels_comfortable', label: 'Who Usually Feels Comfortable', icon: '👥', description: 'Student profiles that align with this exploration' },
    { key: 'what_students_often_discover', label: 'What Students Often Discover', icon: '🔍', description: 'Common realizations during exploration' },
    { key: 'what_to_be_mindful_of', label: 'What to Be Mindful Of', icon: '⚠️', description: 'Awareness points without pressure' },
    { key: 'how_exploration_helps', label: 'How Exploration Helps', icon: '🌟', description: 'The value of exploring this direction' },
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
            className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-5 border border-slate-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-3 mb-3">
              <span className="text-2xl flex-shrink-0">{section.icon}</span>
              <div className="flex-1">
                <h5 className="font-semibold text-slate-900 text-sm mb-1">{section.label}</h5>
                <p className="text-xs text-slate-500 mb-2 italic">{section.description}</p>
                <p className="text-slate-700 text-sm leading-relaxed">{text}</p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

// =====================================================
// MAIN RESULTS PAGE
// =====================================================

export default function BPharmY2ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<BPharmY2Analytics & {
    yearContext?: { year: number; emphasis: string; keyQuestion: string };
    ai: AIBlock<BPharmY2AIDescriptions>;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [expandedCluster, setExpandedCluster] = useState<string | null>(null);
  const [expandedStimulation, setExpandedStimulation] = useState<string | null>(null);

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
          `/api/analytics/bpharm?user_id=${userIdValue}&academic_year=2`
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
        if (isDevelopment()) {
          logger.error("Failed to fetch analytics", err instanceof Error ? err : new Error(String(err)));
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
          <p className="text-slate-700 font-medium">Loading your exploration analytics...</p>
          <p className="text-sm text-slate-500 mt-2">Building your personalized insights</p>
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

  // Sort insight cards by score for better display
  const sortedInsightCards = [...analyticsData.insight_cards].sort((a, b) => b.score - a.score);
  const topInsightCard = sortedInsightCards[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-indigo-100 shadow-sm">
        {shouldShowAIStatusBanner(ai) && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
            <AIStatusBanner status={ai.status} message={ai.error_message} />
          </div>
        )}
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
                B.Pharm Year 2 Analytics
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Capability Testing & Exposure Analytics
              </p>
            </div>
            <div className="w-20 sm:w-24"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Intro Section - Psychology-Aware */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl border border-indigo-100 p-8"
        >
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">💊</div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Your Pharmacy Exploration Analytics
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Year 2 is about <strong className="text-indigo-600">capability testing and exposure</strong>. 
                These insights help you understand what to start paying attention to — and what can safely wait.
              </p>
              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 text-left max-w-2xl mx-auto">
                <div className="flex items-start gap-3">
                  <Info className="h-5 w-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-indigo-900 mb-1">This is exploration, not decision</p>
                    <p className="text-sm text-indigo-700 leading-relaxed">
                      You're not choosing a career today. You're building awareness. Use these insights to guide your curiosity, 
                      not rush into choices. Not knowing yet is normal at this stage.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Key Insight Summary - Based on Top Card */}
        {topInsightCard && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl p-6 text-white shadow-xl"
          >
            <div className="flex items-start gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                <Sparkles className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">Your Strongest Signal</h3>
                <p className="text-white/95 leading-relaxed mb-3">
                  {bpharmY2InsightCardLabels[topInsightCard.card_id]?.title || topInsightCard.card_id.replace(/_/g, ' ')}
                </p>
                <p className="text-white/90 text-sm leading-relaxed">
                  {aiDescriptions?.insight_cards.find(c => c.card_id === topInsightCard.card_id)?.enhanced_description || topInsightCard.description}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* 8 Insight Cards - Detailed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-3xl shadow-xl border border-indigo-100 p-6 sm:p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
                <Lightbulb className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Your Insight Cards</h3>
                <p className="text-sm text-slate-600">Understanding your patterns and exploration signals</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 text-xs text-slate-500">
              <span>Click cards to expand</span>
              <Zap className="h-4 w-4" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {analyticsData.insight_cards.map((card, idx) => {
              const label = bpharmY2InsightCardLabels[card.card_id] || {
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
                    isSelected ? 'ring-4 ring-indigo-300 shadow-2xl scale-105' : ''
                  }`}
                >
                  <div className="text-white">
                    <div className="text-3xl mb-3">{label.icon}</div>
                    <h4 className="font-bold text-lg mb-2">{label.title}</h4>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs text-white/90 uppercase tracking-wide font-semibold">
                        {card.band}
                      </span>
                      <span className="text-xs text-white/80">•</span>
                      <span className="text-xs text-white/90 font-semibold">
                        {Math.round(card.score * 100)}%
                      </span>
                    </div>
                    <AnimatePresence>
                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-3 pt-3 border-t border-white/30"
                        >
                          <p className="text-sm text-white/95 leading-relaxed mb-2 font-medium">
                            Enhanced Insight:
                          </p>
                          <p className="text-sm text-white/95 leading-relaxed">
                            {enhancedDescription}
                          </p>
                          <p className="text-xs text-white/70 mt-2 italic">
                            Base: {card.description}
                          </p>
                        </motion.div>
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

          <div className="mt-6 pt-6 border-t border-slate-200">
            <div className="flex items-start gap-3 bg-slate-50 rounded-xl p-4">
              <BookOpen className="h-5 w-5 text-slate-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-slate-700">
                <p className="font-semibold mb-1">Understanding Your Insight Cards</p>
                <p className="leading-relaxed">
                  These cards reflect your current patterns and signals. They're not judgments — they're awareness tools. 
                  Use them to notice what energizes you, what feels comfortable, and what you might want to explore further. 
                  Scores reflect alignment strength, not worth or potential.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Career Clusters - Detailed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-white rounded-3xl shadow-xl border border-indigo-100 p-6 sm:p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                <Compass className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Your Career Exploration Areas</h3>
                <p className="text-sm text-slate-600">Career paths to explore (not ranked, not decisions)</p>
              </div>
            </div>
          </div>

          {/* Career Clusters Bar Chart */}
          {analyticsData.career_clusters && analyticsData.career_clusters.length > 0 && (
            <div className="mb-8 bg-slate-50 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-slate-900">Curiosity Alignment</h4>
                <span className="text-xs text-slate-500">Higher = stronger exploration interest</span>
              </div>
              <AnalyticsBarChart
                data={analyticsData.career_clusters
                  .filter(cluster => cluster && typeof cluster.score === 'number')
                  .map(cluster => {
                    const clusterInfo = bpharmY2CareerClusters.find(c => c.id === cluster.cluster_id);
                    return {
                      name: clusterInfo?.name || cluster.cluster_name,
                      value: cluster.score || 0,
                      label: clusterInfo?.name || cluster.cluster_name,
                    };
                  })}
                height={300}
                colors={["#8b5cf6"]}
              />
              <p className="text-xs text-slate-500 mt-3 text-center italic">
                These scores show alignment strength, not career recommendations. All paths are valid to explore.
              </p>
            </div>
          )}

          {/* Career Cluster Cards - Detailed with AI Explanations */}
          <div className="space-y-6">
            {analyticsData.career_clusters.slice(0, 3).map((cluster, idx) => {
              const clusterInfo = bpharmY2CareerClusters.find(c => c.id === cluster.cluster_id);
              const aiCluster = aiDescriptions?.career_clusters.find(c => c.cluster_id === cluster.cluster_id);
              const isExpanded = expandedCluster === cluster.cluster_id;

              if (!clusterInfo) return null;

              return (
                <motion.div
                  key={cluster.cluster_id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className="bg-gradient-to-br from-slate-50 to-white rounded-xl border-2 border-slate-200 hover:border-indigo-300 transition-all overflow-hidden"
                >
                  <div
                    onClick={() => setExpandedCluster(isExpanded ? null : cluster.cluster_id)}
                    className="p-6 cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4 flex-1">
                        <div className={`text-4xl bg-gradient-to-r ${clusterInfo.gradient} p-4 rounded-xl flex-shrink-0`}>
                          {clusterInfo.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="text-xl font-bold text-slate-900">{clusterInfo.name}</h4>
                            <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-semibold">
                              {Math.round(cluster.score * 100)}% curiosity
                            </span>
                          </div>
                          <p className="text-slate-700 mb-2">{clusterInfo.description}</p>
                          <p className="text-sm text-slate-600 italic">{clusterInfo.whoFits}</p>
                        </div>
                      </div>
                      <button className="ml-4 p-2 hover:bg-slate-100 rounded-lg transition">
                        <ArrowRight className={`h-5 w-5 text-slate-600 transform transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                      </button>
                    </div>

                    {/* Typical Roles Preview */}
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <p className="text-xs font-semibold text-slate-700 mb-2">Roles to Explore:</p>
                      <div className="flex flex-wrap gap-2">
                        {clusterInfo.typicalRoles.slice(0, 4).map((role, roleIdx) => (
                          <span
                            key={roleIdx}
                            className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Expanded AI-Enhanced Content */}
                  <AnimatePresence>
                    {isExpanded && aiCluster?.structured_explanation && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="border-t border-slate-200 bg-white/50 p-6"
                      >
                        <div className="mb-4">
                          <h5 className="text-lg font-semibold text-slate-900 mb-2 flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-indigo-600" />
                            Detailed Exploration Guide
                          </h5>
                          <p className="text-sm text-slate-600 mb-4">
                            AI-enhanced insights to help you understand this exploration area better
                          </p>
                        </div>
                        <StructuredExplanationDisplay explanation={aiCluster.structured_explanation} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Micro-Stimulations - Enhanced */}
        {analyticsData.selected_stimulations && analyticsData.selected_stimulations.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-3xl shadow-xl border border-indigo-100 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                  <Search className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Your Exploration Previews</h3>
                  <p className="text-sm text-slate-600">What exploring these directions usually feels like (not predictions)</p>
                </div>
              </div>
            </div>

            <div className="mb-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <Eye className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-blue-900">
                  <p className="font-semibold mb-1">What are Exploration Previews?</p>
                  <p className="leading-relaxed">
                    These previews show what exploring these directions typically feels like for students. 
                    They're based on patterns, not predictions. Use them to understand what exploration might involve, 
                    not to make decisions. Remember: exploration is how clarity builds.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {analyticsData.selected_stimulations.map((stimulation, idx) => {
                const pathInfo = bpharmY2MicroStimulationPaths.find(p => p.id === stimulation.stimulation_id);
                const aiStimulation = aiDescriptions?.stimulations.find(s => s.stimulation_id === stimulation.stimulation_id);
                const isExpanded = expandedStimulation === stimulation.stimulation_id;

                if (!pathInfo) return null;

                const enhancedText = aiStimulation?.enhanced_text || {
                  card1: stimulation.card1,
                  card2: stimulation.card2,
                };

                return (
                  <motion.div
                    key={stimulation.stimulation_id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                    className={`bg-gradient-to-br ${pathInfo.gradient} rounded-2xl text-white overflow-hidden shadow-lg hover:shadow-xl transition-shadow`}
                  >
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="text-4xl">{pathInfo.icon}</div>
                        <div className="flex-1">
                          <h4 className="text-xl font-bold mb-1">{pathInfo.name}</h4>
                          <p className="text-sm text-white/80">{pathInfo.description}</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                          <div className="flex items-center gap-2 mb-2">
                            <Search className="h-4 w-4" />
                            <span className="font-semibold text-sm">What Exploring Feels Like</span>
                          </div>
                          <p className="text-sm text-white/95 leading-relaxed">{enhancedText.card1}</p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                          <div className="flex items-center gap-2 mb-2">
                            <Lightbulb className="h-4 w-4" />
                            <span className="font-semibold text-sm">What Students Often Realize</span>
                          </div>
                          <p className="text-sm text-white/95 leading-relaxed">{enhancedText.card2}</p>
                        </div>
                      </div>

                      {/* Show base text if different from enhanced */}
                      {aiStimulation && (
                        <div className="mt-4 pt-4 border-t border-white/20">
                          <button
                            onClick={() => setExpandedStimulation(isExpanded ? null : stimulation.stimulation_id)}
                            className="text-xs text-white/70 hover:text-white/90 flex items-center gap-1 transition"
                          >
                            <Info className="h-3 w-3" />
                            {isExpanded ? 'Hide' : 'Show'} base exploration text
                          </button>
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-3 space-y-2 text-xs text-white/80"
                              >
                                <div>
                                  <span className="font-medium">Base:</span> {stimulation.card1}
                                </div>
                                <div>
                                  <span className="font-medium">Base:</span> {stimulation.card2}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Path Stimulation CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-8 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-8 text-white"
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <Compass className="h-6 w-6" />
                    <h3 className="text-2xl font-bold">Explore Your Personalized Career Paths</h3>
                  </div>
                  <p className="text-white/90 text-sm md:text-base leading-relaxed">
                    Get AI-powered, personalized career path stimulation with detailed slides covering exploration, 
                    skill development, and discovery. Based on your Year 2 analytics profile.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const userId = sessionStorage.getItem("career-simulation-user-id");
                    if (userId) {
                      router.push(`/graduate-analytics/bpharm-y2/path-stimulation?user_id=${userId}`);
                    } else {
                      router.push("/graduate-analytics/bpharm-y2/path-stimulation");
                    }
                  }}
                  className="px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition shadow-lg whitespace-nowrap"
                >
                  View Path Stimulation
                  <ChevronRight className="inline-block h-5 w-5 ml-2" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Psychology-Aware Footer CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl p-8 text-center text-white shadow-xl"
        >
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">What's Next?</h3>
            <p className="text-white/90 mb-6 leading-relaxed text-lg">
              <strong>Exploration is not indecision.</strong> It's how clarity is built. 
              Use these insights to guide your awareness, not rush into decisions. 
              Year 2 is about noticing signals, not making choices.
            </p>
            <div className="grid md:grid-cols-3 gap-4 mb-6 text-left">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl mb-2">🔍</div>
                <p className="font-semibold mb-1 text-sm">Notice Patterns</p>
                <p className="text-xs text-white/80">Pay attention to what energizes you</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl mb-2">📚</div>
                <p className="font-semibold mb-1 text-sm">Explore Safely</p>
                <p className="text-xs text-white/80">Try things without commitment pressure</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-2xl mb-2">⏰</div>
                <p className="font-semibold mb-1 text-sm">Take Your Time</p>
                <p className="text-xs text-white/80">Clarity develops through experience</p>
              </div>
            </div>
            <button
              onClick={() => router.push("/graduate-analytics/questions")}
              className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition shadow-lg"
            >
              Continue Exploring
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
