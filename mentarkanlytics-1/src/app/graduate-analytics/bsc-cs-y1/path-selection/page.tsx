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
  Code,
  Database,
  Cloud,
  Smartphone,
  Shield,
  Cpu,
} from "lucide-react";

interface PathOption {
  pathId: string;
  title: string;
  icon: string;
  gradient: string;
  description: string;
  score: number;
}

export default function BScCsY1PathSelectionPage() {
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
        console.log('[BScCsY1PathSelection] Fetching path options...', { userId });

        const response = await fetch(
          `/api/career-stimulation/bsc-cs-y1/options?user_id=${userId}`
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
        console.log('[BScCsY1PathSelection] API response received', {
          success: result.success,
          pathsCount: result.paths?.length
        });

        if (result.success && result.paths && Array.isArray(result.paths)) {
          if (result.paths.length === 0) {
            throw new Error("No career path options found for your profile. Please try again.");
          }
          setPathOptions(result.paths);
        } else {
          console.error('[BScCsY1PathSelection] Invalid response structure', result);
          throw new Error(result.error || "Invalid response from API");
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to load path options";
        setError(errorMessage);
        console.error("[BScCsY1PathSelection] Failed to fetch path options:", err);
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
    router.push(`/graduate-analytics/bsc-cs-y1/path-stimulation?user_id=${userId}&age=${age}&path_id=${pathId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-400 mx-auto mb-4" />
          <p className="text-slate-200 text-lg sm:text-xl font-medium">Finding your best CS career paths...</p>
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
            onClick={() => router.push("/graduate-analytics/results/bsc-cs-y1")}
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
      <div className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur-sm border-b border-slate-700/50 shadow-lg">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push('/graduate-analytics/results/bsc-cs-y1')}
              className="flex items-center gap-2 text-slate-300 hover:text-white transition"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Analytics</span>
            </button>

            <div className="text-center flex-1">
              <h1 className="text-xl sm:text-2xl font-bold text-white mb-1">
                Choose Your CS Path
              </h1>
              <p className="text-slate-400 text-sm">
                Year 1 • Programming & Technology Foundations
              </p>
            </div>

            <div className="w-20"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* Welcome Message */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Your CS Career Journey Begins
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Based on your Year 1 programming skills and interests, here are your best computer science career paths.
            Each path considers your coding abilities, problem-solving skills, and future aspirations.
          </p>
        </motion.div>

        {/* Path Options */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
          {pathOptions.map((path, index) => (
            <motion.div
              key={path.pathId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handlePathSelect(path.pathId)}
              className="group relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 hover:border-slate-600/70 transition-all cursor-pointer overflow-hidden"
            >
              {/* Gradient Background */}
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
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-green-400 font-semibold text-sm">
                      {Math.round(path.score * 100)}% Match
                    </span>
                  </div>
                  <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-white transition-colors" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <p className="text-slate-400 mb-4">
            Click on any career path to explore detailed AI-generated insights and career simulations
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
            <Sparkles className="h-4 w-4" />
            <span>Powered by AI Career Intelligence</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}