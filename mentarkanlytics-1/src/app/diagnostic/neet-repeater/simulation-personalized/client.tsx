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
import { PersonalizedDiagnosticSimulation } from "@/lib/utils/neetRepeaterPersonalizedSimulation";
import { SmartLoader } from "@/components/ui/SmartLoader";
import { logger } from "@/lib/utils/logger";
import { ProgressStepper } from "@/components/ui/ProgressStepper";

export default function NEETRepeaterSimulationClient() {
  const router = useRouter();
  const [simulation, setSimulation] = useState<PersonalizedDiagnosticSimulation | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedSignals = sessionStorage.getItem('neet-repeater-diagnostic-signals');
    const storedUserId = sessionStorage.getItem('neet-diagnostic-user-id');
    
    if (!storedSignals) {
      router.push("/diagnostic/neet-repeater");
      return;
    }

    // Check if we already have simulation data
    const storedSim = sessionStorage.getItem('neet-repeater-personalized-sim');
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
          const res = await fetch("/api/diagnostics/neet-repeater/personalized-simulation", {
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
              sessionStorage.setItem('neet-repeater-personalized-sim', JSON.stringify(data.simulation));
            } else {
              logger.error("Simulation API returned invalid data", { data });
              router.push("/diagnostic/neet-repeater/results");
            }
          } else {
            const errorData = await res.json().catch(() => ({}));
            logger.error("Failed to generate simulation", { 
              status: res.status, 
              error: errorData 
            });
            router.push("/diagnostic/neet-repeater/results");
          }
        } catch (err) {
          logger.error("Failed to load simulation", { error: err });
          router.push("/diagnostic/neet-repeater/results");
        } finally {
          setLoading(false);
        }
      };

      fetchSimulation();
    } else {
      router.push("/diagnostic/neet-repeater");
    }
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <SmartLoader 
          message="AI is crafting your comeback plan..."
          description="Analyzing your past attempts and current strengths to build a resilient path forward."
          theme="violet"
        />
      </div>
    );
  }

  if (error || !simulation) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
          <AlertCircle className="h-12 w-12 text-violet-600 mx-auto mb-4" />
          <p className="text-slate-800 mb-6">{error || "Simulation failed to load."}</p>
          <button
            onClick={() => router.push("/diagnostic/neet-repeater/results")}
            className="px-6 py-3 bg-violet-600 text-white rounded-xl hover:bg-violet-700 transition-all"
          >
            Return to Results
          </button>
        </div>
      </div>
    );
  }

  const slide = simulation.slides[currentSlide];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center justify-between w-full md:w-auto">
              <button
                onClick={() => router.push("/diagnostic/neet-repeater/results")}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-600 hover:text-violet-600 hover:bg-violet-50 transition-all"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Results</span>
              </button>
              <div className="flex items-center gap-2 md:hidden">
                <Sparkles className="h-5 w-5 text-violet-600" />
                <h1 className="text-lg font-bold text-slate-800">Simulation</h1>
              </div>
            </div>

            {/* Stepper */}
            <div className="w-full md:w-1/3">
              <ProgressStepper 
                currentStep={currentSlide}
                totalSteps={simulation.slides.length}
                theme="violet"
              />
            </div>

            <div className="hidden md:flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-violet-600" />
              <h1 className="text-lg font-bold text-slate-800">
                {simulation.personalizedTitle}
              </h1>
            </div>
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
            className="bg-white rounded-3xl shadow-lg overflow-hidden border border-slate-200"
          >
            {/* Slide Header */}
            <div className="bg-violet-600 p-8 text-white">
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
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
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
                : "bg-white text-slate-700 hover:shadow-md border border-slate-200"
            }`}
          >
            <ArrowLeft className="h-5 w-5" />
            Previous
          </button>

          <button
            onClick={() => setCurrentSlide(Math.min(simulation.slides.length - 1, currentSlide + 1))}
            disabled={currentSlide === simulation.slides.length - 1}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
              currentSlide === simulation.slides.length - 1
                ? "text-slate-300 cursor-not-allowed"
                : "bg-violet-600 text-white hover:bg-violet-700 hover:shadow-lg"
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


