"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Loader2,
  AlertTriangle,
  Info,
} from "lucide-react";
import SlideBodyContent from "@/components/career-stimulation/SlideBodyContent";

interface GeneratedSlide {
  id: number;
  type: string;
  title: string;
  emoji: string;
  heading: string;
  subheading?: string;
  body: string;
  stats?: Array<{ label: string; value: string; icon: string }>;
  callout?: { type: 'warning' | 'info' | 'success'; text: string };
  model_used?: string;
  cost_usd?: number;
}

interface GeneratedPath {
  pathId: string;
  title: string;
  icon: string;
  gradient: string;
  description: string;
  score: number;
  slides: GeneratedSlide[];
  metadata: {
    generated_at: string;
    ai_models_used: Array<{ slide: number; model: string }>;
    total_cost_usd: number;
    generation_time_ms: number;
  };
}

// Loading screen component with engaging content
function LoadingScreen() {
  const [tipIndex, setTipIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const tips = [
    "Year 1 is all about exploration—there's no pressure to decide right away!",
    "Your career path will evolve as you discover new interests and strengths.",
    "Many successful professionals changed their direction multiple times in college.",
    "The best career choices come from self-awareness and real-world experience.",
    "Your Year 1 analytics help identify patterns you might not notice yourself.",
    "Every student's journey is unique—comparison is the thief of joy.",
    "Foundation building in Year 1 sets you up for success in later years.",
    "Career paths aren't linear—exploration and curiosity are valuable skills.",
  ];

  useEffect(() => {
    // Rotate tips every 4 seconds
    const tipInterval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % tips.length);
    }, 4000);

    // Simulate progress (not real, just visual feedback)
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev; // Cap at 90% until actually done
        return prev + Math.random() * 5;
      });
    }, 500);

    return () => {
      clearInterval(tipInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4 font-sans">
      <div className="text-center max-w-2xl w-full">
        {/* Animated Logo/Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-4 border-blue-400/30 border-t-blue-400 rounded-full"
            />
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl">
              <Sparkles className="h-10 w-10 sm:h-12 sm:w-12 text-white" />
            </div>
          </div>
        </motion.div>

        {/* Main Message */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
            Mapping Your Career Possibilities
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-2">
            Our AI is analyzing your profile and generating personalized paths...
          </p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 mb-6"
        >
          <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" as any }}
            />
          </div>
          <p className="text-slate-400 text-xs mt-2">
            {Math.round(progress)}% complete
          </p>
        </motion.div>

        {/* Rotating Tips */}
        <motion.div
          key={tipIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
          className="mt-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-slate-700/50"
        >
          <div className="flex items-start gap-4">
            <div className="p-2 bg-blue-500/20 rounded-xl flex-shrink-0">
              <Info className="h-5 w-5 sm:h-6 sm:w-6 text-blue-400" />
            </div>
            <div className="text-left flex-1">
              <p className="text-blue-300 font-semibold text-sm sm:text-base mb-2">
                Did You Know?
              </p>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                {tips[tipIndex]}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Animated Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-blue-400 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>

        {/* Time Estimate */}
        <p className="text-slate-500 text-xs sm:text-sm mt-6">
          Generating your personalized path... This usually takes 15-30 seconds ⚡
        </p>
      </div>
    </div>
  );
}

export default function BBAY1PathStimulationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [paths, setPaths] = useState<GeneratedPath[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPathIndex, setSelectedPathIndex] = useState(0);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Get user_id from sessionStorage (stored as plain string, not JSON)
    const userIdData = sessionStorage.getItem('career-simulation-user-id');
    let userId: string | null = userIdData;
    
    // Handle case where it might be stored as JSON (backward compatibility)
    if (userIdData && userIdData.startsWith('{')) {
      try {
        const parsed = JSON.parse(userIdData);
        userId = parsed.userId || parsed.user_id || userIdData;
      } catch (e) {
        // If JSON parsing fails, use the string as-is
        userId = userIdData;
      }
    }

    // Also try to get from URL params as fallback
    if (!userId) {
      userId = searchParams?.get('user_id') || null;
    }

    const age = searchParams?.get('age') ? parseInt(searchParams.get('age')!) : 18;
    const pathId = searchParams?.get('path_id') || null; // Get selected path_id

    if (!userId) {
      setError('User ID is required. Please complete the assessment first.');
      setLoading(false);
      return;
    }

    if (!pathId) {
      // If no path_id, redirect to selection page
      router.push(`/graduate-analytics/bba-y1/path-selection?user_id=${userId}&age=${age}`);
      return;
    }

    const fetchPaths = async () => {
      try {
        console.log('[BBAY1PathStimulation] Fetching path...', { userId, age, pathId });
        
        // Add timeout to prevent infinite loading (increased to match API timeout)
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 120000); // 120 second timeout (matches API)
        
        // Generate only the selected path (much faster!)
        const response = await fetch(
          `/api/career-stimulation/bba-y1?user_id=${userId}&age=${age}&path_id=${pathId}`,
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
          throw new Error(errorData.error || errorData.message || "Failed to fetch career paths");
        }

        const result = await response.json();
        console.log('[BBAY1PathStimulation] API response received', { 
          success: result.success, 
          pathsCount: result.paths?.length 
        });

        if (result.success && result.paths && Array.isArray(result.paths)) {
          if (result.paths.length === 0) {
            throw new Error("No career paths were generated. Please try again.");
          }
          setPaths(result.paths);
          setSelectedPathIndex(0);
          setCurrentSlideIndex(0);
        } else {
          console.error('[BBAY1PathStimulation] Invalid response structure', result);
          throw new Error(result.error || "Invalid response from API");
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          setError("Request timed out. The path generation is taking longer than expected. Please try again.");
        } else {
          const errorMessage = err instanceof Error ? err.message : "Failed to load career paths";
          setError(errorMessage);
        }
        console.error("[BBAY1PathStimulation] Failed to fetch paths:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPaths();
  }, [searchParams]);

  // Keyboard navigation support - must be before early returns to maintain hook order
  useEffect(() => {
    if (loading || error || paths.length === 0) return;
    
    const currentPath = paths[selectedPathIndex];
    const canGoNext = currentSlideIndex < currentPath.slides.length - 1 || selectedPathIndex < paths.length - 1;
    const canGoPrev = currentSlideIndex > 0 || selectedPathIndex > 0;

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && canGoPrev) {
        if (currentSlideIndex > 0) {
          setCurrentSlideIndex(currentSlideIndex - 1);
        } else if (selectedPathIndex > 0) {
          const prevPath = paths[selectedPathIndex - 1];
          setSelectedPathIndex(selectedPathIndex - 1);
          setCurrentSlideIndex(prevPath.slides.length - 1);
        }
      } else if (e.key === 'ArrowRight' && canGoNext) {
        if (currentSlideIndex < currentPath.slides.length - 1) {
          setCurrentSlideIndex(currentSlideIndex + 1);
        } else if (selectedPathIndex < paths.length - 1) {
          setSelectedPathIndex(selectedPathIndex + 1);
          setCurrentSlideIndex(0);
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [loading, error, paths, selectedPathIndex, currentSlideIndex]);

  if (loading) {
    return <LoadingScreen />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertTriangle className="h-12 w-12 text-red-400 mx-auto mb-4" />
          <p className="text-red-300 mb-6 text-base sm:text-lg">{error}</p>
          <button
            onClick={() => router.push("/graduate-analytics/results/bba")}
            className="px-6 py-3 rounded-xl bg-blue-500 text-white font-semibold hover:bg-blue-600 hover:shadow-lg transition-all"
          >
            Back to Analytics
          </button>
        </div>
      </div>
    );
  }

  if (paths.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <p className="text-slate-300 mb-6 text-base sm:text-lg">No career paths found for your profile.</p>
          <button
            onClick={() => router.push("/graduate-analytics/results/bba")}
            className="px-6 py-3 rounded-xl bg-blue-500 text-white font-semibold hover:bg-blue-600 hover:shadow-lg transition-all"
          >
            Back to Analytics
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-slate-900/90 backdrop-blur-xl border-b border-slate-700/50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/graduate-analytics/results/bba")}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/50 transition-all font-medium text-sm sm:text-base"
            >
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="hidden sm:inline">Back to Analytics</span>
              <span className="sm:hidden">Back</span>
            </button>
            <div className="flex items-center gap-2 sm:gap-3">
              <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-blue-400" />
              <h1 className="text-base sm:text-lg md:text-xl font-bold text-white">BBA Year 1 Career Paths</h1>
            </div>
            <div className="w-20 sm:w-24"></div>
          </div>
        </div>
      </div>

      {/* Path Selection (if multiple paths) */}
      {paths.length > 1 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {paths.map((path, idx) => (
              <button
                key={path.pathId}
                onClick={() => {
                  setSelectedPathIndex(idx);
                  setCurrentSlideIndex(0);
                }}
                className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap transition-all duration-300 flex items-center gap-2 ${
                  selectedPathIndex === idx
                    ? `bg-gradient-to-r ${path.gradient} text-white shadow-xl scale-105`
                    : 'bg-slate-800/50 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/50'
                }`}
              >
                <span className="text-base sm:text-lg">{path.icon}</span>
                {path.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Slide Display */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedPathIndex}-${currentSlideIndex}`}
            initial={{ opacity: 0, x: 50, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="bg-slate-800/50 backdrop-blur-xl rounded-3xl sm:rounded-[2rem] shadow-2xl border border-slate-700/50 overflow-hidden"
          >
            {/* Slide Header */}
            <div className={`bg-gradient-to-br ${currentPath.gradient} p-6 sm:p-8 md:p-12 text-white border-b border-white/10`}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4">
                <div className="flex items-center gap-3 sm:gap-4 flex-1">
                  <div className="p-3 sm:p-4 bg-white/20 backdrop-blur-md rounded-xl sm:rounded-2xl text-3xl sm:text-4xl border border-white/30 shadow-lg">
                    {currentSlide.emoji}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-2 leading-tight">{currentSlide.heading}</h2>
                    {currentSlide.subheading && (
                      <p className="text-white/95 text-sm sm:text-base md:text-lg font-medium">{currentSlide.subheading}</p>
                    )}
                  </div>
                </div>
                <div className="text-right sm:text-left sm:text-right">
                  <div className="text-xs sm:text-sm text-white/90 mb-1 font-medium">Path {selectedPathIndex + 1} of {paths.length}</div>
                  <div className="text-xs sm:text-sm text-white/90 font-medium">Slide {currentSlideIndex + 1} of {currentPath.slides.length}</div>
                </div>
              </div>

              {/* Path Title */}
              <div className="flex items-center gap-2 sm:gap-3 pt-4 border-t border-white/20">
                <span className="text-xl sm:text-2xl">{currentPath.icon}</span>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold">{currentPath.title}</h3>
              </div>
            </div>

            {/* Slide Content */}
            <div className="p-6 sm:p-8 md:p-12">
              {/* Stats */}
              {currentSlide.stats && currentSlide.stats.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
                  {currentSlide.stats.map((stat, idx) => (
                    <motion.div 
                      key={idx} 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-slate-700/50 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-5 text-center border border-slate-600/50 hover:bg-slate-700/70 transition-all shadow-lg"
                    >
                      <div className="text-2xl sm:text-3xl mb-2">{stat.icon}</div>
                      <div className="text-xs sm:text-sm text-slate-300 mb-1.5 font-medium">{stat.label}</div>
                      <div className="text-base sm:text-lg md:text-xl font-bold text-white">{stat.value}</div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Callout */}
              {currentSlide.callout && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className={`mb-6 sm:mb-8 p-4 sm:p-5 rounded-xl sm:rounded-2xl border backdrop-blur-sm ${
                    currentSlide.callout.type === 'warning'
                      ? 'bg-amber-500/20 border-amber-400/30 text-amber-200'
                      : currentSlide.callout.type === 'success'
                      ? 'bg-green-500/20 border-green-400/30 text-green-200'
                      : 'bg-blue-500/20 border-blue-400/30 text-blue-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 sm:h-6 sm:w-6 mt-0.5 flex-shrink-0" />
                    <p className="text-sm sm:text-base font-semibold leading-relaxed">{currentSlide.callout.text}</p>
                  </div>
                </motion.div>
              )}

              {/* Body Content */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="prose prose-invert max-w-none"
              >
                <SlideBodyContent body={currentSlide.body} />
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6 sm:mt-8 gap-4">
          <button
            onClick={prevSlide}
            disabled={!canGoPrev}
            className={`flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl font-semibold transition-all text-sm sm:text-base min-w-[100px] sm:min-w-[120px] justify-center ${
              canGoPrev
                ? 'bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 text-slate-200 hover:bg-slate-800 hover:text-white hover:border-slate-600 shadow-lg'
                : 'bg-slate-800/30 text-slate-500 cursor-not-allowed border border-slate-700/30'
            }`}
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="hidden sm:inline">Previous</span>
            <span className="sm:hidden">Prev</span>
          </button>

          {/* Progress Dots */}
          <div className="flex items-center gap-2 sm:gap-2.5 flex-1 justify-center max-w-md overflow-x-auto px-2">
            {currentPath.slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`rounded-full transition-all duration-300 ${
                  idx === currentSlideIndex
                    ? `bg-gradient-to-r ${currentPath.gradient} w-8 sm:w-10 h-2.5 sm:h-3 scale-110 shadow-lg`
                    : 'bg-slate-600 hover:bg-slate-500 w-2 h-2 sm:w-2.5 sm:h-2.5'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            disabled={!canGoNext}
            className={`flex items-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 rounded-xl font-semibold transition-all text-sm sm:text-base min-w-[100px] sm:min-w-[120px] justify-center ${
              canGoNext
                ? `bg-gradient-to-r ${currentPath.gradient} text-white hover:shadow-2xl hover:scale-105 shadow-lg`
                : 'bg-slate-800/30 text-slate-500 cursor-not-allowed border border-slate-700/30'
            }`}
          >
            <span className="hidden sm:inline">
              {currentSlideIndex === currentPath.slides.length - 1 && selectedPathIndex < paths.length - 1
                ? 'Next Path'
                : 'Next'}
            </span>
            <span className="sm:hidden">Next</span>
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
        
        {/* Keyboard hint for mobile */}
        <p className="text-xs text-slate-500 text-center mt-4 sm:hidden">
          Swipe left/right or use arrow buttons to navigate
        </p>

        {/* Summary Footer */}
        {selectedPathIndex === paths.length - 1 && currentSlideIndex === currentPath.slides.length - 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 sm:mt-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl sm:rounded-[2rem] p-6 sm:p-8 md:p-10 text-center text-white border border-white/20 shadow-2xl"
          >
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6">You've Explored All Paths!</h3>
            <p className="text-white/95 mb-6 sm:mb-8 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
              These paths are based on your Year 1 analytics profile. Remember: Year 1 is about exploration and awareness, not final decisions. 
              Take your time to discover what interests you. There's no rush to commit.
            </p>
            <button
              onClick={() => router.push("/graduate-analytics/results/bba")}
              className="px-6 sm:px-8 py-3 sm:py-3.5 bg-white text-blue-600 font-bold rounded-xl sm:rounded-2xl hover:bg-blue-50 hover:scale-105 transition-all shadow-xl text-sm sm:text-base"
            >
              Return to Analytics
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

