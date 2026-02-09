"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  Zap,
  ChevronRight,
  CheckCircle2,
  Users,
} from "lucide-react";
import { getSimulationPathById, SimulationPath } from "@/lib/data/commerce-content";
import { getBBASimulationPathById, SimulationPath as BBASimulationPath } from "@/lib/data/bba-content";
import { getBScPhysicsSimulationPathById, BScPhysicsSimulationPath } from "@/lib/data/bsc-physics-content";
import { getBScBiologySimulationPathById, BScBiologySimulationPath } from "@/lib/data/bsc-biology-content";
import { getBScChemistrySimulationPathById, BScChemistrySimulationPath } from "@/lib/data/bsc-chemistry-content";

function SimulationPathContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [path, setPath] = useState<SimulationPath | BBASimulationPath | BScPhysicsSimulationPath | BScBiologySimulationPath | null>(null);
  const [currentSlide, setCurrentSlide] = useState(1);

  useEffect(() => {
    const pathId = searchParams?.get("path");
    const branch = searchParams?.get("branch") || "COMMERCE";
    const year = searchParams?.get("year") ? parseInt(searchParams.get("year")!) : null;
    
    if (pathId) {
      const year = searchParams?.get("year") ? parseInt(searchParams.get("year")!) : null;
      
      // Try to find path based on branch
      let foundPath: SimulationPath | BBASimulationPath | BScPhysicsSimulationPath | BScBiologySimulationPath | null = null;
      if (branch === "BBA") {
        foundPath = getBBASimulationPathById(pathId) || null;
      } else if (branch === "BSC_PHYSICS") {
        foundPath = getBScPhysicsSimulationPathById(pathId) || null;
      } else if (branch === "BSC_BIOLOGY") {
        foundPath = getBScBiologySimulationPathById(pathId, year || undefined) || null;
      } else if (branch === "BSC_CHEMISTRY") {
        foundPath = getBScChemistrySimulationPathById(pathId) || null;
      } else {
        foundPath = getSimulationPathById(pathId) || null;
      }
      
      if (foundPath) {
        setPath(foundPath);
      }
    }
  }, [searchParams]);

  if (!path) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <p className="text-red-600 mb-4">Path not found</p>
            <button
            onClick={() => {
              const branch = searchParams?.get("branch") || "COMMERCE";
              const year = searchParams?.get("year");
              router.push(`/graduate-analytics/simulation/select?branch=${branch}${year ? `&year=${year}` : ''}`);
            }}
            className="px-6 py-3 rounded-xl bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition shadow-lg hover:shadow-xl"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Determine path type
  const branch = searchParams?.get("branch") || "COMMERCE";
  const year = searchParams?.get("year") ? parseInt(searchParams.get("year")!) : null;
  
  // Check if path has slides property (only SimulationPath, not BBASimulationPath)
  const hasSlides = 'slides' in path && path.slides !== undefined;
  
  // BBA simulation paths now have slides, but check if they exist
  if (!hasSlides) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => router.back()}
            className="mb-8 flex items-center gap-2 text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-5 w-5" />
            Back
          </button>
          <div className="bg-white rounded-2xl p-8 text-center">
            <h1 className="text-2xl font-bold mb-4">Simulation Path Not Available</h1>
            <p className="text-slate-600">This simulation path is not yet available. Please check back later.</p>
          </div>
        </div>
      </div>
    );
  }
  
  // At this point, we know slides exist (checked above)
  const slidesData = path.slides!;
  
  const isYear1 = slidesData.slide5 !== undefined;
  const isBBAYear1 = branch === "BBA" && year === 1;
  const isBBAYear2 = branch === "BBA" && year === 2;
  const isBBAYear3 = branch === "BBA" && year === 3;
  const isPhysicsYear1 = branch === "BSC_PHYSICS" && year === 1;
  
  const slides = isBBAYear1 ? [
    {
      number: 1,
      title: "What This Feels Like Now",
      subtitle: "Current experience",
      icon: <Clock className="h-6 w-6" />,
      content: slidesData.slide1,
      color: "from-blue-500 to-cyan-500",
    },
    {
      number: 2,
      title: "What Slowly Becomes Normal",
      subtitle: "Over time",
      icon: <TrendingDown className="h-6 w-6" />,
      content: slidesData.slide2,
      color: "from-purple-500 to-pink-500",
    },
    {
      number: 3,
      title: "One Thing to Be Mindful Of",
      subtitle: "Important awareness",
      icon: <AlertTriangle className="h-6 w-6" />,
      content: slidesData.slide3,
      color: "from-orange-500 to-red-500",
    },
  ] : isBBAYear2 ? [
    {
      number: 1,
      title: "What Starts Forming",
      subtitle: "0–6 months",
      icon: <Clock className="h-6 w-6" />,
      content: slidesData.slide1,
      color: "from-indigo-500 to-purple-500",
    },
    {
      number: 2,
      title: "Momentum Pattern",
      subtitle: "6–18 months",
      icon: <TrendingDown className="h-6 w-6" />,
      content: slidesData.slide2,
      color: "from-green-500 to-teal-500",
    },
    {
      number: 3,
      title: "Early Risk to Watch",
      subtitle: "Important awareness",
      icon: <AlertTriangle className="h-6 w-6" />,
      content: slidesData.slide3,
      color: "from-orange-500 to-red-500",
    },
  ] : isBBAYear3 ? [
    {
      number: 1,
      title: "Short-Term Reality",
      subtitle: "0–6 months",
      icon: <Clock className="h-6 w-6" />,
      content: slidesData.slide1,
      color: "from-purple-500 to-indigo-500",
    },
    {
      number: 2,
      title: "Mid-Term Pattern",
      subtitle: "6–24 months",
      icon: <TrendingDown className="h-6 w-6" />,
      content: slidesData.slide2,
      color: "from-blue-500 to-cyan-500",
    },
    {
      number: 3,
      title: "Hidden Cost",
      subtitle: "What often goes unnoticed",
      icon: <AlertTriangle className="h-6 w-6" />,
      content: slidesData.slide3,
      color: "from-amber-500 to-orange-500",
    },
    {
      number: 4,
      title: "What Typically Breaks First",
      subtitle: "If this path becomes stressful",
      icon: <Zap className="h-6 w-6" />,
      content: slidesData.slide4,
      color: "from-red-500 to-rose-500",
    },
  ] : isPhysicsYear1 ? [
    {
      number: 1,
      title: "Path Context & Entry",
      subtitle: "0–3 months: How you start",
      icon: <Clock className="h-6 w-6" />,
      content: slidesData.slide1,
      color: "from-blue-500 to-indigo-600",
    },
    {
      number: 2,
      title: "Short-Term Experience",
      subtitle: "3–12 months: Early learning",
      icon: <TrendingDown className="h-6 w-6" />,
      content: slidesData.slide2,
      color: "from-purple-500 to-violet-600",
    },
    {
      number: 3,
      title: "Mid-Term Pattern",
      subtitle: "12–24 months: Growth & decisions",
      icon: <ChevronRight className="h-6 w-6" />,
      content: slidesData.slide3,
      color: "from-emerald-500 to-teal-600",
    },
    {
      number: 4,
      title: "Hidden Cost",
      subtitle: "What you sacrifice (the truth)",
      icon: <AlertTriangle className="h-6 w-6" />,
      content: slidesData.slide4,
      color: "from-amber-500 to-orange-600",
    },
    {
      number: 5,
      title: "What Typically Breaks First",
      subtitle: "The real challenge",
      icon: <Zap className="h-6 w-6" />,
      content: slidesData.slide5!,
      color: "from-red-500 to-rose-600",
    },
  ] : isYear1 ? [
    {
      number: 1,
      title: "Path Context",
      subtitle: "Commonly observed pattern",
      icon: <Clock className="h-6 w-6" />,
      content: slidesData.slide1,
      color: "from-blue-500 to-cyan-500",
    },
    {
      number: 2,
      title: "Short-Term",
      subtitle: "3–6 months",
      icon: <Clock className="h-6 w-6" />,
      content: slidesData.slide2,
      color: "from-purple-500 to-pink-500",
    },
    {
      number: 3,
      title: "Mid-Term",
      subtitle: "1 year",
      icon: <TrendingDown className="h-6 w-6" />,
      content: slidesData.slide3,
      color: "from-orange-500 to-red-500",
    },
    {
      number: 4,
      title: "Hidden Cost",
      subtitle: "What often goes unnoticed",
      icon: <AlertTriangle className="h-6 w-6" />,
      content: slidesData.slide4,
      color: "from-yellow-500 to-amber-500",
    },
    {
      number: 5,
      title: "What Breaks First",
      subtitle: "If this path becomes stressful",
      icon: <Zap className="h-6 w-6" />,
      content: slidesData.slide5!,
      color: "from-red-500 to-rose-500",
    },
  ] : [
    {
      number: 1,
      title: "Short-Term Experience",
      subtitle: "0–6 months",
      icon: <Clock className="h-6 w-6" />,
      content: slidesData.slide1,
      color: "from-blue-500 to-cyan-500",
    },
    {
      number: 2,
      title: "Mid-Term Pattern",
      subtitle: "6–18 months",
      icon: <TrendingDown className="h-6 w-6" />,
      content: slidesData.slide2,
      color: "from-purple-500 to-pink-500",
    },
    {
      number: 3,
      title: "Hidden Cost",
      subtitle: "What to watch for",
      icon: <AlertTriangle className="h-6 w-6" />,
      content: slidesData.slide3,
      color: "from-orange-500 to-red-500",
    },
    {
      number: 4,
      title: "What Typically Breaks First",
      subtitle: "Common friction point",
      icon: <Zap className="h-6 w-6" />,
      content: slidesData.slide4,
      color: "from-yellow-500 to-amber-500",
    },
  ];

  const currentSlideData = slides[currentSlide - 1];
  const progress = (currentSlide / slides.length) * 100;

  const handleNext = () => {
    if (currentSlide < slides.length) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handlePrevious = () => {
    if (currentSlide > 1) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-emerald-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                const branch = searchParams?.get("branch") || "COMMERCE";
                const year = searchParams?.get("year");
                router.push(`/graduate-analytics/simulation/select?branch=${branch}${year ? `&year=${year}` : ''}`);
              }}
              className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 transition font-medium"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="hidden sm:inline">Back to Paths</span>
            </button>
            <div className="text-center flex-1">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{path.name}</h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Slide {currentSlide} of {slides.length}
              </p>
            </div>
            <div className="w-20 sm:w-24"></div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <motion.div
                className={`h-full bg-gradient-to-r ${path.gradient}`}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Path Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r ${path.gradient} text-white text-4xl mb-6 shadow-xl`}>
            {path.icon}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">{path.name}</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">{path.description}</p>
        </motion.div>

        {/* Slide Navigation Dots */}
        <div className="flex justify-center gap-2 mb-8">
          {slides.map((slide, idx) => (
            <button
              key={slide.number}
              onClick={() => setCurrentSlide(slide.number)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === slide.number
                  ? `bg-gradient-to-r ${path.gradient} scale-125`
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
            className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
          >
            {/* Slide Header */}
            <div className={`bg-gradient-to-r ${currentSlideData.color} p-6 sm:p-8 text-white`}>
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  {currentSlideData.icon}
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold">{currentSlideData.title}</h3>
                  <p className="text-white/90 text-sm sm:text-base mt-1">{currentSlideData.subtitle}</p>
                </div>
              </div>
            </div>

            {/* Slide Content */}
            <div className="p-6 sm:p-8 sm:p-12">
              <p className="text-lg sm:text-xl text-slate-700 leading-relaxed whitespace-pre-line">
                {currentSlideData.content}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons - mobile friendly */}
        <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Progress dots */}
          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
            {slides.map((_, idx) => (
              <div
                key={idx}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx + 1 === currentSlide
                    ? "bg-blue-600 w-8"
                    : idx + 1 < currentSlide
                    ? "bg-green-500"
                    : "bg-slate-300"
                }`}
              />
            ))}
          </div>

          {/* Previous / Next & CTA buttons */}
          <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
            <button
              onClick={handlePrevious}
              disabled={currentSlide === 1}
              className="flex w-full items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg sm:w-auto sm:justify-start"
            >
              <ArrowLeft className="h-5 w-5" />
              Previous
            </button>

            {currentSlide < slides.length ? (
              <button
                onClick={handleNext}
                className={`flex w-full items-center justify-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r ${path.gradient} text-white font-medium hover:shadow-xl transition shadow-lg sm:w-auto sm:justify-end`}
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
                {/* Year 1 Exit Reflection Prompt */}
                {isYear1 && (
                  <div className="bg-gradient-to-br from-slate-50 to-white rounded-2xl border-2 border-slate-200 p-6 max-w-md text-center">
                    <p className="text-lg font-semibold text-slate-900 mb-4">
                      {currentSlide === 5 ? "Does this feel like where you're currently heading?" : 
                       "Which part of this felt uncomfortable?"}
                    </p>
                    <p className="text-sm text-slate-600 italic">
                      Take a moment to reflect. There are no right or wrong answers.
                    </p>
                  </div>
                )}
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                  <button
                    onClick={() => {
                      const branch = searchParams?.get("branch") || "COMMERCE";
                      const year = searchParams?.get("year");
                      router.push(`/graduate-analytics/simulation/select?branch=${branch}${year ? `&year=${year}` : ''}`);
                    }}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition shadow-lg hover:shadow-xl"
                  >
                    Explore Other Paths
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => {
                      const branch = searchParams?.get("branch") || "COMMERCE";
                      router.push(branch === "BBA" ? "/graduate-analytics/results/bba" : "/graduate-analytics/results/commerce");
                    }}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-500 text-white font-semibold hover:bg-slate-600 transition shadow-lg"
                  >
                    Back to Analytics
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Sections - Pivot Points, Reality Check, Common Concerns, Success Redefined */}
        {currentSlide === slides.length && (path as any).pivot_points && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 pt-8 border-t border-slate-200"
          >
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-600" />
              {(path as any).pivot_points.title}
            </h3>
            <ul className="space-y-2">
              {(path as any).pivot_points.common_pivots.map((pivot: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2 text-slate-700">
                  <span className="text-emerald-600 mt-1">•</span>
                  <span>{pivot}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {currentSlide === slides.length && (path as any).reality_check && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 pt-8 border-t border-slate-200"
          >
            <h3 className="text-xl font-bold text-slate-900 mb-4">Reality Check</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                <h4 className="font-semibold text-green-900 mb-3">Ideal Scenario</h4>
                <ul className="space-y-2">
                  {(path as any).reality_check.ideal_scenario.map((item: string, idx: number) => (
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
                  {(path as any).reality_check.reality_check.map((item: string, idx: number) => (
                    <li key={idx} className="text-sm text-amber-800 flex items-start gap-2">
                      <span className="text-amber-600 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="text-sm text-slate-600 mt-4 italic">
              Both are true. Your experience will be somewhere in between.
            </p>
          </motion.div>
        )}

        {currentSlide === slides.length && (path as any).common_concerns && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-8 pt-8 border-t border-slate-200"
          >
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              Common Concerns
            </h3>
            <div className="space-y-4">
              {(path as any).common_concerns.map((concern: { question: string; answer: string }, idx: number) => (
                <div key={idx} className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <p className="font-semibold text-slate-900 mb-2">Q: {concern.question}</p>
                  <p className="text-slate-700">A: {concern.answer}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {currentSlide === slides.length && (path as any).success_redefined && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 pt-8 border-t border-slate-200 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6"
          >
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              {(path as any).success_redefined.title}
            </h3>
            <ul className="space-y-2 mb-4">
              {(path as any).success_redefined.definition.map((item: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2 text-slate-700">
                  <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-600 italic">
              Timeline: {(path as any).success_redefined.timeline}
            </p>
          </motion.div>
        )}

        {currentSlide === slides.length && (path as any).parent_conversation && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8 pt-8 border-t border-slate-200 bg-purple-50 rounded-xl p-6"
          >
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Users className="h-5 w-5 text-purple-600" />
              {(path as any).parent_conversation.title}
            </h3>
            <ul className="space-y-2">
              {(path as any).parent_conversation.key_points.map((point: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2 text-slate-700">
                  <CheckCircle2 className="h-5 w-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Information Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 bg-blue-50 border-2 border-blue-200 rounded-2xl p-6"
        >
          <p className="text-sm text-blue-800 leading-relaxed">
            <strong>Note:</strong> This simulation is pattern-based and descriptive. It reflects common experiences
            seen during transition phases, not predictions about your specific future. Use this to understand
            typical patterns, not as advice or guarantees.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default function SimulationPathPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-emerald-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600">Loading...</p>
          </div>
        </div>
      }
    >
      <SimulationPathContent />
    </Suspense>
  );
}


