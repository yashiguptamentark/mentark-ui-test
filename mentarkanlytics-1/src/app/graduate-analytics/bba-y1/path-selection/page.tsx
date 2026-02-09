"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  Loader2,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

interface PathOption {
  pathId: string;
  title: string;
  icon: string;
  gradient: string;
  description: string;
  score: number;
}

export default function BBAY1PathSelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pathOptions, setPathOptions] = useState<PathOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Get user_id from sessionStorage
    const userIdData = sessionStorage.getItem('career-simulation-user-id');
    let userId: string | null = userIdData;
    
    if (userIdData && userIdData.startsWith('{')) {
      try {
        const parsed = JSON.parse(userIdData);
        userId = parsed.userId || parsed.user_id || userIdData;
      } catch (e) {
        userId = userIdData;
      }
    }

    if (!userId) {
      userId = searchParams?.get('user_id') || null;
    }

    if (!userId) {
      setError('User ID is required. Please complete the assessment first.');
      setLoading(false);
      return;
    }

    const fetchPathOptions = async () => {
      try {
        console.log('[BBAY1PathSelection] Fetching path options...', { userId });
        
        const response = await fetch(
          `/api/career-stimulation/bba-y1/options?user_id=${userId}`
        );

        if (!response.ok) {
          let errorData;
          try {
            errorData = await response.json();
          } catch (e) {
            errorData = { error: `HTTP ${response.status}: ${response.statusText}` };
          }
          throw new Error(errorData.error || errorData.message || "Failed to fetch path options");
        }

        const result = await response.json();
        console.log('[BBAY1PathSelection] API response received', {
          success: result.success,
          pathsCount: result.paths?.length
        });

        if (result.success && result.paths && Array.isArray(result.paths)) {
          if (result.paths.length === 0) {
            throw new Error("No career path options found for your profile. Please try again.");
          }
          setPathOptions(result.paths);
        } else {
          console.error('[BBAY1PathSelection] Invalid response structure', result);
          throw new Error(result.error || "Invalid response from API");
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to load path options";
        setError(errorMessage);
        console.error("[BBAY1PathSelection] Failed to fetch path options:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPathOptions();
  }, [searchParams]);

  const handlePathSelect = (pathId: string) => {
    const userIdData = sessionStorage.getItem('career-simulation-user-id');
    let userId: string | null = userIdData;
    
    if (userIdData && userIdData.startsWith('{')) {
      try {
        const parsed = JSON.parse(userIdData);
        userId = parsed.userId || parsed.user_id || userIdData;
      } catch (e) {
        userId = userIdData;
      }
    }

    if (!userId) {
      userId = searchParams?.get('user_id') || null;
    }

    const age = searchParams?.get('age') ? parseInt(searchParams.get('age')!) : 18;
    
    // Navigate to path stimulation with selected path_id
    router.push(`/graduate-analytics/bba-y1/path-stimulation?user_id=${userId}&age=${age}&path_id=${pathId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-400 mx-auto mb-4" />
          <p className="text-slate-200 text-lg sm:text-xl font-medium">Finding your best career paths...</p>
          <p className="text-slate-400 text-sm sm:text-base mt-2">This will only take a moment</p>
        </div>
      </div>
    );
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
              <h1 className="text-base sm:text-lg md:text-xl font-bold text-white">Choose Your Path</h1>
            </div>
            <div className="w-20 sm:w-24"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            Select a Career Path to Explore
          </h2>
          <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
            Based on your Year 1 analytics, we've identified these paths that might interest you. 
            Choose one to see a detailed exploration guide.
          </p>
        </div>

        {/* Path Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8">
          {pathOptions.map((path, index) => (
            <motion.button
              key={path.pathId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => handlePathSelect(path.pathId)}
              className={`group relative bg-slate-800/50 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border-2 border-slate-700/50 hover:border-slate-600 transition-all text-left overflow-hidden cursor-pointer`}
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${path.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br ${path.gradient} flex items-center justify-center text-3xl sm:text-4xl mb-4 shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                  {path.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                  {path.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4 line-clamp-3">
                  {path.description}
                </p>

                {/* Score Badge */}
                <div className="flex items-center justify-between">
                  <div className="px-3 py-1.5 rounded-lg bg-slate-700/50 text-xs sm:text-sm text-slate-300">
                    Match: {Math.round(path.score * 100)}%
                  </div>
                  <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                </div>
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 -left-full group-hover:left-full transition-all duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </motion.button>
          ))}
        </div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6 sm:p-8 text-center"
        >
          <p className="text-blue-200 text-sm sm:text-base leading-relaxed">
            💡 <strong>Remember:</strong> Year 1 is about exploration, not commitment. 
            You can explore multiple paths later. Choose the one that interests you most right now.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

