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
import type { NEETPossibilityCategoryId } from "@/lib/possibility/neet/types";
import { ParticleField, NeuralGrid, DataStream } from "@/components/layout/Backgrounds";

interface CategoryResult {
  id: NEETPossibilityCategoryId;
  label: string;
  one_liner: string;
  alignment: 'strong' | 'moderate' | 'exploratory';
  alignmentScore: number;
  why: string[];
  blocked?: boolean;
}

export default function NEET12thPossibilityCategoriesClient() {
  const router = useRouter();
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("neet-12th-possibility-result");
    if (!stored) {
      router.push("/possibility/neet-12th");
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
    router.push(`/possibility/neet-12th/path-selection?category=${categoryId}`);
  };

  const handleViewSimulation = (categoryId: NEETPossibilityCategoryId) => {
    router.push(`/possibility/neet-12th/simulation-personalized?category=${categoryId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-[var(--color-rose)] mx-auto mb-4" />
          <p className="text-[var(--color-foreground)]/80">Loading categories...</p>
        </div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertCircle className="h-12 w-12 text-[var(--color-error)] mx-auto mb-4" />
          <p className="text-[var(--color-error)] mb-6">{error || "No results found"}</p>
          <button
            onClick={() => router.push("/possibility/neet-12th")}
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
    <div className="min-h-screen bg-[var(--color-background)] relative text-[var(--color-foreground)]">
      <ParticleField />
      <NeuralGrid />
      <DataStream />
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/possibility/neet-12th/analytics")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-[var(--color-foreground)]/70 hover:text-[var(--color-rose)] transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Analytics</span>
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[var(--color-rose)]" />
              <h1 className="text-lg font-bold text-[var(--color-foreground)]">Your Possibility Map</h1>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)] mb-4">
            Explore Your Alternative Healthcare Paths
          </h2>
          <p className="text-[var(--color-foreground)]/70 text-lg max-w-2xl mx-auto">
            Based on your NEET preparation experience, here are paths that align with your profile.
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
                className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-2xl border border-[var(--color-border)] p-6 hover:border-[var(--color-rose)]/50 transition-all"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${alignmentColor} flex items-center justify-center text-3xl mb-4`}>
                  {category.alignment === 'strong' ? '⭐' : category.alignment === 'moderate' ? '✨' : '🔍'}
                </div>

                <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-2">
                  {category.label}
                </h3>

                <p className="text-[var(--color-foreground)]/70 text-sm mb-4 line-clamp-2">
                  {category.one_liner}
                </p>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-[var(--color-foreground)]/60">Alignment</span>
                    <span className="text-sm font-semibold text-[var(--color-foreground)]">
                      {Math.round(category.alignmentScore)}%
                    </span>
                  </div>
                  <div className="h-2 bg-[var(--color-surface)] rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${alignmentColor} rounded-full`}
                      style={{ width: `${category.alignmentScore}%` }}
                    />
                  </div>
                </div>

                {category.why && category.why.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-[var(--color-foreground)]/80 mb-2">Why this path:</p>
                    <ul className="text-xs text-[var(--color-foreground)]/70 space-y-1">
                      {category.why.slice(0, 2).map((reason: string, i: number) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3 w-3 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => handleViewSimulation(category.id)}
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-[var(--color-rose)] to-pink-600 text-white rounded-xl font-semibold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="h-4 w-4" />
                    Simulation
                  </button>
                  <button
                    onClick={() => handleViewPath(category.id)}
                    className="flex-1 px-4 py-2 bg-[var(--color-surface)] text-[var(--color-foreground)] rounded-xl font-semibold text-sm hover:bg-[var(--color-surface)]/80 transition-all flex items-center justify-center gap-2 border border-[var(--color-border)]"
                  >
                    Details
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[var(--color-electric)]/10 border border-[var(--color-electric)]/30 rounded-2xl p-6 text-center"
        >
          <p className="text-[var(--color-foreground)]/90 text-sm leading-relaxed">
            💡 <strong>Next Step:</strong> Select a category above to see personalized path options tailored to your profile.
            Each path includes detailed information about what to expect and how to proceed.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
