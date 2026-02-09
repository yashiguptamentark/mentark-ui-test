"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, TrendingUp, Target, Sparkles, Info, ChevronLeft, ChevronRight } from "lucide-react";

interface StimulationPhase {
  title: string;
  subtitle: string;
  content: string;
  icon: React.ReactNode;
  timeRange: string;
}

interface StimulationPathSliderProps {
  stimulationId: string;
  stimulationName: string;
  description: string;
  gradient: string;
  icon: string;
  score?: number;
  phases: {
    early_phase: string;
    mid_phase: string;
    longer_view: string;
  };
  enhancedPhases?: {
    early_phase: string;
    mid_phase: string;
    longer_view: string;
  };
}

export function StimulationPathSlider({
  stimulationId,
  stimulationName,
  description,
  gradient,
  icon,
  score,
  phases,
  enhancedPhases,
}: StimulationPathSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Use enhanced phases if available, otherwise use base phases
  const displayPhases = enhancedPhases || phases;

  const slideData: StimulationPhase[] = [
    {
      title: "Early Phase",
      subtitle: "0-1 Year Transition",
      content: displayPhases.early_phase,
      icon: <Clock className="h-6 w-6" />,
      timeRange: "0-12 months",
    },
    {
      title: "Mid Phase",
      subtitle: "2-4 Years Growth",
      content: displayPhases.mid_phase,
      icon: <TrendingUp className="h-6 w-6" />,
      timeRange: "2-4 years",
    },
    {
      title: "Longer View",
      subtitle: "5-8 Years Evolution",
      content: displayPhases.longer_view,
      icon: <Target className="h-6 w-6" />,
      timeRange: "5-8 years",
    },
  ];

  const currentSlideData = slideData[currentSlide];

  const handleNext = () => {
    if (currentSlide < slideData.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handlePrevious = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleSlideClick = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="w-full">
      {/* Path Header with Analytics Score */}
      <div className={`bg-gradient-to-r ${gradient} rounded-2xl p-6 text-white mb-6 shadow-lg`}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="text-5xl bg-white/20 backdrop-blur-sm rounded-xl p-3">
              {icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-2xl font-bold">{stimulationName}</h3>
                {score !== undefined && (
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                    {Math.round(score * 100)}% alignment
                  </span>
                )}
              </div>
              <p className="text-white/90 text-sm leading-relaxed">{description}</p>
            </div>
          </div>
          {enhancedPhases && (
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1.5">
              <Sparkles className="h-4 w-4" />
              <span className="text-xs font-medium">AI Enhanced</span>
            </div>
          )}
        </div>
      </div>

      {/* Slide Navigation Dots */}
      <div className="flex justify-center items-center gap-3 mb-6">
        {slideData.map((slide, idx) => (
          <button
            key={idx}
            onClick={() => handleSlideClick(idx)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
              currentSlide === idx
                ? `bg-gradient-to-r ${gradient} text-white shadow-lg scale-105`
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <span className="text-sm font-semibold">{slide.title}</span>
            <span className="text-xs opacity-80">{slide.timeRange}</span>
          </button>
        ))}
      </div>

      {/* Current Slide Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -50, scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="bg-white rounded-2xl shadow-xl border-2 border-slate-200 overflow-hidden"
        >
          {/* Slide Header */}
          <div className={`bg-gradient-to-r ${gradient} p-6 text-white`}>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                {currentSlideData.icon}
              </div>
              <div className="flex-1">
                <h4 className="text-2xl font-bold mb-1">{currentSlideData.title}</h4>
                <p className="text-white/90 text-sm">{currentSlideData.subtitle}</p>
              </div>
              <div className="text-white/70 text-sm font-medium">
                {currentSlide + 1} / {slideData.length}
              </div>
            </div>
          </div>

          {/* Slide Content */}
          <div className="p-8">
            <div className="max-w-3xl mx-auto">
              <p className="text-lg text-slate-700 leading-relaxed whitespace-pre-line">
                {currentSlideData.content}
              </p>
              
              {/* Show base text if enhanced */}
              {enhancedPhases && (
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <div className="flex items-start gap-3 bg-slate-50 rounded-xl p-4">
                    <Info className="h-5 w-5 text-slate-500 mt-0.5 flex-shrink-0" />
                    <div className="text-sm text-slate-600">
                      <p className="font-semibold mb-1 text-slate-700">AI-Enhanced Insight</p>
                      <p className="leading-relaxed">
                        This content has been enhanced using AI to provide more context and clarity based on your analytics profile.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls - mobile friendly */}
      <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Progress dots */}
        <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
          {slideData.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleSlideClick(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                currentSlide === idx
                  ? `bg-gradient-to-r ${gradient} w-8 scale-110`
                  : "bg-slate-300 hover:bg-slate-400"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Previous / Next buttons */}
        <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
          <button
            onClick={handlePrevious}
            disabled={currentSlide === 0}
            className="flex w-full items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl sm:w-auto sm:justify-start"
          >
            <ChevronLeft className="h-5 w-5" />
            Previous Phase
          </button>

          <button
            onClick={handleNext}
            disabled={currentSlide === slideData.length - 1}
            className={`flex w-full items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r ${gradient} text-white font-semibold hover:shadow-xl transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed sm:w-auto sm:justify-end`}
          >
            Next Phase
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="mt-4">
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <motion.div
            className={`h-full bg-gradient-to-r ${gradient}`}
            initial={{ width: 0 }}
            animate={{ width: `${((currentSlide + 1) / slideData.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
    </div>
  );
}

