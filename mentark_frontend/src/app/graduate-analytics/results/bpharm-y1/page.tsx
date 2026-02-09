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
  Lightbulb,
  Target,
  Clock,
  Info,
  BookOpen,
  Heart,
  Brain,
  Compass,
  Eye,
} from "lucide-react";
import { BPharmY1Analytics } from "@/lib/analytics/bpharm-y1-analytics";
import { BPharmY1AIDescriptions } from "@/lib/ai/bpharmY1AILanguageLayer";
import { bpharmY1CareerWorldPreviews, bpharmY1InsightCardLabels, bpharmY1StimulationPaths } from "@/lib/data/bpharm-y1-content";
import AIStatusBanner from "@/components/ai/AIStatusBanner";
import { AIBlock } from "@/lib/ai/contracts/AIBlock";
import { shouldShowAIStatusBanner } from "@/lib/ai/utils/frontendHelpers";

// =====================================================
// STRUCTURED EXPLANATION DISPLAY (Year 1 Version)
// =====================================================

interface StructuredExplanationProps {
  explanation: {
    what_this_world_is: string;
    why_students_explore_it: string;
    what_you_notice_during_exploration: string;
  };
}

function StructuredExplanationDisplay({ explanation }: StructuredExplanationProps) {
  const sections = [
    { key: 'what_this_world_is', label: 'What This World Is', icon: '🌍', description: 'Understanding this career world' },
    { key: 'why_students_explore_it', label: 'Why Students Explore It', icon: '🔍', description: 'Reasons students explore this direction' },
    { key: 'what_you_notice_during_exploration', label: 'What You Notice During Exploration', icon: '💡', description: 'Common observations when exploring' },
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

export default function BPharmY1ResultsPage() {
  const router = useRouter();
  const [analyticsData, setAnalyticsData] = useState<BPharmY1Analytics & {
    yearContext?: { year: number; emphasis: string; keyQuestion: string };
    ai: AIBlock<BPharmY1AIDescriptions>;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [expandedWorld, setExpandedWorld] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(1);

  useEffect(() => {
    const storedUserId = sessionStorage.getItem("career-simulation-user-id");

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
          `/api/analytics/bpharm?user_id=${userIdValue}&academic_year=1`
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
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your analytics...</p>
        </div>
      </div>
    );
  }

  if (error || !analyticsData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Unable to Load Analytics</h2>
          <p className="text-slate-600 mb-6">{error || "Unknown error occurred"}</p>
          <button
            onClick={() => router.push("/graduate-analytics/questions")}
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition"
          >
            <ArrowLeft className="h-5 w-5" />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const ai = analyticsData.ai;
  const aiDescriptions = ai.status === 'success' ? ai.data : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        {shouldShowAIStatusBanner(ai) && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
            <AIStatusBanner status={ai.status} message={ai.error_message} />
          </div>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push("/graduate-analytics/questions")}
                className="p-2 hover:bg-slate-100 rounded-lg transition"
              >
                <ArrowLeft className="h-5 w-5 text-slate-600" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">B.Pharm Year 1 Analytics</h1>
                <p className="text-sm text-slate-600">Orientation & Reality Check</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <GraduationCap className="h-5 w-5" />
              <span>Year 1</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Year Context Banner */}
        {analyticsData.yearContext && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-xl p-6 text-white"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                <Compass className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold mb-2">{analyticsData.yearContext.emphasis}</h2>
                <p className="text-indigo-100">{analyticsData.yearContext.keyQuestion}</p>
                <p className="text-sm text-indigo-200 mt-2 italic">
                  The first year is about understanding yourself, not fixing your future. Your interests, confidence, and clarity will evolve as exposure increases.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Insight Cards */}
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
              <p className="text-sm text-slate-600">Understanding your patterns and orientation</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {analyticsData.insight_cards.map((card, idx) => {
              const cardInfo = bpharmY1InsightCardLabels[card.card_id];
              const enhancedDescription = aiDescriptions?.insight_cards.find(
                ic => ic.card_id === card.card_id
              )?.enhanced_description;

              if (!cardInfo) return null;

              const isSelected = selectedCard === card.card_id;

              return (
                <motion.button
                  key={card.card_id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                  onClick={() => setSelectedCard(isSelected ? null : card.card_id)}
                  className={`text-left p-5 rounded-2xl border-2 transition-all ${
                    isSelected
                      ? `border-indigo-500 bg-gradient-to-br from-indigo-50 to-purple-50 shadow-lg`
                      : 'border-slate-200 bg-white hover:border-indigo-300 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start gap-4 mb-3">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${cardInfo.gradient} text-white flex-shrink-0`}>
                      <span className="text-2xl">{cardInfo.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-900 text-lg mb-1">{cardInfo.title}</h4>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                          card.band === 'high' ? 'bg-green-100 text-green-700' :
                          card.band === 'moderate' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {card.band}
                        </span>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 pt-4 border-t border-slate-200"
                      >
                        <p className="text-slate-700 text-sm leading-relaxed">
                          {enhancedDescription || card.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Career Worlds Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl shadow-xl border border-indigo-100 p-6 sm:p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
              <Eye className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Pharmacy Worlds to Know About</h3>
              <p className="text-sm text-slate-600">Informational previews — no rankings, no scores</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bpharmY1CareerWorldPreviews.map((world, idx) => {
              const isExpanded = expandedWorld === world.id;
              const aiWorld = aiDescriptions?.career_worlds.find(w => w.world_id === world.id);

              return (
                <motion.div
                  key={world.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + idx * 0.05 }}
                  className="bg-gradient-to-br from-slate-50 to-white rounded-xl border border-slate-200 overflow-hidden"
                >
                  <div className="p-5">
                    <div className="flex items-start gap-3 mb-4">
                      <div className={`text-3xl bg-gradient-to-r ${world.gradient} p-2 rounded-lg flex-shrink-0`}>
                        {world.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-slate-900 text-lg mb-2">{world.name}</h4>
                        <p className="text-slate-600 text-sm mb-2">{world.description}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => setExpandedWorld(isExpanded ? null : world.id)}
                      className="w-full text-left text-sm text-indigo-600 font-semibold hover:text-indigo-700 flex items-center justify-between"
                    >
                      <span>{isExpanded ? 'Hide Details' : 'Learn More'}</span>
                      <ArrowRight
                        className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-5 pb-5 border-t border-slate-200 pt-5"
                      >
                        <div className="space-y-4">
                          <div>
                            <h5 className="font-semibold text-slate-900 text-sm mb-2">Who Explores This</h5>
                            <p className="text-slate-700 text-sm">{world.whoExplores}</p>
                          </div>
                          <div>
                            <h5 className="font-semibold text-slate-900 text-sm mb-2">What You Notice</h5>
                            <p className="text-slate-700 text-sm">{world.whatYouNotice}</p>
                          </div>
                          {aiWorld && (
                            <div className="pt-4 border-t border-slate-200">
                              <StructuredExplanationDisplay explanation={aiWorld.structured_explanation} />
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Orientation Stimulation */}
        {analyticsData.selected_stimulation && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-3xl shadow-xl border border-indigo-100 p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                <Compass className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Your Orientation Preview</h3>
                <p className="text-sm text-slate-600">Pattern-based orientation (not predictions)</p>
              </div>
            </div>

            {(() => {
              const stimulationInfo = bpharmY1StimulationPaths.find(
                p => p.id === analyticsData.selected_stimulation!.stimulation_id
              );
              const aiStimulation = aiDescriptions?.stimulation;

              if (!stimulationInfo) return null;

              const slide1Content = aiStimulation?.enhanced_text?.slide1 || analyticsData.selected_stimulation.slide1;
              const slide2Content = aiStimulation?.enhanced_text?.slide2 || analyticsData.selected_stimulation.slide2;

              return (
                <div className="space-y-6">
                  {/* Stimulation Header */}
                  <div className="bg-gradient-to-r from-slate-50 to-white rounded-xl p-6 border border-slate-200">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`text-4xl bg-gradient-to-r ${stimulationInfo.gradient} p-3 rounded-xl`}>
                        {stimulationInfo.icon}
                      </div>
                      <div>
                        <h4 className="text-2xl font-bold text-slate-900">{stimulationInfo.name}</h4>
                        <p className="text-slate-600 text-sm mt-1">{stimulationInfo.description}</p>
                      </div>
                    </div>
                  </div>

                  {/* Slide Navigation */}
                  <div className="flex justify-center gap-2 mb-6">
                    {[1, 2].map((slideNum) => (
                      <button
                        key={slideNum}
                        onClick={() => setCurrentSlide(slideNum)}
                        className={`w-3 h-3 rounded-full transition-all ${
                          currentSlide === slideNum
                            ? `bg-gradient-to-r ${stimulationInfo.gradient} scale-125`
                            : "bg-slate-300 hover:bg-slate-400"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Current Slide */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.3 }}
                      className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden"
                    >
                      <div className={`bg-gradient-to-r ${stimulationInfo.gradient} p-6 text-white`}>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                            {currentSlide === 1 ? <Clock className="h-6 w-6" /> : <Target className="h-6 w-6" />}
                          </div>
                          <div>
                            <h4 className="text-xl font-bold">
                              {currentSlide === 1 ? 'What This Phase Often Feels Like' : 'What Usually Starts Forming'}
                            </h4>
                          </div>
                        </div>
                      </div>
                      <div className="p-6 sm:p-8">
                        <p className="text-lg text-slate-700 leading-relaxed whitespace-pre-line">
                          {currentSlide === 1 ? slide1Content : slide2Content}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  {/* Navigation Buttons */}
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setCurrentSlide(1)}
                      disabled={currentSlide === 1}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                    >
                      <ArrowLeft className="h-5 w-5" />
                      Previous
                    </button>

                    <div className="text-sm text-slate-600 font-medium">
                      {currentSlide} / 2
                    </div>

                    {currentSlide < 2 ? (
                      <button
                        onClick={() => setCurrentSlide(2)}
                        className={`flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r ${stimulationInfo.gradient} text-white font-semibold hover:shadow-xl transition shadow-lg`}
                      >
                        Next
                        <ArrowRight className="h-5 w-5" />
                      </button>
                    ) : (
                      <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl border-2 border-slate-200 p-6 max-w-md text-center">
                        <p className="text-lg font-semibold text-slate-900 mb-4">
                          "You don't need clarity right now. Understanding develops before direction."
                        </p>
                        <p className="text-sm text-slate-600 italic">
                          Take a moment to reflect. There are no right or wrong answers.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}
          </motion.div>
        )}

        {/* Path Stimulation CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-8 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl p-8 text-white"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <BookOpen className="h-6 w-6" />
                <h3 className="text-2xl font-bold">Explore Your Personalized Career Paths</h3>
              </div>
              <p className="text-white/90 text-sm md:text-base leading-relaxed">
                Get AI-powered, personalized career path stimulation with detailed slides covering foundation building, 
                early awareness, and discovery. Based on your Year 1 analytics profile.
              </p>
            </div>
            <button
              onClick={() => {
                const userId = sessionStorage.getItem("career-simulation-user-id");
                if (userId) {
                  router.push(`/graduate-analytics/bpharm-y1/path-stimulation?user_id=${userId}`);
                } else {
                  router.push("/graduate-analytics/bpharm-y1/path-stimulation");
                }
              }}
              className="px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition shadow-lg whitespace-nowrap"
            >
              View Path Stimulation
              <ArrowRight className="inline-block h-5 w-5 ml-2" />
            </button>
          </div>
        </motion.div>

        {/* Closing Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border border-indigo-200 p-6 text-center"
        >
          <Info className="h-8 w-8 text-indigo-600 mx-auto mb-4" />
          <h4 className="text-lg font-bold text-slate-900 mb-2">What This Stage Is Really About</h4>
          <p className="text-slate-700 max-w-3xl mx-auto">
            The first year is about understanding yourself, not fixing your future. Your interests, confidence, and clarity will evolve as exposure increases. Focus on exploration and building foundation. Clarity will develop over time.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

