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
  RefreshCw,
} from "lucide-react";
import type {
  JEEPossibilityOutput,
  JEEPossibilityCategoryId,
} from "@/lib/possibility/jee/types";
import type { PersonalizedSimulation } from "@/lib/possibility/jee/personalized-simulation";
import SmartLoader from "@/components/ui/SmartLoader";
import ProgressStepper from "@/components/ui/ProgressStepper";
import { logger } from "@/lib/utils/logger";

export default function JEERepeaterPersonalizedSimulationClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryIdParam = searchParams?.get("category") as
    | JEEPossibilityCategoryId
    | null;

  const [analyticsData, setAnalyticsData] =
    useState<JEEPossibilityOutput | null>(null);
  const [simulation, setSimulation] =
    useState<PersonalizedSimulation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [studentName, setStudentName] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const stored = sessionStorage.getItem("jee-repeater-possibility-result");
    if (!stored) {
      router.push("/possibility/jee-repeater/analytics");
      return;
    }

    // Check if we already have simulation data for this category
    const categoryId = categoryIdParam || 
      (() => {
        try {
          const parsed = JSON.parse(stored) as JEEPossibilityOutput;
          return parsed.categories
            .filter((c) => !c.blocked && c.alignment !== "exploratory")
            .sort((a, b) => b.alignmentScore - a.alignmentScore)[0]?.id;
        } catch {
          return null;
        }
      })();
    
    if (categoryId) {
      const cacheKey = `jee-repeater-possibility-sim-${categoryId}`;
      const cachedSim = sessionStorage.getItem(cacheKey);
      if (cachedSim) {
        setSimulation(JSON.parse(cachedSim));
        setLoading(false);
        return;
      }
    }

    try {
      const parsed = JSON.parse(stored) as JEEPossibilityOutput;
      setAnalyticsData(parsed);

      // Fetch user profile name
      const fetchProfileName = async () => {
        const storedUserId =
          sessionStorage.getItem("career-simulation-user-id") ||
          sessionStorage.getItem("jee-diagnostic-user-id") ||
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
    data: JEEPossibilityOutput,
    categoryId: JEEPossibilityCategoryId
  ) => {
    try {
      const response = await fetch(
        "/api/possibility/jee-repeater/personalized-simulation",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            analyticsData: data,
            categoryId,
            studentName,
          }),
        }
      );

      if (response.ok) {
        const result = await response.json();
        if (result.success && result.simulation) {
          setSimulation(result.simulation);
          const cacheKey = `jee-repeater-possibility-sim-${categoryId}`;
          sessionStorage.setItem(cacheKey, JSON.stringify(result.simulation));
        } else {
          logger.error("Simulation API returned invalid data", { data: result });
          router.push("/possibility/jee-repeater/analytics");
        }
      } else {
        const errorData = await response.json().catch(() => ({}));
        logger.error("Failed to generate simulation", { 
          status: response.status, 
          error: errorData 
        });
        router.push("/possibility/jee-repeater/analytics");
      }
    } catch (err) {
      logger.error("Failed to load simulation", { error: err });
      router.push("/possibility/jee-repeater/analytics");
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (simulation && currentSlide < simulation.personalizedSlides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  };

  if (loading) {
    return (
      <SmartLoader
        message="Designing Your Future..."
        description="AI is simulating your engineering career path based on your unique profile and market trends."
        theme="dark"
      />
    );
  }

  if (error || !simulation) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <AlertCircle className="h-12 w-12 text-[var(--color-error)] mx-auto mb-4" />
          <p className="text-[var(--color-foreground)] mb-6">{error || "No simulation found"}</p>
          <button
            onClick={() => router.push("/possibility/jee-repeater/analytics")}
            className="px-6 py-3 rounded-xl bg-[var(--color-electric)] text-white font-semibold hover:opacity-90 transition-all"
          >
            Back to Analytics
          </button>
        </div>
      </div>
    );
  }

  const currentSlideData = simulation.personalizedSlides[currentSlide];
  const dropProfile = analyticsData?.dropProfile;

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/possibility/jee-repeater/analytics")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-[var(--color-foreground)]/70 hover:text-[var(--color-electric)] hover:bg-[var(--color-surface)] transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Analytics</span>
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[var(--color-electric)]" />
              <h1 className="text-lg font-bold text-[var(--color-foreground)]">
                {simulation.personalizedTitle}
              </h1>
              <span className="px-2 py-1 bg-amber-500/20 text-amber-300 text-xs font-semibold rounded-full">Repeater</span>
            </div>
            <div className="text-sm text-[var(--color-foreground)]/70 font-medium">
              {currentSlide + 1} / {simulation.personalizedSlides.length}
            </div>
          </div>
          <div className="mt-4">
            <ProgressStepper
              currentStep={currentSlide}
              totalSteps={simulation.personalizedSlides.length}
              theme="dark"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Drop Profile Context (Repeater Specific) */}
        {dropProfile && currentSlide === 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex items-center gap-3">
              <RefreshCw className="h-5 w-5 text-amber-400 flex-shrink-0" />
              <div>
                <span className="font-semibold text-[var(--color-foreground)]">{dropProfile.label}:</span>
                <span className="text-[var(--color-foreground)]/70 ml-2 text-sm">{dropProfile.preview}</span>
              </div>
            </div>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-[var(--color-surface)]/60 backdrop-blur-sm rounded-2xl border border-[var(--color-border)] p-8"
          >
            {/* Slide Header */}
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-[var(--color-foreground)] mb-2">
                {currentSlideData.title}
              </h2>
            </div>

            {/* Personalized Bullets */}
            <div className="mb-6 space-y-3">
              {currentSlideData.personalizedBullets.map((bullet, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <p className="text-[var(--color-foreground)]/90 leading-relaxed">{bullet}</p>
                </motion.div>
              ))}
            </div>

            {/* Key Insights */}
            {currentSlideData.keyInsights &&
              currentSlideData.keyInsights.length > 0 && (
                <div className="mt-8 pt-6 border-t border-[var(--color-border)]">
                  <div className="flex items-center gap-2 mb-4">
                    <Lightbulb className="h-5 w-5 text-amber-400" />
                    <h3 className="text-lg font-semibold text-[var(--color-foreground)]">
                      Key Insights
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {currentSlideData.keyInsights.map((insight, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-[var(--color-foreground)]/80"
                      >
                        <span className="text-amber-400 mt-1">•</span>
                        <span>{insight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation - mobile friendly */}
        <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Progress dots */}
          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
            {simulation.personalizedSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? "bg-[var(--color-electric)] w-8"
                    : "bg-[var(--color-foreground)]/30 hover:bg-[var(--color-foreground)]/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Previous / Next buttons */}
          <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
            <button
              onClick={handlePrev}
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
              onClick={handleNext}
              disabled={currentSlide === simulation.personalizedSlides.length - 1}
              className={`flex w-full items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-white transition-all sm:w-auto sm:justify-end ${
                currentSlide === simulation.personalizedSlides.length - 1
                  ? "bg-[var(--color-foreground)]/30 cursor-not-allowed"
                  : "bg-[var(--color-electric)] hover:opacity-90"
              }`}
            >
              Next
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Explore More */}
        <div className="mt-8 text-center">
          <p className="text-[var(--color-foreground)]/70 mb-4">Want to explore other paths?</p>
          <button
            onClick={() => router.push("/possibility/jee-repeater/analytics")}
            className="px-6 py-3 bg-[var(--color-surface)] text-[var(--color-foreground)] border border-[var(--color-border)] rounded-xl font-semibold hover:border-[var(--color-electric)] transition-all"
          >
            View Career Analytics
          </button>
        </div>
      </div>
    </div>
  );
}
