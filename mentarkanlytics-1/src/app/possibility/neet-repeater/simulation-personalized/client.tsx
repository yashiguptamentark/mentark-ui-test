"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  AlertCircle,
  Sparkles,
  CheckCircle2,
  Lightbulb,
} from "lucide-react";
import type {
  NEETPossibilityOutput,
  NEETPossibilityCategoryId,
} from "@/lib/possibility/neet/types";
import type { PersonalizedSimulation } from "@/lib/possibility/neet/personalized-simulation";
import { logger } from "@/lib/utils/logger";

export default function NEETRepeaterPossibilityPersonalizedSimulationClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryIdParam = searchParams?.get("category") as
    | NEETPossibilityCategoryId
    | null;

  const [analyticsData, setAnalyticsData] =
    useState<NEETPossibilityOutput | null>(null);
  const [simulation, setSimulation] =
    useState<PersonalizedSimulation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [studentName, setStudentName] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const stored = sessionStorage.getItem("neet-repeater-possibility-result");
    if (!stored) {
      router.push("/possibility/neet-repeater/analytics");
      return;
    }

    // Check if we already have simulation data for this category
    const categoryId = categoryIdParam || 
      (() => {
        try {
          const parsed = JSON.parse(stored) as NEETPossibilityOutput;
          return parsed.categories
            .filter((c) => !c.blocked && c.alignment !== "exploratory")
            .sort((a, b) => b.alignmentScore - a.alignmentScore)[0]?.id;
        } catch {
          return null;
        }
      })();
    
    if (categoryId) {
      const cacheKey = `neet-repeater-possibility-sim-${categoryId}`;
      const cachedSim = sessionStorage.getItem(cacheKey);
      if (cachedSim) {
        setSimulation(JSON.parse(cachedSim));
        setLoading(false);
        return;
      }
    }

    try {
      const parsed = JSON.parse(stored) as NEETPossibilityOutput;
      setAnalyticsData(parsed);

      // Fetch user profile name
      const fetchProfileName = async () => {
        const storedUserId =
          sessionStorage.getItem("career-simulation-user-id") ||
          sessionStorage.getItem("neet-diagnostic-user-id") ||
          sessionStorage.getItem("user-id");

        if (storedUserId) {
          try {
            const profileResponse = await fetch(
              `/api/profile/get?user_id=${storedUserId}`
            );
            if (profileResponse.ok) {
              const profileData = await profileResponse.json();
              setStudentName(profileData.full_name || null);
            }
          } catch (err) {
            logger.warn("Failed to fetch profile", { error: err });
          }
        }
      };

      fetchProfileName();

      // Use the categoryId we already determined for caching
      if (!categoryId) {
        // Re-determine if not found earlier
        const determinedCategoryId =
          categoryIdParam ||
          parsed.categories
            .filter((c) => !c.blocked && c.alignment !== "exploratory")
            .sort((a, b) => b.alignmentScore - a.alignmentScore)[0]?.id;

        if (!determinedCategoryId) {
          setError("No suitable category found");
          setLoading(false);
          return;
        }

        // Generate personalized simulation
        generateSimulation(parsed, determinedCategoryId);
      } else {
        // Generate personalized simulation
        generateSimulation(parsed, categoryId);
      }
    } catch (err) {
      setError("Failed to load analytics data");
      logger.error("Error parsing analytics data", { error: err });
      setLoading(false);
    }
  }, [router, categoryIdParam]);

  const generateSimulation = async (
    data: NEETPossibilityOutput,
    categoryId: NEETPossibilityCategoryId
  ) => {
    try {
      const response = await fetch(
        "/api/possibility/neet-repeater/personalized-simulation",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            analyticsData: data,
            categoryId,
            studentName,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({
          error: `HTTP ${response.status}`,
        }));
        throw new Error(errorData.error || "Failed to generate simulation");
      }

      const result = await response.json();
      setSimulation(result.simulation);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to generate simulation"
      );
      console.error("Error generating simulation:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex flex-col items-center justify-center p-4">
        <Loader2 className="h-12 w-12 animate-spin text-[var(--color-rose)] mb-4" />
        <h2 className="text-xl font-semibold text-[var(--color-foreground)]">Designing Your Future...</h2>
        <p className="text-[var(--color-foreground)]/70 max-w-md text-center mt-2">
          AI is simulating your career path based on your unique profile and market trends.
        </p>
      </div>
    );
  }

  if (error || !simulation) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertCircle className="h-12 w-12 text-[var(--color-error)] mx-auto mb-4" />
          <p className="text-[var(--color-foreground)] mb-6">
            {error || "No simulation found"}
          </p>
          <button
            onClick={() => router.push("/possibility/neet-repeater/analytics")}
            className="px-6 py-3 rounded-xl bg-[var(--color-rose)] text-white font-semibold hover:opacity-90 transition-all"
          >
            Back to Analytics
          </button>
        </div>
      </div>
    );
  }

  const currentSlideData = simulation.personalizedSlides[currentSlide];

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/possibility/neet-repeater/analytics")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-[var(--color-foreground)]/70 hover:text-[var(--color-rose)] hover:bg-[var(--color-surface)] transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Analytics</span>
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[var(--color-rose)]" />
              <h1 className="text-lg font-bold text-[var(--color-foreground)]">
                {simulation.personalizedTitle}
              </h1>
            </div>
            <div className="text-sm text-[var(--color-foreground)]/70 font-medium">
              {currentSlide + 1} / {simulation.personalizedSlides.length}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-2xl border border-[var(--color-border)] p-8"
          >
            {/* Slide Title */}
            <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-8">
              {currentSlideData.title}
            </h2>

            {/* Personalized Bullets */}
            <div className="space-y-4 mb-8">
              <h3 className="text-lg font-semibold text-[var(--color-foreground)] mb-4">
                What This Phase Looks Like For You
              </h3>
              <ul className="space-y-3">
                {currentSlideData.personalizedBullets.map((bullet, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[var(--color-rose)] mt-0.5 flex-shrink-0" />
                    <span className="text-[var(--color-foreground)]/90 leading-relaxed">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Key Insights */}
            {currentSlideData.keyInsights && currentSlideData.keyInsights.length > 0 && (
              <div className="bg-[var(--color-electric)]/10 border border-[var(--color-electric)]/30 rounded-xl p-6 mb-6">
                <div className="flex items-start gap-3">
                  <Lightbulb className="h-5 w-5 text-[var(--color-electric)] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-[var(--color-foreground)] mb-3">
                      Key Insights for Your Profile
                    </h3>
                    <ul className="space-y-2">
                      {currentSlideData.keyInsights.map((insight, index) => (
                        <li
                          key={index}
                          className="text-[var(--color-foreground)]/80 text-sm leading-relaxed"
                        >
                          • {insight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Original Bullets (as reference) */}
            <div className="border-t border-[var(--color-border)] pt-6 mt-6">
              <h3 className="text-sm font-semibold text-[var(--color-foreground)]/70 mb-3">
                General Overview (For Reference)
              </h3>
              <ul className="space-y-2">
                {currentSlideData.bullets.map((bullet, index) => (
                  <li
                    key={index}
                    className="text-sm text-[var(--color-foreground)]/60 flex items-start gap-2"
                  >
                    <span className="text-[var(--color-foreground)]/50">•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Progress dots */}
          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
            {simulation.personalizedSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? "bg-[var(--color-rose)] w-8"
                    : "bg-[var(--color-foreground)]/30 hover:bg-[var(--color-foreground)]/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Previous / Next buttons */}
          <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
            <button
              onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
              disabled={currentSlide === 0}
              className={`flex w-full items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all sm:w-auto sm:justify-start ${
                currentSlide === 0
                  ? "text-[var(--color-foreground)]/40 cursor-not-allowed"
                  : "text-[var(--color-foreground)]/80 hover:bg-[var(--color-surface)]"
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            <button
              onClick={() =>
                setCurrentSlide(
                  Math.min(
                    simulation.personalizedSlides.length - 1,
                    currentSlide + 1
                  )
                )
              }
              disabled={currentSlide === simulation.personalizedSlides.length - 1}
              className={`flex w-full items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-white transition-all sm:w-auto sm:justify-end ${
                currentSlide === simulation.personalizedSlides.length - 1
                  ? "bg-[var(--color-foreground)]/30 cursor-not-allowed"
                  : "bg-[var(--color-rose)] hover:opacity-90"
              }`}
            >
              Next
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}




