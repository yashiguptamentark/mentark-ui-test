"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  Sparkles,
  CheckCircle2,
  Lightbulb,
  Calendar,
  Target,
  Zap
} from "lucide-react";
import type {
  NEETPossibilityOutput,
  NEETPossibilityCategoryId,
} from "@/lib/possibility/neet/types";
import type { PersonalizedSimulation } from "@/lib/possibility/neet/personalized-simulation";
import { SmartLoader } from "@/components/ui/SmartLoader";
import { ProgressStepper } from "@/components/ui/ProgressStepper";
import { logger } from "@/lib/utils/logger";

export default function NEET12thPersonalizedSimulationClient() {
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
    const stored = sessionStorage.getItem("neet-12th-possibility-result");
    if (!stored) {
      router.push("/possibility/neet-12th/analytics");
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
      const cacheKey = `neet-12th-possibility-sim-${categoryId}`;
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
        "/api/possibility/neet-12th/personalized-simulation",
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
          const cacheKey = `neet-12th-possibility-sim-${categoryId}`;
          sessionStorage.setItem(cacheKey, JSON.stringify(result.simulation));
        } else {
          logger.error("Simulation API returned invalid data", { data: result });
          router.push("/possibility/neet-12th/analytics");
        }
      } else {
        const errorData = await response.json().catch(() => ({}));
        logger.error("Failed to generate simulation", { 
          status: response.status, 
          error: errorData 
        });
        router.push("/possibility/neet-12th/analytics");
      }
    } catch (err) {
      logger.error("Failed to load simulation", { error: err });
      router.push("/possibility/neet-12th/analytics");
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
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <SmartLoader 
          message="Designing Your Future..."
          description="AI is simulating your career path based on your unique profile and market trends."
          theme="dark"
        />
      </div>
    );
  }

  if (error || !simulation) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6 bg-[var(--color-surface)]/60 rounded-2xl border border-[var(--color-border)]">
          <AlertCircle className="h-12 w-12 text-[var(--color-rose)] mx-auto mb-4" />
          <p className="text-[var(--color-foreground)] mb-6">{error || "No simulation found"}</p>
          <button
            onClick={() => router.push("/possibility/neet-12th/analytics")}
            className="px-6 py-3 rounded-xl bg-[var(--color-rose)] text-white font-semibold hover:opacity-90 transition-all"
          >
            Back to Analytics
          </button>
        </div>
      </div>
    );
  }

  const slide = simulation.personalizedSlides[currentSlide];

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center justify-between w-full md:w-auto">
              <button
                onClick={() => router.push("/possibility/neet-12th/analytics")}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-[var(--color-foreground)]/70 hover:text-[var(--color-rose)] hover:bg-[var(--color-surface)] transition-all"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Analytics</span>
              </button>
              <div className="flex items-center gap-2 md:hidden">
                <Sparkles className="h-5 w-5 text-[var(--color-rose)]" />
                <h1 className="text-lg font-bold text-[var(--color-foreground)]">Simulation</h1>
              </div>
            </div>

            {/* Stepper */}
            <div className="w-full md:w-1/3">
              <ProgressStepper 
                currentStep={currentSlide}
                totalSteps={simulation.personalizedSlides.length}
                theme="dark"
              />
            </div>

            <div className="hidden md:flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[var(--color-rose)]" />
              <h1 className="text-lg font-bold text-[var(--color-foreground)]">
                {simulation.personalizedTitle}
              </h1>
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
            className="bg-[var(--color-surface)]/60 rounded-3xl overflow-hidden border border-[var(--color-border)]"
          >
            {/* Slide Header */}
            <div className="bg-[var(--color-rose)] p-8 text-white">
              <div className="flex items-center gap-3 mb-2 opacity-90">
                <Calendar className="h-5 w-5" />
                <span className="text-sm font-bold uppercase tracking-wider">{slide.timeframe}</span>
              </div>
              <h2 className="text-3xl font-bold mb-2">{slide.title}</h2>
              <div className="flex items-center gap-2 text-white/90">
                <Target className="h-4 w-4" />
                <span className="font-medium">Focus: {slide.focusArea}</span>
              </div>
            </div>

            <div className="p-8">
              {/* Personalized Bullets */}
              <div className="space-y-4 mb-8">
                {slide.personalizedBullets.map((bullet, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-[var(--color-surface)]/40 border border-[var(--color-border)]"
                  >
                    <div className="mt-1 p-1 bg-[var(--color-rose)]/20 rounded-full">
                      <CheckCircle2 className="h-5 w-5 text-[var(--color-rose)]" />
                    </div>
                    <p className="text-[var(--color-foreground)]/90 leading-relaxed">{bullet}</p>
                  </motion.div>
                ))}
              </div>

              {/* Key Insights */}
              {slide.keyInsights && slide.keyInsights.length > 0 && (
                <div className="bg-amber-500/10 rounded-xl p-6 border border-amber-500/30">
                  <div className="flex items-center gap-2 mb-4">
                    <Lightbulb className="h-5 w-5 text-amber-400" />
                    <h3 className="text-lg font-bold text-[var(--color-foreground)]">
                      Strategic Insight
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {slide.keyInsights.map((insight, index) => (
                      <li key={index} className="flex items-start gap-3 text-[var(--color-foreground)]/80 text-sm">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                        {insight}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={handlePrev}
            disabled={currentSlide === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
              currentSlide === 0
                ? "text-[var(--color-foreground)]/40 cursor-not-allowed"
                : "bg-[var(--color-surface)] text-[var(--color-foreground)] hover:border-[var(--color-border)] border border-transparent"
            }`}
          >
            <ArrowLeft className="h-5 w-5" />
            Previous
          </button>

          <button
            onClick={handleNext}
            disabled={currentSlide === simulation.personalizedSlides.length - 1}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
              currentSlide === simulation.personalizedSlides.length - 1
                ? "text-[var(--color-foreground)]/40 cursor-not-allowed"
                : "bg-[var(--color-rose)] text-white hover:opacity-90"
            }`}
          >
            Next Phase
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
