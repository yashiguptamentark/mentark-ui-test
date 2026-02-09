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
  RefreshCw,
} from "lucide-react";
import type { JEEPossibilityCategoryId } from "@/lib/possibility/jee/types";
import { ParticleField, NeuralGrid, DataStream } from "@/components/layout/Backgrounds";

interface CategoryResult {
  id: JEEPossibilityCategoryId;
  label: string;
  one_liner: string;
  alignment: 'strong' | 'moderate' | 'exploratory';
  alignmentScore: number;
  why: string[];
  blocked?: boolean;
}

export default function JEERepeaterPossibilityCategoriesClient() {
  const router = useRouter();
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("jee-repeater-possibility-result");
    if (!stored) {
      router.push("/possibility/jee-repeater");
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

  const handleViewPath = (categoryId: JEEPossibilityCategoryId) => {
    router.push(`/possibility/jee-repeater/path-selection?category=${categoryId}`);
  };

  const handleViewSimulation = (categoryId: JEEPossibilityCategoryId) => {
    router.push(`/possibility/jee-repeater/simulation-personalized?category=${categoryId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-[var(--color-electric)] mx-auto mb-4" />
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
            onClick={() => router.push("/possibility/jee-repeater")}
            className="px-6 py-3 rounded-xl bg-[var(--color-electric)] text-white font-semibold hover:opacity-90 transition-all"
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  const categories = result.categories || [];
  const dropProfile = result.dropProfile;
  const topCategories = categories
    .filter((c: CategoryResult) => c.alignment !== 'exploratory' && !c.blocked)
    .sort((a: CategoryResult, b: CategoryResult) => b.alignmentScore - a.alignmentScore)
    .slice(0, 3);

  const allCategories = categories
    .sort((a: CategoryResult, b: CategoryResult) => b.alignmentScore - a.alignmentScore);

  return (
    <div className="min-h-screen bg-[var(--color-background)] relative text-[var(--color-foreground)]">
      <ParticleField />
      <NeuralGrid />
      <DataStream />
      <div className="sticky top-0 z-20 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/possibility/jee-repeater/analytics")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-[var(--color-foreground)]/70 hover:text-[var(--color-electric)] transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Analytics</span>
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[var(--color-electric)]" />
              <h1 className="text-lg font-bold text-[var(--color-foreground)]">Your Possibility Map</h1>
              <span className="px-2 py-1 bg-amber-500/20 text-amber-400 text-xs font-semibold rounded-full">Repeater</span>
            </div>
            <div className="w-20"></div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)] mb-4">
            Explore Your Engineering & Technical Paths
          </h2>
          <p className="text-[var(--color-foreground)]/70 text-lg max-w-2xl mx-auto">
            Based on your extended preparation journey, here are paths that align with your profile and experience.
          </p>
        </div>

        {dropProfile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="bg-amber-500/10 border-2 border-amber-500/30 rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <RefreshCw className="h-5 w-5 text-amber-400" />
                <div>
                  <span className="font-bold text-[var(--color-foreground)]">{dropProfile.label}:</span>
                  <span className="text-[var(--color-foreground)]/70 ml-2">{dropProfile.description}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <div className="mb-12">
          <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-6 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            Top Aligned Paths
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topCategories.map((category: CategoryResult, index: number) => {
              const alignmentColor =
                category.alignment === 'strong' ? 'from-emerald-500 to-teal-600' :
                category.alignment === 'moderate' ? 'from-slate-500 to-slate-700' :
                'from-slate-400 to-slate-500';

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-2xl border border-[var(--color-border)] p-6 hover:border-[var(--color-electric)]/50 transition-all"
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
                      <span className="text-xs font-semibold text-[var(--color-foreground)]/60">Alignment</span>
                      <span className={`text-xs font-bold ${
                        category.alignment === 'strong' ? 'text-emerald-500' :
                        category.alignment === 'moderate' ? 'text-[var(--color-foreground)]/70' :
                        'text-[var(--color-foreground)]/50'
                      }`}>
                        {category.alignmentScore}%
                      </span>
                    </div>
                    <div className="h-2 bg-[var(--color-surface)] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${alignmentColor}`}
                        style={{ width: `${category.alignmentScore}%` }}
                      />
                    </div>
                  </div>

                  {category.why && category.why.length > 0 && (
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-[var(--color-foreground)]/80 mb-2">Why this fits:</p>
                      <ul className="space-y-1">
                        {category.why.slice(0, 2).map((reason, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-[var(--color-foreground)]/70">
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
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-[var(--color-electric)] to-indigo-600 text-white rounded-xl font-semibold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2"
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
        </div>

        <div>
          <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-6">
            All Career Categories
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {allCategories.map((category: CategoryResult, index: number) => {
              const alignmentColor =
                category.alignment === 'strong' ? 'border-emerald-500/50 bg-emerald-500/10' :
                category.alignment === 'moderate' ? 'border-[var(--color-border)] bg-[var(--color-surface)]/40' :
                'border-[var(--color-border)] bg-[var(--color-surface)]/40';

              const isBlocked = category.blocked;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className={`p-4 rounded-xl border-2 ${alignmentColor} ${isBlocked ? 'opacity-60' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-[var(--color-foreground)]">{category.label}</h4>
                        {isBlocked && (
                          <span className="px-2 py-0.5 bg-[var(--color-error)]/20 text-[var(--color-error)] text-xs font-semibold rounded-full">
                            Blocked
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[var(--color-foreground)]/70">{category.one_liner}</p>
                    </div>
                    <div className="flex items-center gap-3 ml-4">
                      <div className="text-right">
                        <span className={`text-lg font-bold ${
                          category.alignment === 'strong' ? 'text-emerald-500' :
                          category.alignment === 'moderate' ? 'text-[var(--color-foreground)]/70' :
                          'text-[var(--color-foreground)]/50'
                        }`}>
                          {category.alignmentScore}%
                        </span>
                        <p className="text-xs text-[var(--color-foreground)]/50 capitalize">{category.alignment}</p>
                      </div>
                      {!isBlocked && (
                        <button
                          onClick={() => handleViewSimulation(category.id)}
                          className="p-2 bg-[var(--color-electric)] text-white rounded-lg hover:opacity-90 transition-all"
                        >
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
