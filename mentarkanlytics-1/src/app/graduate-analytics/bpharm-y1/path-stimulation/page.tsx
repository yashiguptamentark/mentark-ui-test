"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Info,
  Loader2,
  AlertTriangle,
  BookOpen,
} from "lucide-react";
import SlideBodyContent from "@/components/career-stimulation/SlideBodyContent";
import { GeneratedPath, GeneratedSlide } from "@/lib/career-stimulation/bpharm/path-generator";

export default function BPharmY1PathStimulationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [paths, setPaths] = useState<GeneratedPath[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPathIndex, setSelectedPathIndex] = useState(0);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    const userId = searchParams?.get('user_id') || sessionStorage.getItem("career-simulation-user-id");
    const age = searchParams?.get('age') ? parseInt(searchParams.get('age')!) : 17;

    if (!userId) {
      setError("Missing user ID. Please start from the beginning.");
      setLoading(false);
      return;
    }

    const fetchPaths = async () => {
      try {
        const response = await fetch(
          `/api/career-stimulation/bpharm-y1?user_id=${userId}&age=${age}`
        );

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to fetch career paths");
        }

        const result = await response.json();
        if (result.success && result.data?.paths) {
          setPaths(result.data.paths);
          if (result.data.paths.length > 0) {
            setCurrentSlideIndex(0);
          }
        } else {
          throw new Error("Invalid response format");
        }
      } catch (err) {
        console.error("Error fetching paths:", err);
        setError(err instanceof Error ? err.message : "Failed to load career paths");
      } finally {
        setLoading(false);
      }
    };

    fetchPaths();
  }, [searchParams]);

  const currentPath = paths[selectedPathIndex];
  const currentSlide = currentPath?.slides[currentSlideIndex];

  const nextSlide = () => {
    if (currentPath && currentSlideIndex < currentPath.slides.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(currentSlideIndex - 1);
    }
  };

  const canGoNext = currentPath && currentSlideIndex < currentPath.slides.length - 1;
  const canGoPrev = currentSlideIndex > 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-slate-600 text-lg">Generating your personalized career paths...</p>
          <p className="text-slate-500 text-sm mt-2">This may take a moment</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Error Loading Paths</h2>
          <p className="text-slate-600 mb-6">{error}</p>
          <button
            onClick={() => router.push('/graduate-analytics/results/bpharm-y1')}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition"
          >
            Go Back to Results
          </button>
        </div>
      </div>
    );
  }

  if (!currentPath || paths.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <Info className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-2">No Paths Available</h2>
          <p className="text-slate-600 mb-6">We couldn't generate personalized paths for you at this time.</p>
          <button
            onClick={() => router.push('/graduate-analytics/results/bpharm-y1')}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition"
          >
            Go Back to Results
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/graduate-analytics/results/bpharm-y1')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back to Results</span>
            </button>
            
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-indigo-600" />
              <span className="font-semibold text-slate-900">Your Foundation Paths</span>
            </div>
            
            <div className="w-24" /> {/* Spacer */}
          </div>
        </div>
      </div>

      {/* Path Selection Tabs */}
      {paths.length > 1 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {paths.map((path, idx) => (
              <button
                key={path.pathId}
                onClick={() => {
                  setSelectedPathIndex(idx);
                  setCurrentSlideIndex(0);
                }}
                className={`flex-shrink-0 px-6 py-3 rounded-xl font-semibold transition-all ${
                  selectedPathIndex === idx
                    ? `bg-gradient-to-r ${path.gradient} text-white shadow-lg scale-105`
                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <span className="mr-2">{path.icon}</span>
                {path.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {currentSlide && (
            <motion.div
              key={`${selectedPathIndex}-${currentSlideIndex}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              {/* Slide Header */}
              <div className={`bg-gradient-to-r ${currentPath.gradient} p-8 text-white`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-4xl">{currentSlide.emoji}</span>
                      <div>
                        <h1 className="text-3xl font-bold mb-2">{currentSlide.heading}</h1>
                        {currentSlide.subheading && (
                          <p className="text-white/90 text-lg">{currentSlide.subheading}</p>
                        )}
                      </div>
                    </div>
                    
                    {/* Progress Dots */}
                    <div className="flex gap-2 mt-6">
                      {currentPath.slides.map((_, idx) => (
                        <div
                          key={idx}
                          className={`h-2 rounded-full transition-all ${
                            idx === currentSlideIndex
                              ? 'bg-white w-8'
                              : idx < currentSlideIndex
                              ? 'bg-white/60 w-2'
                              : 'bg-white/30 w-2'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-white/80 text-sm mb-1">Slide</div>
                    <div className="text-2xl font-bold">
                      {currentSlideIndex + 1} / {currentPath.slides.length}
                    </div>
                  </div>
                </div>
              </div>

              {/* Slide Body */}
              <div className="p-8">
                {/* Stats */}
                {currentSlide.stats && currentSlide.stats.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {currentSlide.stats.map((stat, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-50 rounded-xl p-4 border border-slate-200"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xl">{stat.icon}</span>
                          <span className="text-sm font-medium text-slate-600">{stat.label}</span>
                        </div>
                        <div className="text-lg font-bold text-slate-900">{stat.value}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Callout */}
                {currentSlide.callout && (
                  <div
                    className={`mb-6 p-4 rounded-xl border-l-4 ${
                      currentSlide.callout.type === 'warning'
                        ? 'bg-amber-50 border-amber-500 text-amber-900'
                        : currentSlide.callout.type === 'success'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                        : 'bg-blue-50 border-blue-500 text-blue-900'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Info className="h-5 w-5 mt-0.5 flex-shrink-0" />
                      <p className="text-sm font-medium">{currentSlide.callout.text}</p>
                    </div>
                  </div>
                )}

                {/* Main Content */}
                <div className="prose prose-lg max-w-none">
                  <SlideBodyContent body={currentSlide.body} theme="light" />
                </div>
              </div>

              {/* Navigation */}
              <div className="border-t border-slate-200 p-6 bg-slate-50">
                <div className="flex items-center justify-between">
                  <button
                    onClick={prevSlide}
                    disabled={!canGoPrev}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition ${
                      canGoPrev
                        ? 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-300'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <ArrowLeft className="h-5 w-5" />
                    Previous
                  </button>

                  <div className="flex items-center gap-2 text-slate-500 text-sm">
                    <BookOpen className="h-4 w-4" />
                    <span>Year 1: Foundation Building & Early Awareness</span>
                  </div>

                  <button
                    onClick={nextSlide}
                    disabled={!canGoNext}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition ${
                      canGoNext
                        ? `bg-gradient-to-r ${currentPath.gradient} text-white hover:opacity-90`
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {canGoNext ? 'Next' : 'Complete'}
                    {canGoNext && <ArrowRight className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

