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

export default function EngineeringY3PathSelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [pathOptions, setPathOptions] = useState<PathOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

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

    const age = searchParams?.get('age') ? parseInt(searchParams.get('age')!) : 20;
    const branch = (searchParams?.get('branch') || 'CSE') as 'CSE' | 'ME' | 'ECE' | 'EE';

    if (!userId) {
      setError('User ID is required. Please complete the assessment first.');
      setLoading(false);
      return;
    }

    const fetchPathOptions = async () => {
      try {
        console.log('[EngineeringY3PathSelection] Fetching path options...', { userId, age, branch });

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout for options

        const response = await fetch(
          `/api/career-stimulation/engineering-y3/options?user_id=${userId}&age=${age}&branch=${branch}`,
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
          throw new Error(errorData.error || errorData.message || "Failed to fetch career path options");
        }

        const result = await response.json();
        console.log('[EngineeringY3PathSelection] API response received', {
          success: result.success,
          pathsCount: result.paths?.length
        });

        if (result.success && result.paths && Array.isArray(result.paths)) {
          if (result.paths.length === 0) {
            throw new Error("No career path options found for your profile. Please try again.");
          }
          setPathOptions(result.paths);
        } else {
          console.error('[EngineeringY3PathSelection] Invalid response structure', result);
          throw new Error(result.error || "Invalid response from API");
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          setError("Request timed out. Failed to load path options. Please try again.");
        } else {
          const errorMessage = err instanceof Error ? err.message : "Failed to load career path options";
          setError(errorMessage);
        }
        console.error("[EngineeringY3PathSelection] Failed to fetch path options:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPathOptions();
  }, [searchParams]);

  const handlePathSelect = (pathId: string) => {
    const userId = searchParams?.get('user_id');
    const age = searchParams?.get('age');
    const branch = searchParams?.get('branch') || 'CSE';
    router.push(`/graduate-analytics/engineering-y3/path-stimulation?user_id=${userId}&age=${age}&branch=${branch}&path_id=${pathId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-400 mx-auto mb-4" />
          <p className="text-slate-200 text-lg sm:text-xl font-medium">Loading your path options...</p>
          <p className="text-slate-400 text-sm sm:text-base mt-2">This is quick, usually 5-10 seconds.</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="text-center max-w-md mx-auto">
          <AlertTriangle className="h-12 w-12 text-red-400 mx-auto mb-4" />
          <p className="text-red-300 mb-6 text-base sm:text-lg">{error}</p>
          <button
            onClick={() => router.push("/graduate-analytics/results")}
            className="px-6 py-3 rounded-xl bg-blue-500 text-white font-semibold hover:bg-blue-600 hover:shadow-lg transition-all"
          >
            Back to Analytics
          </button>
        </div>
      </div>
    );
  }

  if (pathOptions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <div className="text-center max-w-md mx-auto">
          <p className="text-slate-300 mb-6 text-base sm:text-lg">No career path options found for your profile.</p>
          <button
            onClick={() => router.push("/graduate-analytics/results")}
            className="px-6 py-3 rounded-xl bg-blue-500 text-white font-semibold hover:bg-blue-600 hover:shadow-lg transition-all"
          >
            Back to Analytics
          </button>
        </div>
      </div>
    );
  }

  const branch = searchParams?.get('branch') || 'CSE';
  const branchName = {
    'CSE': 'Computer Science & Engineering',
    'ME': 'Mechanical Engineering',
    'ECE': 'Electronics & Communication Engineering',
    'EE': 'Electrical Engineering',
  }[branch] || 'Engineering';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <button
            onClick={() => router.push("/graduate-analytics/results")}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/50 transition-all font-medium text-sm sm:text-base"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="hidden sm:inline">Back to Analytics</span>
            <span className="sm:hidden">Back</span>
          </button>
          <div className="flex items-center gap-2 sm:gap-3">
            <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 text-blue-400" />
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">Choose Your {branchName} Year 3 Path</h1>
          </div>
          <div className="w-20 sm:w-24"></div>
        </div>

        {/* Path Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {pathOptions.map((path) => (
            <motion.div
              key={path.pathId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`relative rounded-3xl p-8 sm:p-10 border-2 shadow-xl cursor-pointer
                          bg-gradient-to-br ${path.gradient} from-opacity-20 to-opacity-5
                          border-white/20 hover:border-white/50 transition-all duration-300 group`}
              onClick={() => handlePathSelect(path.pathId)}
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 sm:p-4 bg-white/20 backdrop-blur-md rounded-xl sm:rounded-2xl text-3xl sm:text-4xl border border-white/30 shadow-lg flex-shrink-0">
                  {path.icon}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 leading-tight">
                    {path.title}
                  </h2>
                  <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                    {path.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/20 flex items-center justify-between">
                <span className="text-white text-sm sm:text-base font-semibold">
                  Match Score: {(path.score * 100).toFixed(0)}%
                </span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-white text-blue-600 font-bold rounded-xl shadow-lg
                             hover:bg-blue-50 hover:text-blue-700 transition-all text-sm sm:text-base"
                >
                  Explore Path <ArrowRight className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
