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
  GraduationCap,
  Star,
  MapPin,
} from "lucide-react";
import { BAY1Analytics, BAY1CategoryId } from "@/lib/analytics/ba-general-y1/types";
import { BA_Y1_SIMULATIONS } from "@/lib/analytics/ba-general-y1/content";
import { BAY1AIDescriptions } from "@/lib/ai/baY1AILanguageLayer";

function BAY1SimulationPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("category") as BAY1CategoryId | null;
  
  const [analytics, setAnalytics] = useState<BAY1Analytics | null>(null);
  const [aiDescriptions, setAiDescriptions] = useState<BAY1AIDescriptions | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentPhase, setCurrentPhase] = useState<'slides' | 'orientation' | 'exploration' | 'foundation' | 'transition'>('slides');

  useEffect(() => {
    const storedAnalytics = sessionStorage.getItem("ba-y1-analytics");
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

  if (!categoryId || !BA_Y1_SIMULATIONS[categoryId]) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <p className="text-slate-600 mb-4">Invalid category selected</p>
          <button
            onClick={() => router.push("/graduate-analytics/ba-general-y1/results")}
            className="px-6 py-3 bg-emerald-500 text-white rounded-xl font-medium hover:shadow-lg transition"
          >
            Back to Results
          </button>
        </div>
      </div>
    );
  }

  const simulation = BA_Y1_SIMULATIONS[categoryId];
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
            <Clock className="h-5 w-5 text-emerald-500" />
            <span className="text-sm font-medium text-slate-500">{slide.year_range}</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-900">{slide.title}</h2>
          <p className="text-lg text-slate-700 leading-relaxed">{slide.content}</p>
        </div>
      );
    }

    if (currentPhase === 'orientation' && simulation.orientation_phase) {
      const phase = simulation.orientation_phase;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Compass className="h-6 w-6 text-emerald-500" />
            <h2 className="text-3xl font-bold text-slate-900">{phase.title}</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-emerald-50 rounded-xl border border-emerald-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Rocket className="h-5 w-5 text-emerald-600" />
                What orientation looks like
              </h3>
              <ul className="space-y-2">
                {phase.what_orientation_looks_like.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-teal-50 rounded-xl border border-teal-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-teal-600" />
                Understanding BA General
              </h3>
              <ul className="space-y-2">
                {phase.understanding_ba_general.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-green-50 rounded-xl border border-green-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Target className="h-5 w-5 text-green-600" />
                Building basic habits
              </h3>
              <ul className="space-y-2">
                {phase.building_basic_habits.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-cyan-50 rounded-xl border border-cyan-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-cyan-600" />
                Exploring subjects
              </h3>
              <ul className="space-y-2">
                {phase.exploring_subjects.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-cyan-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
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
                Trying different activities
              </h3>
              <ul className="space-y-2">
                {phase.trying_different_activities.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-cyan-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-purple-50 rounded-xl border border-purple-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-purple-600" />
                Discovering interests
              </h3>
              <ul className="space-y-2">
                {phase.discovering_interests.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-green-50 rounded-xl border border-green-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Users className="h-5 w-5 text-green-600" />
                Building connections
              </h3>
              <ul className="space-y-2">
                {phase.building_connections.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {phase.passion_skills_exploration && phase.passion_skills_exploration.length > 0 && (
            <div className="p-6 bg-amber-50 rounded-xl border border-amber-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Star className="h-5 w-5 text-amber-600" />
                Passion & Skills Exploration
              </h3>
              <ul className="space-y-2">
                {phase.passion_skills_exploration.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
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
                <Target className="h-5 w-5 text-green-600" />
                What foundation building looks like
              </h3>
              <ul className="space-y-2">
                {phase.what_foundation_building_looks_like.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-emerald-50 rounded-xl border border-emerald-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Zap className="h-5 w-5 text-emerald-600" />
                Developing skills
              </h3>
              <ul className="space-y-2">
                {phase.developing_skills.map((skill, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-teal-50 rounded-xl border border-teal-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-teal-600" />
                Building habits
              </h3>
              <ul className="space-y-2">
                {phase.building_habits.map((habit, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span>{habit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-cyan-50 rounded-xl border border-cyan-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Compass className="h-5 w-5 text-cyan-600" />
                Creating structure
              </h3>
              <ul className="space-y-2">
                {phase.creating_structure.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-cyan-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {phase.passion_skills_development && phase.passion_skills_development.length > 0 && (
            <div className="p-6 bg-amber-50 rounded-xl border border-amber-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Star className="h-5 w-5 text-amber-600" />
                Passion & Skills Development
              </h3>
              <ul className="space-y-2">
                {phase.passion_skills_development.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      );
    }

    if (currentPhase === 'transition' && simulation.transition_to_year2) {
      const phase = simulation.transition_to_year2;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-6 w-6 text-purple-500" />
            <h2 className="text-3xl font-bold text-slate-900">{phase.title}</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-purple-50 rounded-xl border border-purple-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Compass className="h-5 w-5 text-purple-600" />
                What transition looks like
              </h3>
              <ul className="space-y-2">
                {phase.what_transition_looks_like.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-blue-50 rounded-xl border border-blue-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Rocket className="h-5 w-5 text-blue-600" />
                Carrying forward learnings
              </h3>
              <ul className="space-y-2">
                {phase.carrying_forward_learnings.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-green-50 rounded-xl border border-green-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Target className="h-5 w-5 text-green-600" />
                Preparing for Year 2
              </h3>
              <ul className="space-y-2">
                {phase.preparing_for_year2.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 bg-cyan-50 rounded-xl border border-cyan-200">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-cyan-600" />
                Maintaining exploration mindset
              </h3>
              <ul className="space-y-2">
                {phase.maintaining_exploration_mindset.map((item, idx) => (
                  <li key={idx} className="text-slate-700 flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-cyan-600 mt-0.5 flex-shrink-0" />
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
    if (currentPhase === 'slides') return currentSlide < slides.length - 1;
    if (currentPhase === 'orientation') return true;
    if (currentPhase === 'exploration') return true;
    if (currentPhase === 'foundation') return true;
    return false;
  };

  const canGoPrevious = () => {
    if (currentPhase === 'slides') return currentSlide > 0;
    if (currentPhase === 'orientation') return true;
    if (currentPhase === 'exploration') return true;
    if (currentPhase === 'foundation') return true;
    return false;
  };

  const phaseTabs = [
    { id: 'slides', label: 'Overview', icon: <Compass className="h-4 w-4" /> },
    { id: 'orientation', label: 'Orientation', icon: <GraduationCap className="h-4 w-4" /> },
    { id: 'exploration', label: 'Exploration', icon: <Sparkles className="h-4 w-4" /> },
    { id: 'foundation', label: 'Foundation', icon: <Rocket className="h-4 w-4" /> },
    { id: 'transition', label: 'Transition', icon: <TrendingUp className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/ba-general-y1/results")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Results</span>
            </button>
            
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                <Compass className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                {simulation.title}
              </span>
            </div>

            <div className="w-20" />
          </div>
        </div>
      </div>

      {/* Phase Navigation Tabs */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200">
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
                      ? 'bg-emerald-500 text-white shadow-md' 
                      : 'bg-white text-slate-600 hover:bg-emerald-100 border border-slate-200'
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
            className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200 min-h-[500px]"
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
                    ${idx === currentSlide ? 'bg-emerald-500 w-8' : 'bg-slate-300'}
                  `}
                />
              ))}
            </div>
          )}

          <button
            onClick={handleNext}
            disabled={!canGoNext() && currentPhase === 'transition'}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition
              ${canGoNext() || currentPhase === 'transition'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:shadow-lg'
                : 'bg-slate-300 cursor-not-allowed'
              }
            `}
          >
            {currentPhase === 'transition' ? 'Back to Results' : 'Next'}
            {currentPhase !== 'transition' && <ChevronRight className="h-5 w-5" />}
          </button>
        </div>

        {/* Year 1 Exploration Activities */}
        {simulation.year1_exploration_activities && simulation.year1_exploration_activities.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 shadow-lg border border-blue-200"
          >
            <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Compass className="h-5 w-5 text-blue-600" />
              Year 1 Exploration Activities
            </h3>
            <div className="grid md:grid-cols-2 gap-3">
              {simulation.year1_exploration_activities.map((activity, idx) => (
                <div key={idx} className="flex items-start gap-2 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{activity}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Passion & Skills Alignment */}
        {simulation.passion_skills_alignment && simulation.passion_skills_alignment.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 shadow-lg border border-green-200"
          >
            <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Star className="h-5 w-5 text-green-600" />
              Passion & Skills Alignment
            </h3>
            <ul className="space-y-2">
              {simulation.passion_skills_alignment.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Parent Conversation */}
        {simulation.parent_conversation && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 shadow-lg border border-purple-200"
          >
            <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
              <Users className="h-5 w-5 text-purple-600" />
              {simulation.parent_conversation.title}
            </h3>
            <ul className="space-y-2">
              {simulation.parent_conversation.key_points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-700">
                  <span className="text-purple-600 mt-1">•</span>
                  <span className="text-sm">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Pivot Points */}
        {simulation.pivot_points && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 shadow-lg border border-blue-200"
          >
            <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              {simulation.pivot_points.title}
            </h3>
            <ul className="space-y-2">
              {simulation.pivot_points.common_pivots.map((pivot, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-700">
                  <span className="text-blue-600 mt-1">↻</span>
                  <span className="text-sm">{pivot}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Common Concerns */}
        {simulation.common_concerns && simulation.common_concerns.length > 0 && (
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
        )}

        {/* Reality Check */}
        {simulation.reality_check && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-white rounded-2xl p-6 shadow-lg border border-slate-200"
          >
            <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-amber-600" />
              Reality Check
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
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
          </motion.div>
        )}

        {/* Success Redefined */}
        {simulation.success_redefined && (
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
            {simulation.success_redefined.timeline && (
              <div className="mt-4 p-4 bg-white rounded-xl border border-green-200">
                <p className="text-sm font-semibold text-slate-900 mb-1">Timeline:</p>
                <p className="text-sm text-slate-700">{simulation.success_redefined.timeline}</p>
              </div>
            )}
          </motion.div>
        )}

        {/* Success Indicators */}
        {simulation.success_indicators && simulation.success_indicators.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-lg border border-emerald-200"
          >
            <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              Success Indicators
            </h3>
            <ul className="space-y-2">
              {simulation.success_indicators.map((indicator, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{indicator}</span>
                </li>
              ))}
            </ul>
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
                  This path connects to your overall foundation and exploration pattern. Year 1 is about discovery, not decisions.
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* CTA */}
        <div className="mt-8 text-center">
          <button
            onClick={() => router.push("/graduate-analytics/ba-general-y1/results")}
            className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold text-lg hover:shadow-xl transition shadow-lg"
          >
            Back to Results
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BAY1SimulationPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading simulation...</p>
        </div>
      </div>
    }>
      <BAY1SimulationPageContent />
    </Suspense>
  );
}

