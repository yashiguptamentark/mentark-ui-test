"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Info,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import { GeneratedPath } from "@/lib/career-stimulation/commerce/path-generator-y1";
import SlideBodyContent from "@/components/career-stimulation/SlideBodyContent";

export default function CommerceY1PathStimulationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [paths, setPaths] = useState<GeneratedPath[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPathIndex, setSelectedPathIndex] = useState(0);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    const userId = searchParams?.get('user_id') || sessionStorage.getItem("career-simulation-user-id");
    const age = searchParams?.get('age') ? parseInt(searchParams.get('age')!) : 18;
    const pathId = searchParams?.get('path_id') || null; // Get selected path_id

    if (!userId) {
      setError("Missing user ID. Please start from the beginning.");
      setLoading(false);
      return;
    }

    if (!pathId) {
      // If no path_id, redirect to selection page
      router.push(`/graduate-analytics/commerce-y1/path-selection?user_id=${userId}&age=${age}`);
      return;
    }

    const fetchPaths = async () => {
      try {
        console.log('[CommerceY1PathStimulation] Fetching path...', { userId, age, pathId });

        // Add timeout to prevent infinite loading
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 120000); // 120 second timeout

        // Generate only the selected path (much faster!)
        const response = await fetch(
          `/api/career-stimulation/commerce-y1?user_id=${userId}&age=${age}&path_id=${pathId}`,
          { signal: controller.signal }
        );

        clearTimeout(timeoutId);

        if (!response.ok) {
          let errorData;
          try {
            errorData = await response.json();
          } catch (e) {
            errorData = { error: `HTTP ${response.status}: ${response.statusText}` };
          }
          throw new Error(errorData.error || errorData.message || errorData.details || "Failed to fetch career paths");
        }

        const result = await response.json();
        if (result.success && result.data?.paths) {
          setPaths(result.data.paths);
          if (result.data.paths.length > 0) {
            setSelectedPathIndex(0);
            setCurrentSlideIndex(0);
          }
        } else {
          throw new Error("Invalid response from API");
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          setError("Request timed out. The path generation is taking longer than expected. Please try again.");
        } else {
          const errorMessage = err instanceof Error ? err.message : "Failed to load career paths";
          setError(errorMessage);
        }
        console.error("[CommerceY1PathStimulation] Failed to fetch paths:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPaths();
  }, [searchParams]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-emerald-600 mx-auto mb-4" />
          <p className="text-slate-600 text-lg">Generating your personalized career paths...</p>
          <p className="text-slate-500 text-sm mt-2">This may take 30-60 seconds</p>
        </div>
      </div>
    );
  }

  if (error) {
    const isInvalidIdError = error.includes("Invalid user_id") || error.includes("UUID");

    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 mb-4">{error}</p>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => router.push("/graduate-analytics/results/commerce")}
              className="px-6 py-3 rounded-xl bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition"
            >
              Go Back to Analytics
            </button>

            {isInvalidIdError && (
              <button
                onClick={() => {
                  sessionStorage.removeItem("career-simulation-user-id");
                  sessionStorage.removeItem("graduate-context");
                  router.push("/graduate-analytics");
                }}
                className="px-6 py-3 rounded-xl bg-slate-200 text-slate-700 font-medium hover:bg-slate-300 transition"
              >
                Start Over (Clear Session)
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (paths.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <p className="text-slate-600 mb-4">No career paths found for your profile.</p>
          <button
            onClick={() => router.push("/graduate-analytics/results/commerce")}
            className="px-6 py-3 rounded-xl bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition"
          >
            Go Back to Analytics
          </button>
        </div>
      </div>
    );
  }

  const currentPath = paths[selectedPathIndex];
  const currentSlide = currentPath.slides[currentSlideIndex];

  const nextSlide = () => {
    if (currentSlideIndex < currentPath.slides.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    } else if (selectedPathIndex < paths.length - 1) {
      setSelectedPathIndex(selectedPathIndex + 1);
      setCurrentSlideIndex(0);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(currentSlideIndex - 1);
    } else if (selectedPathIndex > 0) {
      setSelectedPathIndex(selectedPathIndex - 1);
      const prevPath = paths[selectedPathIndex - 1];
      setCurrentSlideIndex(prevPath.slides.length - 1);
    }
  };

  const canGoNext = currentSlideIndex < currentPath.slides.length - 1 || selectedPathIndex < paths.length - 1;
  const canGoPrev = currentSlideIndex > 0 || selectedPathIndex > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/results/commerce")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Analytics
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-emerald-600" />
              <h1 className="text-lg font-bold text-slate-900">Career Path Stimulation - Year 1</h1>
            </div>
            <div className="w-24"></div>
          </div>
        </div>
      </div>

      {/* Path Selection (if multiple paths) */}
      {paths.length > 1 && (
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {paths.map((path, idx) => (
              <button
                key={path.pathId}
                onClick={() => {
                  setSelectedPathIndex(idx);
                  setCurrentSlideIndex(0);
                }}
                className={`px-4 py-2 rounded-xl font-medium text-sm whitespace-nowrap transition ${selectedPathIndex === idx
                    ? `bg-gradient-to-r ${path.gradient} text-white shadow-lg`
                    : 'bg-white text-slate-700 hover:bg-slate-50'
                  }`}
              >
                <span className="mr-2">{path.icon}</span>
                {path.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Slide Display */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedPathIndex}-${currentSlideIndex}`}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
          >
            {/* Slide Header */}
            <div className={`bg-gradient-to-r ${currentPath.gradient} p-8 sm:p-12 text-white`}>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-4 bg-white/20 rounded-xl backdrop-blur-sm text-4xl">
                    {currentSlide.emoji}
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold mb-2">{currentSlide.heading}</h2>
                    {currentSlide.subheading && (
                      <p className="text-white/90 text-sm sm:text-base">{currentSlide.subheading}</p>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-white/80 mb-1">Path {selectedPathIndex + 1} of {paths.length}</div>
                  <div className="text-sm text-white/80">Slide {currentSlideIndex + 1} of {currentPath.slides.length}</div>
                </div>
              </div>

              {/* Path Title */}
              <div className="flex items-center gap-3">
                <span className="text-2xl">{currentPath.icon}</span>
                <h3 className="text-xl font-semibold">{currentPath.title}</h3>
              </div>
            </div>

            {/* Slide Content */}
            <div className="p-8 sm:p-12">
              {/* Stats */}
              {currentSlide.stats && currentSlide.stats.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                  {currentSlide.stats.map((stat, idx) => (
                    <div key={idx} className="bg-slate-50 rounded-xl p-4 text-center">
                      <div className="text-2xl mb-2">{stat.icon}</div>
                      <div className="text-xs text-slate-600 mb-1">{stat.label}</div>
                      <div className="text-lg font-bold text-slate-900">{stat.value}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Callout */}
              {currentSlide.callout && (
                <div className={`mb-8 p-4 rounded-xl border ${currentSlide.callout.type === 'warning'
                    ? 'bg-amber-50 border-amber-200 text-amber-800'
                    : currentSlide.callout.type === 'success'
                      ? 'bg-green-50 border-green-200 text-green-800'
                      : 'bg-blue-50 border-blue-200 text-blue-800'
                  }`}>
                  <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 mt-0.5 flex-shrink-0" />
                    <p className="text-sm font-medium">{currentSlide.callout.text}</p>
                  </div>
                </div>
              )}

              {/* Body Content */}
              <div className="prose prose-slate max-w-none">
                <SlideBodyContent body={currentSlide.body} theme="light" />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={prevSlide}
            disabled={!canGoPrev}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition ${canGoPrev
                ? 'bg-white text-slate-700 hover:bg-slate-50 shadow-lg'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
          >
            <ArrowLeft className="h-5 w-5" />
            Previous
          </button>

          {/* Progress Dots */}
          <div className="flex items-center gap-2">
            {currentPath.slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`w-3 h-3 rounded-full transition ${idx === currentSlideIndex
                    ? `bg-gradient-to-r ${currentPath.gradient} scale-125`
                    : 'bg-slate-300 hover:bg-slate-400'
                  }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            disabled={!canGoNext}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition ${canGoNext
                ? `bg-gradient-to-r ${currentPath.gradient} text-white hover:shadow-xl shadow-lg`
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
          >
            {currentSlideIndex === currentPath.slides.length - 1 && selectedPathIndex < paths.length - 1
              ? 'Next Path'
              : 'Next'}
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        {/* Summary Footer */}
        {selectedPathIndex === paths.length - 1 && currentSlideIndex === currentPath.slides.length - 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl p-8 text-center text-white"
          >
            <h3 className="text-2xl font-bold mb-4">You've Explored All Paths!</h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              These paths are based on your analytics profile. Remember: these are patterns, not predictions.
              Your career is yours to shape. Year 1 is for exploration and building awareness.
            </p>
            <button
              onClick={() => router.push("/graduate-analytics/results/commerce")}
              className="px-8 py-3 bg-white text-emerald-600 font-semibold rounded-xl hover:bg-emerald-50 transition shadow-lg"
            >
              Return to Analytics
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}


