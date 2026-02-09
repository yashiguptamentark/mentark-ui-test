"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Clock,
  Users,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  Compass,
  Rocket,
  Lightbulb,
  Target,
  BookOpen,
  Zap,
} from "lucide-react";
import { BAY2Analytics, BAY2CategoryId } from "@/lib/analytics/ba-general-y2/types";
import { BA_Y2_SIMULATIONS } from "@/lib/analytics/ba-general-y2/content";
import { BAY2AIDescriptions } from "@/lib/ai/baY2AILanguageLayer";

function BAY2SimulationPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("category") as BAY2CategoryId | null;
  
  const [analytics, setAnalytics] = useState<BAY2Analytics | null>(null);
  const [aiDescriptions, setAiDescriptions] = useState<BAY2AIDescriptions | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentPhase, setCurrentPhase] = useState<'slides' | 'exploration' | 'foundation' | 'clarity' | 'transition'>('slides');

  useEffect(() => {
    const storedAnalytics = sessionStorage.getItem("ba-y2-analytics");
    if (storedAnalytics) {
      try {
        const data = JSON.parse(storedAnalytics);
        setAnalytics(data);
        // Extract AI descriptions if available
        if (data.aiDescriptions) {
          setAiDescriptions(data.aiDescriptions);
        }
      } catch (err) {
        console.error("Failed to parse analytics:", err);
      }
    }
  }, []);

  if (!categoryId || !BA_Y2_SIMULATIONS[categoryId]) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <p className="text-slate-600 mb-4">Invalid category selected</p>
          <button
            onClick={() => router.push("/graduate-analytics/ba-general-y2/results")}
            className="px-6 py-3 bg-blue-500 text-white rounded-xl font-medium hover:shadow-lg transition"
          >
            Back to Results
          </button>
        </div>
      </div>
    );
  }

  const simulation = BA_Y2_SIMULATIONS[categoryId];
  const slides = simulation.slides || [];

  const renderContent = () => {
    if (currentPhase === 'slides') {
      if (currentSlide >= slides.length) {
        setCurrentPhase('exploration');
        setCurrentSlide(0);
        return null;
      }
      const slide = slides[currentSlide];
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-blue-500" />
            <span className="text-sm font-medium text-slate-500">{slide.year_range}</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-900">{slide.title}</h2>
          <p className="text-lg text-slate-700 leading-relaxed">{slide.content}</p>
        </div>
      );
    }

    if (currentPhase === 'exploration' && simulation.exploration_phase) {
      const phase = simulation.exploration_phase;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Compass className="h-6 w-6 text-blue-500" />
            <h2 className="text-3xl font-bold text-slate-900">{phase.title}</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-blue-50 rounded-xl border border-blue-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Rocket className="h-5 w-5 text-blue-600" />
                What exploration looks like
              </h3>
              <ul className="space-y-2">
                {phase.what_exploration_looks_like.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-cyan-50 rounded-xl border border-cyan-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Target className="h-5 w-5 text-cyan-600" />
                How to explore effectively
              </h3>
              <ul className="space-y-2">
                {phase.how_to_explore_effectively.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-cyan-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
            <p className="text-sm font-medium text-slate-700 mb-2">
              <strong>When to start narrowing:</strong> {phase.when_to_start_narrowing}
            </p>
            <p className="text-sm text-slate-600">
              <strong>Exploration success indicators:</strong> {phase.exploration_success_indicators.join(', ')}
            </p>
          </div>
        </div>
      );
    }

    if (currentPhase === 'foundation' && simulation.foundation_building_phase) {
      const phase = simulation.foundation_building_phase;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Rocket className="h-6 w-6 text-green-500" />
            <h2 className="text-3xl font-bold text-slate-900">{phase.title}</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-green-50 rounded-xl border border-green-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Zap className="h-5 w-5 text-green-600" />
                Skills to build
              </h3>
              <ul className="space-y-2">
                {phase.skills_to_build.map((skill, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-emerald-50 rounded-xl border border-emerald-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Users className="h-5 w-5 text-emerald-600" />
                Experiences to gain
              </h3>
              <ul className="space-y-2">
                {phase.experiences_to_gain.map((exp, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>{exp}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-teal-50 rounded-xl border border-teal-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-teal-600" />
                Knowledge to develop
              </h3>
              <ul className="space-y-2">
                {phase.knowledge_to_develop.map((knowledge, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>{knowledge}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-lime-50 rounded-xl border border-lime-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Target className="h-5 w-5 text-lime-600" />
                Portfolio building
              </h3>
              <ul className="space-y-2">
                {phase.portfolio_building.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-lime-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      );
    }

    if (currentPhase === 'clarity' && simulation.clarity_development_phase) {
      const phase = simulation.clarity_development_phase;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="h-6 w-6 text-purple-500" />
            <h2 className="text-3xl font-bold text-slate-900">{phase.title}</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-slate-900 mb-3">How clarity emerges</h3>
              <ul className="space-y-2">
                {phase.how_clarity_emerges.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <span className="text-purple-600 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-slate-900 mb-3">Signs of clarity</h3>
              <ul className="space-y-2">
                {phase.signs_of_clarity.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
            <h3 className="font-semibold text-slate-900 mb-2">Actions to increase clarity</h3>
            <ul className="space-y-1">
              {phase.actions_to_increase_clarity.map((action, idx) => (
                <li key={idx} className="text-slate-700 text-sm flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
            <p className="text-sm font-medium text-slate-700">
              <strong>When clarity typically forms:</strong> {phase.when_clarity_typically_forms}
            </p>
          </div>
        </div>
      );
    }

    if (currentPhase === 'transition' && simulation.transition_readiness) {
      const phase = simulation.transition_readiness;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-6 w-6 text-green-500" />
            <h2 className="text-3xl font-bold text-slate-900">{phase.title}</h2>
          </div>
          
          <div className="p-6 bg-green-50 rounded-xl border border-green-200 mb-6">
            <p className="text-lg text-slate-700">
              <strong>When to start deciding:</strong> {phase.when_to_start_deciding}
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-slate-900 mb-3">How to transition</h3>
            <ul className="space-y-2">
              {phase.how_to_transition.map((item, idx) => (
                <li key={idx} className="text-slate-700 flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
            <h3 className="font-semibold text-slate-900 mb-2">Decision support resources</h3>
            <ul className="space-y-1">
              {phase.decision_support_resources.map((resource, idx) => (
                <li key={idx} className="text-slate-700 text-sm flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>{resource}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="p-4 bg-purple-50 rounded-xl border border-purple-200">
            <p className="text-sm font-medium text-slate-700">
              <strong>Timeline expectations:</strong> {phase.timeline_expectations}
            </p>
          </div>
        </div>
      );
    }

    return null;
  };

  const handleNext = () => {
    if (currentPhase === 'slides') {
      if (currentSlide < slides.length - 1) {
        setCurrentSlide(prev => prev + 1);
      } else {
        setCurrentPhase('exploration');
        setCurrentSlide(0);
      }
    } else if (currentPhase === 'exploration') {
      setCurrentPhase('foundation');
    } else if (currentPhase === 'foundation') {
      setCurrentPhase('clarity');
    } else if (currentPhase === 'clarity') {
      setCurrentPhase('transition');
    }
  };

  const handlePrevious = () => {
    if (currentPhase === 'transition') {
      setCurrentPhase('clarity');
    } else if (currentPhase === 'clarity') {
      setCurrentPhase('foundation');
    } else if (currentPhase === 'foundation') {
      setCurrentPhase('exploration');
    } else if (currentPhase === 'exploration') {
      setCurrentPhase('slides');
      setCurrentSlide(slides.length - 1);
    } else if (currentPhase === 'slides' && currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  const canGoNext = currentPhase !== 'transition' || (simulation.transition_readiness !== undefined);
  const canGoPrev = currentPhase !== 'slides' || currentSlide > 0;

  const getPhaseLabel = () => {
    if (currentPhase === 'slides') return `Slide ${currentSlide + 1} of ${slides.length}`;
    if (currentPhase === 'exploration') return 'Exploration Phase';
    if (currentPhase === 'foundation') return 'Foundation Building';
    if (currentPhase === 'clarity') return 'Clarity Development';
    if (currentPhase === 'transition') return 'Transition Readiness';
    return '';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/ba-general-y2/results")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Results</span>
            </button>
            
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                <Compass className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                {simulation.title}
              </span>
            </div>

            <div className="w-24"></div>
          </div>
        </div>
      </div>

      {/* Phase Navigation */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <div className="flex gap-2 overflow-x-auto">
            {['slides', 'exploration', 'foundation', 'clarity', 'transition'].map((phase) => {
              const isActive = currentPhase === phase;
              const isAvailable = phase === 'slides' || simulation[`${phase}_phase` as keyof typeof simulation] || 
                (phase === 'transition' && simulation.transition_readiness);
              
              if (!isAvailable) return null;
              
              return (
                <button
                  key={phase}
                  onClick={() => {
                    if (phase === 'slides') {
                      setCurrentPhase('slides');
                      setCurrentSlide(0);
                    } else if (phase === 'exploration') {
                      setCurrentPhase('exploration');
                    } else if (phase === 'foundation') {
                      setCurrentPhase('foundation');
                    } else if (phase === 'clarity') {
                      setCurrentPhase('clarity');
                    } else if (phase === 'transition') {
                      setCurrentPhase('transition');
                    }
                  }}
                  className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition ${
                    isActive
                      ? "bg-blue-500 text-white shadow-md"
                      : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  {phase.charAt(0).toUpperCase() + phase.slice(1).replace('_', ' ')}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-5xl px-4 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentPhase}-${currentSlide}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-3xl p-12 shadow-xl border border-slate-200 min-h-[500px]"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={handlePrevious}
            disabled={!canGoPrev}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition ${
              canGoPrev
                ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                : "bg-slate-50 text-slate-400 cursor-not-allowed"
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
            Previous
          </button>

          <div className="text-sm text-slate-500 font-medium">
            {getPhaseLabel()}
          </div>

          <button
            onClick={handleNext}
            disabled={!canGoNext}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition ${
              canGoNext
                ? "bg-gradient-to-r from-blue-500 to-cyan-500 hover:shadow-lg"
                : "bg-slate-300 cursor-not-allowed"
            }`}
          >
            Next
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Enhanced Sections */}
        {currentPhase === 'slides' && currentSlide === slides.length - 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 space-y-6"
          >
            {simulation.pivot_points && (
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
                <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-[var(--color-electric)]" />
                  {simulation.pivot_points.title}
                </h3>
                <ul className="space-y-2">
                  {simulation.pivot_points.common_pivots.map((pivot, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-700">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>{pivot}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {simulation.parent_conversation && (
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 shadow-lg border border-purple-200">
                <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-600" />
                  {simulation.parent_conversation.title}
                </h3>
                <ul className="space-y-2">
                  {simulation.parent_conversation.key_points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-700">
                      <CheckCircle2 className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {simulation.reality_check && (
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Reality Check</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                    <h4 className="font-semibold text-green-900 mb-3">Ideal Scenario</h4>
                    <ul className="space-y-2">
                      {simulation.reality_check.ideal_scenario.map((item, idx) => (
                        <li key={idx} className="text-sm text-green-800 flex items-start gap-2">
                          <span className="text-green-600 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-amber-50 rounded-xl p-6 border border-amber-200">
                    <h4 className="font-semibold text-amber-900 mb-3">Reality Check</h4>
                    <ul className="space-y-2">
                      {simulation.reality_check.reality_check.map((item, idx) => (
                        <li key={idx} className="text-sm text-amber-800 flex items-start gap-2">
                          <span className="text-amber-600 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="text-sm text-slate-600 mt-4 italic text-center">
                  Both are true. Your experience will be somewhere in between.
                </p>
              </div>
            )}

            {simulation.common_concerns && (
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
                <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-amber-600" />
                  Common Concerns
                </h3>
                <div className="space-y-4">
                  {simulation.common_concerns.map((concern, idx) => (
                    <div key={idx} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                      <p className="font-semibold text-slate-900 mb-2">Q: {concern.question}</p>
                      <p className="text-slate-700">A: {concern.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {simulation.success_redefined && (
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 shadow-lg border border-blue-200">
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  {simulation.success_redefined.title}
                </h3>
                <ul className="space-y-2 mb-4">
                  {simulation.success_redefined.definition.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-700">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm font-medium text-slate-600">
                  Timeline: {simulation.success_redefined.timeline}
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* AI-Enhanced Personalized Insights */}
        {aiDescriptions && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 shadow-lg border border-indigo-200"
          >
            <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-600" />
              Personalized Insights for You
            </h3>
            
            {/* Category-specific AI insight */}
            {aiDescriptions.categoryInsights && aiDescriptions.categoryInsights.find(insight => insight.categoryId === categoryId) && (
              <div className="mb-6 p-4 bg-white rounded-xl border border-indigo-200">
                <h4 className="font-semibold text-slate-900 mb-2">Why This Path Might Fit You:</h4>
                <p className="text-sm text-slate-700 mb-3">
                  {aiDescriptions.categoryInsights.find(insight => insight.categoryId === categoryId)?.summary}
                </p>
                <ul className="space-y-2">
                  {aiDescriptions.categoryInsights.find(insight => insight.categoryId === categoryId)?.why_this_might_fit.map((reason, idx) => (
                    <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                      <span className="text-indigo-600 mt-1">•</span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-indigo-200">
                  <h4 className="font-semibold text-slate-900 mb-2">How to Explore This Path:</h4>
                  <ul className="space-y-2">
                    {aiDescriptions.categoryInsights.find(insight => insight.categoryId === categoryId)?.how_to_explore.map((action, idx) => (
                      <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                        <Compass className="h-4 w-4 text-indigo-600 mt-0.5 flex-shrink-0" />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Foundation snapshot connection */}
            {aiDescriptions.foundationSnapshot && (
              <div className="p-4 bg-white rounded-xl border border-indigo-200">
                <h4 className="font-semibold text-slate-900 mb-2">Your Foundation Context:</h4>
                <p className="text-sm text-slate-700 mb-2">{aiDescriptions.foundationSnapshot.summary}</p>
                <p className="text-xs text-slate-600 italic">
                  This path connects to your overall foundation and exploration pattern. Year 2 is about building, not deciding.
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* Exit Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 bg-white rounded-2xl p-8 shadow-lg border border-slate-200 text-center"
        >
          <p className="text-lg text-slate-700 mb-4">
            Year 2 is about exploration, not decision-making.
          </p>
          <p className="text-slate-600 mb-6">
            Use this time to build foundation and develop clarity. Decisions can come later.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => router.push("/graduate-analytics/ba-general-y2/results")}
              className="px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition"
            >
              Back to Results
            </button>
            <button
              onClick={() => router.push("/graduate-analytics")}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg transition"
            >
              Explore Another Direction
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function BAY2SimulationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading simulation...</p>
        </div>
      </div>
    }>
      <BAY2SimulationPageContent />
    </Suspense>
  );
}
