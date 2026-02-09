"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { NEET_CATEGORY_LABELS } from "@/lib/possibility/neet";
import type { NEETPossibilityCategoryId } from "@/lib/possibility/neet/types";

interface CategoryResult {
  id: NEETPossibilityCategoryId;
  label: string;
  one_liner: string;
  alignment: 'strong' | 'moderate' | 'exploratory';
  blocked: boolean;
  alignmentScore: number;
  why: string[];
}

export default function NEETRepeaterPossibilityResultsClient() {
  const router = useRouter();
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("neet-repeater-possibility-result");
    if (!stored) {
      router.push("/possibility/neet-repeater");
      return;
    }

    try {
      const parsed = JSON.parse(stored);
      setResult(parsed);
    } catch (err) {
      setError("Failed to load results");
      console.error("Error parsing results:", err);
    } finally {
      setLoading(false);
    }
  }, [router]);

  const handleViewPath = (categoryId: NEETPossibilityCategoryId) => {
    router.push(`/possibility/neet-repeater/path-selection?category=${categoryId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-[var(--color-rose)] mx-auto mb-4" />
          <p className="text-slate-600">Loading results...</p>
        </div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertCircle className="h-12 w-12 text-red-400 mx-auto mb-4" />
          <p className="text-red-600 mb-6">{error || "No results found"}</p>
          <button
            onClick={() => router.push("/possibility/neet-repeater")}
            className="px-6 py-3 rounded-xl bg-[var(--color-rose)] text-white font-semibold hover:opacity-90 transition-all"
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  const categories = result.categories || [];
  const topCategories = categories
    .filter((c: CategoryResult) => c.alignment !== 'exploratory' && !c.blocked)
    .sort((a: CategoryResult, b: CategoryResult) => b.alignmentScore - a.alignmentScore)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-rose-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/possibility/neet-repeater")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-600 hover:text-[var(--color-rose)] transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[var(--color-rose)]" />
              <h1 className="text-lg font-bold text-slate-800">Your Possibility Map</h1>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Explore Your Alternative Healthcare Paths
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Based on your 2+ years of NEET preparation, here are paths that align with your profile and consider your repetition fatigue and readiness for alternatives.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {topCategories.map((category: CategoryResult, index: number) => {
            const alignmentColor =
              category.alignment === 'strong' ? 'from-emerald-500 to-teal-600' :
              category.alignment === 'moderate' ? 'from-blue-500 to-cyan-600' :
              'from-slate-400 to-slate-500';

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6 border-2 border-slate-100 hover:border-rose-200 transition-all"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${alignmentColor} flex items-center justify-center text-3xl mb-4`}>
                  {category.alignment === 'strong' ? '⭐' : category.alignment === 'moderate' ? '✨' : '🔍'}
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2">
                  {category.label}
                </h3>

                <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                  {category.one_liner}
                </p>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-500">Alignment</span>
                    <span className="text-sm font-semibold text-slate-700">
                      {Math.round(category.alignmentScore)}%
                    </span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${alignmentColor} rounded-full`}
                      style={{ width: `${category.alignmentScore}%` }}
                    />
                  </div>
                </div>

                {category.why && category.why.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-slate-700 mb-2">Why this path:</p>
                    <ul className="text-xs text-slate-600 space-y-1">
                      {category.why.slice(0, 2).map((reason: string, i: number) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3 w-3 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <button
                  onClick={() => handleViewPath(category.id)}
                  className="w-full mt-4 px-4 py-3 rounded-xl bg-gradient-to-r from-[var(--color-rose)] to-pink-600 text-white font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  Explore Paths
                  <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 border border-blue-200 rounded-2xl p-6 text-center"
        >
          <p className="text-blue-800 text-sm leading-relaxed">
            💡 <strong>Next Step:</strong> Select a category above to see personalized path options tailored to your 2+ years of preparation experience. 
            Each path considers your repetition fatigue and readiness for alternatives.
          </p>
        </motion.div>
      </div>
    </div>
  );
}








