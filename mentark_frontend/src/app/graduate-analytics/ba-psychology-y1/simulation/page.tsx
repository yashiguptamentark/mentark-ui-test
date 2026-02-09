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
  Star,
  Brain,
  Heart,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import { BAPsychY1Analytics, BAPsychY1CategoryId } from "@/lib/analytics/ba-psychology-y1/types";
import { BA_PSYCH_Y1_SIMULATIONS } from "@/lib/analytics/ba-psychology-y1/content";
import { BAPsychY1AIDescriptions } from "@/lib/ai/baPsychY1AILanguageLayer";

function BAPsychY1SimulationPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("category") as BAPsychY1CategoryId | null;
  
  const [analytics, setAnalytics] = useState<BAPsychY1Analytics | null>(null);
  const [aiDescriptions, setAiDescriptions] = useState<BAPsychY1AIDescriptions | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentPhase, setCurrentPhase] = useState<'slides' | 'orientation' | 'exploration' | 'foundation' | 'transition'>('slides');

  useEffect(() => {
    const storedAnalytics = sessionStorage.getItem("ba-psychology-y1-analytics");
    if (storedAnalytics) {
      try {
        const data = JSON.parse(storedAnalytics);
        setAnalytics(data.analytics || data);
        if (data.ai_descriptions || data.aiDescriptions) {
          setAiDescriptions(data.ai_descriptions || data.aiDescriptions);
        }
      } catch (err) {
        console.error("Failed to parse analytics:", err);
      }
    }
  }, []);

  if (!categoryId || !BA_PSYCH_Y1_SIMULATIONS[categoryId]) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <p className="text-slate-600 mb-4">Invalid category selected</p>
          <button
            onClick={() => router.push("/graduate-analytics/results/ba-psychology-y1")}
            className="px-6 py-3 bg-violet-500 text-white rounded-xl font-medium hover:shadow-lg transition"
          >
            Back to Results
          </button>
        </div>
      </div>
    );
  }

  const simulation = BA_PSYCH_Y1_SIMULATIONS[categoryId];
  const slides = simulation.slides || [];

  const renderContent = () => {
    if (currentPhase === 'slides') {
      if (currentSlide >= slides.length) {
        setCurrentPhase('orientation');
        setCurrentSlide(0);
        return null;
      }
      const slide = slides[currentSlide];
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-violet-500" />
            <span className="text-sm font-medium text-slate-500">{slide.year_range}</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-900">{slide.title}</h2>
          <p className="text-lg text-slate-700 leading-relaxed">{slide.content}</p>
        </div>
      );
    }

    if (currentPhase === 'orientation') {
      const phase = simulation.orientation_phase;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Compass className="h-6 w-6 text-violet-500" />
            <h2 className="text-3xl font-bold text-slate-900">{phase.title}</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-violet-50 rounded-xl border border-violet-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Zap className="h-5 w-5 text-violet-600" />
                Activities
              </h3>
              <ul className="space-y-2">
                {phase.activities.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-violet-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-purple-50 rounded-xl border border-purple-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Target className="h-5 w-5 text-purple-600" />
                Goals
              </h3>
              <ul className="space-y-2">
                {phase.goals.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-pink-50 rounded-xl border border-pink-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-pink-600" />
                Challenges
              </h3>
              <ul className="space-y-2">
                {phase.challenges.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <AlertCircle className="h-4 w-4 text-pink-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      );
    }

    if (currentPhase === 'exploration') {
      const phase = simulation.exploration_phase;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="h-6 w-6 text-amber-500" />
            <h2 className="text-3xl font-bold text-slate-900">{phase.title}</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-amber-50 rounded-xl border border-amber-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Zap className="h-5 w-5 text-amber-600" />
                Activities
              </h3>
              <ul className="space-y-2">
                {phase.activities.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-orange-50 rounded-xl border border-orange-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Target className="h-5 w-5 text-orange-600" />
                Goals
              </h3>
              <ul className="space-y-2">
                {phase.goals.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-red-50 rounded-xl border border-red-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-red-600" />
                Challenges
              </h3>
              <ul className="space-y-2">
                {phase.challenges.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      );
    }

    if (currentPhase === 'foundation') {
      const phase = simulation.foundation_building_phase;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="h-6 w-6 text-blue-500" />
            <h2 className="text-3xl font-bold text-slate-900">{phase.title}</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-blue-50 rounded-xl border border-blue-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Zap className="h-5 w-5 text-blue-600" />
                Activities
              </h3>
              <ul className="space-y-2">
                {phase.activities.map((item, idx) => (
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
                Goals
              </h3>
              <ul className="space-y-2">
                {phase.goals.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-cyan-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-teal-50 rounded-xl border border-teal-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-teal-600" />
                Challenges
              </h3>
              <ul className="space-y-2">
                {phase.challenges.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <AlertCircle className="h-4 w-4 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      );
    }

    if (currentPhase === 'transition') {
      const phase = simulation.transition_to_year2;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Rocket className="h-6 w-6 text-green-500" />
            <h2 className="text-3xl font-bold text-slate-900">{phase.title}</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-green-50 rounded-xl border border-green-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Zap className="h-5 w-5 text-green-600" />
                Activities
              </h3>
              <ul className="space-y-2">
                {phase.activities.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-emerald-50 rounded-xl border border-emerald-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Target className="h-5 w-5 text-emerald-600" />
                Goals
              </h3>
              <ul className="space-y-2">
                {phase.goals.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-lime-50 rounded-xl border border-lime-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-lime-600" />
                Challenges
              </h3>
              <ul className="space-y-2">
                {phase.challenges.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <AlertCircle className="h-4 w-4 text-lime-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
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
        setCurrentPhase('orientation');
        setCurrentSlide(0);
      }
    } else if (currentPhase === 'orientation') {
      setCurrentPhase('exploration');
    } else if (currentPhase === 'exploration') {
      setCurrentPhase('foundation');
    } else if (currentPhase === 'foundation') {
      setCurrentPhase('transition');
    }
  };

  const handlePrevious = () => {
    if (currentPhase === 'transition') {
      setCurrentPhase('foundation');
    } else if (currentPhase === 'foundation') {
      setCurrentPhase('exploration');
    } else if (currentPhase === 'exploration') {
      setCurrentPhase('orientation');
    } else if (currentPhase === 'orientation') {
      setCurrentPhase('slides');
      setCurrentSlide(slides.length - 1);
    } else if (currentPhase === 'slides' && currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  const canGoNext = () => {
    if (currentPhase === 'slides') return true;
    if (currentPhase === 'orientation') return true;
    if (currentPhase === 'exploration') return true;
    if (currentPhase === 'foundation') return true;
    return false;
  };

  const canGoPrevious = () => {
    if (currentPhase === 'slides') return currentSlide > 0;
    return true;
  };

  const phaseTabs = [
    { id: 'slides', label: 'Timeline', icon: <Clock className="h-4 w-4" /> },
    { id: 'orientation', label: 'Orientation', icon: <Compass className="h-4 w-4" /> },
    { id: 'exploration', label: 'Exploration', icon: <Lightbulb className="h-4 w-4" /> },
    { id: 'foundation', label: 'Foundation', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'transition', label: 'Year 2 Prep', icon: <Rocket className="h-4 w-4" /> },
  ];

  const getCategoryIcon = () => {
    switch (categoryId) {
      case 'clinical_psychology': return <Brain className="h-5 w-5" />;
      case 'io_psychology': return <Briefcase className="h-5 w-5" />;
      case 'counseling_psychology': return <Heart className="h-5 w-5" />;
      case 'research_academia': return <GraduationCap className="h-5 w-5" />;
      default: return <Compass className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/results/ba-psychology-y1")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Results</span>
            </button>
            
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 text-white">
                {getCategoryIcon()}
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">
                {simulation.title}
              </span>
            </div>

            <div className="w-20" />
          </div>
        </div>
      </div>

      {/* Phase Navigation Tabs */}
      <div className="bg-gradient-to-r from-violet-50 to-purple-50 border-b border-violet-200">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex gap-2 overflow-x-auto">
            {phaseTabs.map((tab) => {
              const isActive = currentPhase === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    if (tab.id === 'slides') {
                      setCurrentPhase('slides');
                      setCurrentSlide(0);
                    } else {
                      setCurrentPhase(tab.id as typeof currentPhase);
                    }
                  }}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition
                    ${isActive 
                      ? 'bg-violet-500 text-white shadow-md' 
                      : 'bg-white text-slate-600 hover:bg-violet-100 border border-slate-200'
                    }
                  `}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentPhase}-${currentSlide}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 min-h-[400px]"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={handlePrevious}
            disabled={!canGoPrevious()}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition
              ${canGoPrevious()
                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                : 'bg-slate-50 text-slate-400 cursor-not-allowed'
              }
            `}
          >
            <ChevronLeft className="h-5 w-5" />
            Previous
          </button>

          {currentPhase === 'slides' && (
            <div className="flex items-center gap-2">
              {slides.map((_, idx) => (
                <div
                  key={idx}
                  className={`
                    w-2 h-2 rounded-full transition
                    ${idx === currentSlide ? 'bg-violet-500 w-8' : 'bg-slate-300'}
                  `}
                />
              ))}
            </div>
          )}

          <button
            onClick={canGoNext() ? handleNext : () => router.push("/graduate-analytics/results/ba-psychology-y1")}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-violet-500 to-purple-500 hover:shadow-lg transition"
          >
            {currentPhase === 'transition' ? 'Back to Results' : 'Next'}
            {currentPhase !== 'transition' && <ChevronRight className="h-5 w-5" />}
          </button>
        </div>

        {/* Additional Sections */}
        {/* Pivot Points */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 shadow-lg border border-blue-200"
        >
          <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            {simulation.pivot_points.title}
          </h3>
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-slate-900 mb-2">Common Pivots:</h4>
            <ul className="space-y-2">
              {simulation.pivot_points.common_pivots.map((pivot, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-700">
                  <span className="text-blue-600 mt-1">↻</span>
                  <span className="text-sm">{pivot}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-2">Leverage Points:</h4>
            <ul className="space-y-2">
              {simulation.pivot_points.leverage_points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Common Concerns */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-white rounded-2xl p-6 shadow-lg border border-slate-200"
        >
          <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-amber-600" />
            Common Concerns
          </h3>
          <div className="space-y-4">
            {simulation.common_concerns.map((concern, idx) => (
              <div key={idx} className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                <h4 className="font-semibold text-slate-900 mb-2 flex items-start gap-2">
                  <span className="text-amber-600 mt-1">Q:</span>
                  <span>{concern.question}</span>
                </h4>
                <p className="text-sm text-slate-700 flex items-start gap-2">
                  <span className="text-amber-600 mt-1">A:</span>
                  <span>{concern.answer}</span>
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Reality Check */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-white rounded-2xl p-6 shadow-lg border border-slate-200"
        >
          <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-amber-600" />
            Reality Check
          </h3>
          <div className="grid md:grid-cols-2 gap-6 mb-4">
            <div className="p-4 bg-green-50 rounded-xl border border-green-200">
              <h4 className="font-semibold text-slate-900 mb-2">Ideal Scenario</h4>
              <ul className="space-y-1">
                {simulation.reality_check.ideal_scenario.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
              <h4 className="font-semibold text-slate-900 mb-2">Reality Check</h4>
              <ul className="space-y-1">
                {simulation.reality_check.reality_check.map((item, idx) => (
                  <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
            <p className="text-sm font-semibold text-slate-900 mb-1">Timeline Expectations:</p>
            <p className="text-sm text-slate-700">{simulation.reality_check.timeline_expectations}</p>
          </div>
        </motion.div>

        {/* Success Redefined */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 shadow-lg border border-green-200"
        >
          <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            {simulation.success_redefined.title}
          </h3>
          <ul className="space-y-2 mb-4">
            {simulation.success_redefined.definition.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
          <div className="p-4 bg-white rounded-xl border border-green-200">
            <p className="text-sm font-semibold text-slate-900 mb-1">Timeline:</p>
            <p className="text-sm text-slate-700">{simulation.success_redefined.timeline}</p>
          </div>
        </motion.div>

        {/* Parent Conversation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 bg-gradient-to-br from-violet-50 to-purple-50 rounded-2xl p-6 shadow-lg border border-violet-200"
        >
          <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-violet-600" />
            {simulation.parent_conversation.title}
          </h3>
          <ul className="space-y-2">
            {simulation.parent_conversation.key_points.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2 text-slate-700">
                <span className="text-violet-600 mt-1">•</span>
                <span className="text-sm">{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* CTA */}
        <div className="mt-8 text-center">
          <button
            onClick={() => router.push("/graduate-analytics/results/ba-psychology-y1")}
            className="px-8 py-4 bg-gradient-to-r from-violet-500 to-purple-500 text-white rounded-xl font-semibold text-lg hover:shadow-xl transition shadow-lg"
          >
            Back to Results
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BAPsychY1SimulationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-500 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading simulation...</p>
        </div>
      </div>
    }>
      <BAPsychY1SimulationPageContent />
    </Suspense>
  );
}


