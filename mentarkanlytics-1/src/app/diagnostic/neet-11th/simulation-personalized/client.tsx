"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Calendar,
  Target,
  Zap,
} from "lucide-react";
import { FinalSignals } from "@/lib/types/signals";
import { PersonalizedDiagnosticSimulation } from "@/lib/utils/neet11thPersonalizedSimulation";
import SmartLoader from "@/components/ui/SmartLoader";
import ProgressStepper from "@/components/ui/ProgressStepper";
import { logger } from "@/lib/utils/logger";

export default function NEET11thSimulationClient() {
  const router = useRouter();
  const [simulation, setSimulation] = useState<PersonalizedDiagnosticSimulation | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedSignals = sessionStorage.getItem('neet-11th-diagnostic-signals');
    const storedUserId = sessionStorage.getItem('neet-diagnostic-user-id');
    
    if (!storedSignals) {
      router.push("/diagnostic/neet-11th");
      return;
    }

    // Check if we already have simulation data
    const storedSim = sessionStorage.getItem('neet-11th-personalized-sim');
    if (storedSim) {
      setSimulation(JSON.parse(storedSim));
      setLoading(false);
      return;
    }
    
    if (storedSignals) {
      const parsedSignals = JSON.parse(storedSignals) as FinalSignals;
      
      // Fetch user name if available
      let studentName: string | null = null;
      const fetchSimulation = async () => {
        if (storedUserId) {
          try {
            const profileRes = await fetch(`/api/profile/get?user_id=${storedUserId}`);
            if (profileRes.ok) {
              const data = await profileRes.json();
              if (data?.full_name) studentName = data.full_name;
            }
          } catch (e) {
            logger.warn("Failed to fetch profile", { error: e });
          }
        }

        try {
          const res = await fetch("/api/diagnostics/neet-11th/personalized-simulation", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              signals: parsedSignals,
              studentName,
            }),
          });

          if (res.ok) {
            const data = await res.json();
            if (data.success && data.simulation) {
              setSimulation(data.simulation);
              sessionStorage.setItem('neet-11th-personalized-sim', JSON.stringify(data.simulation));
            } else {
              logger.error("Simulation API returned invalid data", { data });
              router.push("/diagnostic/neet-11th/results");
            }
          } else {
            const errorData = await res.json().catch(() => ({}));
            logger.error("Failed to generate simulation", { 
              status: res.status, 
              error: errorData 
            });
            router.push("/diagnostic/neet-11th/results");
          }
        } catch (err) {
          logger.error("Failed to load simulation", { error: err });
          router.push("/diagnostic/neet-11th/results");
        } finally {
          setLoading(false);
        }
      };

      fetchSimulation();
    } else {
      router.push("/diagnostic/neet-11th");
    }
  }, [router]);

  if (loading) {
    return (
      <SmartLoader
        message="Designing Your Future..."
        description="AI is simulating your 2-year journey based on your unique profile and foundation strength."
        theme="teal"
      />
    );
  }

  if (error || !simulation) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6 bg-white rounded-2xl shadow-xl">
          <AlertCircle className="h-12 w-12 text-teal-500 mx-auto mb-4" />
          <p className="text-slate-800 mb-6">{error || "Simulation failed to load."}</p>
          <button
            onClick={() => router.push("/diagnostic/neet-11th/results")}
            className="px-6 py-3 bg-teal-500 text-white rounded-xl hover:bg-teal-600 transition-all"
          >
            Return to Results
          </button>
        </div>
      </div>
    );
  }

  const slide = simulation.slides[currentSlide];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-teal-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.push("/diagnostic/neet-11th/results")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-600 hover:text-teal-600 transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Results</span>
            </button>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-teal-600" />
              <h1 className="text-lg font-bold text-slate-800 hidden md:block">
                {simulation.personalizedTitle}
              </h1>
            </div>
            <div className="text-sm font-medium text-slate-500">
              Phase {currentSlide + 1} of {simulation.slides.length}
            </div>
          </div>
          <div className="mt-4">
            <ProgressStepper
              currentStep={currentSlide}
              totalSteps={simulation.slides.length}
              theme="teal"
            />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
          >
            {/* Slide Header */}
            <div className="bg-teal-600 p-8 text-white">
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
                {slide.personalizedBullets.map((point, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100"
                  >
                    <div className="mt-1 p-1 bg-white rounded-full shadow-sm">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    </div>
                    <p className="text-slate-700 leading-relaxed">{point}</p>
                  </motion.div>
                ))}
              </div>

              {/* Key Insights */}
              {slide.keyInsights.length > 0 && (
                <div className="bg-amber-50 rounded-xl p-6 border border-amber-100">
                  <h4 className="flex items-center gap-2 font-bold text-amber-800 mb-4">
                    <Zap className="h-5 w-5" />
                    Crucial for You
                  </h4>
                  <ul className="space-y-3">
                    {slide.keyInsights.map((insight, i) => (
                      <li key={i} className="flex items-start gap-3 text-amber-900/80 text-sm">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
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
            onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
            disabled={currentSlide === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
              currentSlide === 0
                ? "text-slate-300 cursor-not-allowed"
                : "bg-white text-slate-700 hover:shadow-md"
            }`}
          >
            <ArrowLeft className="h-5 w-5" />
            Previous
          </button>

          <div className="flex gap-2">
            {simulation.slides.map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === currentSlide ? "w-8 bg-teal-500" : "w-2 bg-slate-200"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentSlide(Math.min(simulation.slides.length - 1, currentSlide + 1))}
            disabled={currentSlide === simulation.slides.length - 1}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
              currentSlide === simulation.slides.length - 1
                ? "text-slate-300 cursor-not-allowed"
                : "bg-teal-500 text-white hover:bg-teal-600 hover:shadow-lg"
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
