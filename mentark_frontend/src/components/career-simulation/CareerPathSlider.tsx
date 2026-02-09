"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Database, Layers, TrendingUp, Code } from "lucide-react";
import { CareerPath, CareerStage } from "@/lib/career-paths/types";

interface CareerPathSliderProps {
  path: CareerPath;
  alignment: 'strong' | 'moderate' | 'exploratory';
  alignmentColor: string;
  onBack?: () => void;
  backLabel?: string;
}

export default function CareerPathSlider({
  path,
  alignment,
  alignmentColor,
  onBack,
  backLabel = 'Back',
}: CareerPathSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Create slides from career stages
  const slides = [
    // Intro slide
    {
      type: 'intro' as const,
      title: path.path_name,
      subtitle: `Your ${alignment === 'strong' ? 'Strongly Aligned' : alignment === 'moderate' ? 'Moderately Aligned' : 'Exploratory'} Career Path`,
      content: path.why_this_path_aligns,
      learningCurve: path.learning_curve_summary,
      frictionPoints: path.potential_friction_points || [],
    },
    // Stage slides
    ...path.career_stages.map((stage, idx) => ({
      type: 'stage' as const,
      stage,
      stageNumber: idx + 1,
    })),
    // Summary slide
    {
      type: 'summary' as const,
      learningCurve: path.learning_curve_summary,
      frictionPoints: path.potential_friction_points || [],
      totalStages: path.career_stages.length,
    },
  ];

  const currentSlideData = slides[currentSlide];
  const totalSlides = slides.length;
  const progress = ((currentSlide + 1) / totalSlides) * 100;

  const handleNext = () => {
    if (currentSlide < totalSlides - 1) {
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

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && currentSlide > 0) {
        setCurrentSlide(currentSlide - 1);
      } else if (e.key === 'ArrowRight' && currentSlide < totalSlides - 1) {
        setCurrentSlide(currentSlide + 1);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSlide, totalSlides]);

  const renderSlide = () => {
    if (!currentSlideData) return null;

    switch (currentSlideData.type) {
      case 'intro':
        return (
          <div className="text-center space-y-6 sm:space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4 sm:space-y-6"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">{currentSlideData.title}</h2>
              <p className="text-lg sm:text-xl md:text-2xl text-white/95 font-medium">{currentSlideData.subtitle}</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 text-left space-y-5 sm:space-y-6 border border-white/20 shadow-xl"
            >
              <p className="text-white/95 text-base sm:text-lg md:text-xl leading-relaxed sm:leading-loose">{currentSlideData.content}</p>
              {currentSlideData.learningCurve && (
                <div className="border-t border-white/30 pt-5 sm:pt-6">
                  <h3 className="text-white font-bold text-lg sm:text-xl mb-3 sm:mb-4">Learning Curve</h3>
                  <p className="text-white/90 text-sm sm:text-base md:text-lg leading-relaxed">{currentSlideData.learningCurve}</p>
                </div>
              )}
            </motion.div>
          </div>
        );

      case 'stage':
        const { stage, stageNumber } = currentSlideData;
        return (
          <div className="space-y-6 sm:space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center space-y-3 sm:space-y-4"
            >
              <div className="inline-block px-4 sm:px-5 py-2 sm:py-2.5 bg-white/20 backdrop-blur-md rounded-full border border-white/30 shadow-lg">
                <span className="text-white font-bold text-sm sm:text-base">Stage {stageNumber} of {path.career_stages.length}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">{stage.role_title}</h2>
              {stageNumber > 1 && (
                <p className="text-white/90 text-sm sm:text-base font-medium">Transition at ~{Math.round((stageNumber - 1) * 2.5)} years</p>
              )}
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl sm:rounded-3xl p-6 sm:p-8 space-y-6 sm:space-y-8 border border-white/20 shadow-xl"
            >
              <div>
                <h3 className="text-white font-bold text-lg sm:text-xl mb-3 sm:mb-4">Role Description</h3>
                <p className="text-white/95 text-sm sm:text-base md:text-lg leading-relaxed sm:leading-loose">{stage.role_description}</p>
              </div>

              {stage.tools_used && stage.tools_used.length > 0 && (
                <div>
                  <h3 className="text-white font-bold text-base sm:text-lg mb-3 sm:mb-4 flex items-center gap-2">
                    <Code className="h-4 w-4 sm:h-5 sm:w-5" />
                    Tools & Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {stage.tools_used.map((tool, idx) => (
                      <span
                        key={idx}
                        className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white/20 backdrop-blur-md rounded-full text-white text-xs sm:text-sm font-medium border border-white/30 shadow-sm hover:bg-white/30 transition-colors"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {stage.technical_skills_developed && stage.technical_skills_developed.length > 0 && (
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <h3 className="text-white font-bold text-sm sm:text-base mb-3 flex items-center gap-2">
                      <Database className="h-4 w-4 sm:h-5 sm:w-5" />
                      Technical Skills
                    </h3>
                    <ul className="space-y-1.5 sm:space-y-2">
                      {stage.technical_skills_developed.map((skill, idx) => (
                        <li key={idx} className="text-white/90 text-xs sm:text-sm leading-relaxed">• {skill}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {stage.cognitive_skills_used && stage.cognitive_skills_used.length > 0 && (
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <h3 className="text-white font-bold text-sm sm:text-base mb-3 flex items-center gap-2">
                      <Layers className="h-4 w-4 sm:h-5 sm:w-5" />
                      Cognitive Skills
                    </h3>
                    <ul className="space-y-1.5 sm:space-y-2">
                      {stage.cognitive_skills_used.map((skill, idx) => (
                        <li key={idx} className="text-white/90 text-xs sm:text-sm leading-relaxed">• {skill.replace(/_/g, ' ')}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {stage.soft_skills_used && stage.soft_skills_used.length > 0 && (
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <h3 className="text-white font-bold text-sm sm:text-base mb-3 flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" />
                      Soft Skills
                    </h3>
                    <ul className="space-y-1.5 sm:space-y-2">
                      {stage.soft_skills_used.map((skill, idx) => (
                        <li key={idx} className="text-white/90 text-xs sm:text-sm leading-relaxed">• {skill}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {stage.actionable_insights && (
                <div className="bg-white/15 backdrop-blur-md rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-white/30 shadow-lg">
                  <h3 className="text-white font-bold text-base sm:text-lg mb-4 sm:mb-5">Actionable Insights</h3>
                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 text-sm sm:text-base">
                    <div>
                      <h4 className="text-white/95 font-semibold mb-2 sm:mb-3">What to Learn</h4>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {stage.actionable_insights.what_to_learn.map((item, idx) => (
                          <li key={idx} className="text-white/90 leading-relaxed">• {item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-white/95 font-semibold mb-2 sm:mb-3">Skills to Develop</h4>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {stage.actionable_insights.skills_to_develop.map((skill, idx) => (
                          <li key={idx} className="text-white/90 leading-relaxed">• {skill}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-white/30">
                    <p className="text-white/95 text-sm sm:text-base font-medium">
                      <strong className="font-bold">Transition Timing:</strong> {stage.actionable_insights.transition_timing}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        );

      case 'summary':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center space-y-6 sm:space-y-8"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6 leading-tight">Career Path Summary</h2>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 space-y-5 sm:space-y-6 text-left border border-white/20 shadow-xl">
              <div>
                <h3 className="text-white font-bold text-lg sm:text-xl mb-3 sm:mb-4">Learning Curve</h3>
                <p className="text-white/95 text-sm sm:text-base md:text-lg leading-relaxed sm:leading-loose">{currentSlideData.learningCurve}</p>
              </div>
              {currentSlideData.frictionPoints.length > 0 && (
                <div>
                  <h3 className="text-white font-bold text-lg sm:text-xl mb-3 sm:mb-4">Potential Areas of Focus</h3>
                  <ul className="space-y-2 sm:space-y-3">
                    {currentSlideData.frictionPoints.map((point, idx) => (
                      <li key={idx} className="text-white/90 text-sm sm:text-base leading-relaxed">• {point}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="pt-4 sm:pt-5 border-t border-white/30">
                <p className="text-white/95 text-sm sm:text-base font-medium">
                  This path includes {currentSlideData.totalStages} career stages with realistic transitions based on your profile.
                </p>
              </div>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {onBack && (
              <button
                onClick={onBack}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/50 transition-all font-medium text-sm sm:text-base"
              >
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="hidden sm:inline">{backLabel}</span>
                <span className="sm:hidden">Back</span>
              </button>
            )}
            <div className="text-center flex-1">
              <h1 className="text-lg sm:text-xl font-bold text-white">Career Path Journey</h1>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">Slide {currentSlide + 1} of {totalSlides}</p>
            </div>
            <div className={onBack ? "w-24 sm:w-32" : "w-0"}></div>
          </div>
        </div>
      </div>

      {/* Slide Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 50, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className={`bg-gradient-to-br ${alignmentColor} rounded-3xl sm:rounded-[2rem] shadow-2xl overflow-hidden min-h-[500px] sm:min-h-[650px] border border-white/10`}
          >
            <div className="p-6 sm:p-8 md:p-12 lg:p-16">
              {renderSlide()}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="mt-6 sm:mt-8">
          <div className="h-2.5 bg-slate-700/50 rounded-full overflow-hidden backdrop-blur-sm">
            <motion.div
              className={`h-full bg-gradient-to-r ${alignmentColor} rounded-full shadow-lg`}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
          <p className="text-xs text-slate-400 mt-2 text-center">{Math.round(progress)}% complete</p>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between mt-8 sm:mt-10 gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentSlide === 0}
            className="flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 text-slate-200 font-semibold hover:bg-slate-800 hover:text-white hover:border-slate-600 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg text-sm sm:text-base min-w-[100px] sm:min-w-[120px] justify-center"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="hidden sm:inline">Previous</span>
            <span className="sm:hidden">Prev</span>
          </button>

          {/* Slide Dots */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-1 justify-center max-w-md overflow-x-auto px-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleSlideClick(idx)}
                className={`rounded-full transition-all duration-300 ${
                  currentSlide === idx
                    ? `bg-gradient-to-r ${alignmentColor} w-8 sm:w-10 h-2.5 sm:h-3 scale-110 shadow-lg`
                    : "bg-slate-600 hover:bg-slate-500 w-2 h-2 sm:w-2.5 sm:h-2.5"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={currentSlide === totalSlides - 1}
            className={`flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl bg-gradient-to-r ${alignmentColor} text-white font-semibold hover:shadow-2xl hover:scale-105 transition-all shadow-lg disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 text-sm sm:text-base min-w-[100px] sm:min-w-[120px] justify-center`}
          >
            <span className="hidden sm:inline">Next</span>
            <span className="sm:hidden">Next</span>
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
        
        {/* Keyboard hint for mobile */}
        <p className="text-xs text-slate-500 text-center mt-4 sm:hidden">
          Swipe left/right or use arrow buttons to navigate
        </p>
      </div>
    </div>
  );
}

