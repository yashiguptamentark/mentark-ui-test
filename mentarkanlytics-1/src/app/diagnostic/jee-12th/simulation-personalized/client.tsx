"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Calendar,
  Sparkles,
  Zap,
  Target,
  Clock,
  CheckCircle2,
  AlertTriangle,
  PlayCircle,
  Loader2
} from "lucide-react";
import { FinalSignals } from "@/lib/types/signals";
import { PersonalizedDiagnosticSimulation } from "@/lib/utils/jee12thPersonalizedSimulation";
import { SmartLoader } from "@/components/ui/SmartLoader";
import { ProgressStepper } from "@/components/ui/ProgressStepper";
import { logger } from "@/lib/utils/logger";

export default function JEE12thPersonalizedSimulationClient() {
  const router = useRouter();
  const [simulation, setSimulation] = useState<PersonalizedDiagnosticSimulation | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    async function loadSimulation() {
      const storedSignals = sessionStorage.getItem('jee-12th-diagnostic-signals');
      const userId = sessionStorage.getItem('jee-diagnostic-user-id');
      
      if (!storedSignals) {
        router.push("/diagnostic/jee-12th");
        return;
      }

      // Check if we already have simulation data
      const storedSim = sessionStorage.getItem('jee-12th-personalized-sim');
      if (storedSim) {
        setSimulation(JSON.parse(storedSim));
        setLoading(false);
        return;
      }

      try {
        const signals = JSON.parse(storedSignals) as FinalSignals;
        
        // Fetch student name if available
        let studentName: string | null = null;
        if (userId) {
          const profileRes = await fetch(`/api/profile/get?user_id=${userId}`);
          if (profileRes.ok) {
            const profile = await profileRes.json();
            studentName = profile.full_name;
          }
        }

        const response = await fetch('/api/diagnostics/jee-12th/personalized-simulation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ signals, studentName })
        });

        if (response.ok) {
          const data = await response.json();
          if (data.success && data.simulation) {
            setSimulation(data.simulation);
            sessionStorage.setItem('jee-12th-personalized-sim', JSON.stringify(data.simulation));
          } else {
            logger.error("Simulation API returned invalid data", { data });
            router.push("/diagnostic/jee-12th/results");
          }
        } else {
          const errorData = await response.json().catch(() => ({}));
          logger.error("Failed to generate simulation", { 
            status: response.status, 
            error: errorData 
          });
          router.push("/diagnostic/jee-12th/results");
        }
      } catch (error) {
        logger.error("Failed to load simulation", { error });
        router.push("/diagnostic/jee-12th/results");
      } finally {
        setLoading(false);
      }
    }

    loadSimulation();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <SmartLoader 
          message="Designing Your JEE Strategy..."
          description="AI is simulating your remaining time to optimize for both Boards and JEE Rank."
          theme="blue"
        />
      </div>
    );
  }

  if (!simulation) return null;

  const slides = simulation.slides;
  const activeSlide = slides[currentSlide];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center justify-between w-full md:w-auto">
              <button
                onClick={() => router.push("/diagnostic/jee-12th/results")}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-all"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Results</span>
              </button>
              <div className="flex items-center gap-2 md:hidden">
                <Sparkles className="h-5 w-5 text-blue-600" />
                <h1 className="text-lg font-bold text-slate-800">Simulation</h1>
              </div>
            </div>

            {/* Stepper */}
            <div className="w-full md:w-1/3">
              <ProgressStepper 
                currentStep={currentSlide}
                totalSteps={simulation.slides.length}
                theme="blue"
              />
            </div>

            <div className="hidden md:flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <h1 className="text-lg font-bold text-slate-800">
                {simulation.personalizedTitle}
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl shadow-lg overflow-hidden border border-slate-200"
          >
            {/* Phase Header */}
            <div className="bg-blue-600 p-8 text-white text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-sm font-medium mb-4">
                <Calendar className="w-4 h-4" />
                {activeSlide.timeframe}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                {activeSlide.title}
              </h1>
              <p className="text-lg text-blue-100 flex items-center justify-center gap-2">
                <Target className="w-5 h-5" />
                Focus: {activeSlide.focusArea}
              </p>
            </div>

            <div className="p-8 grid md:grid-cols-2 gap-8">
              {/* Strategic Actions */}
              <div>
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-blue-600">
                  <Zap className="w-5 h-5" />
                  Your Strategic Actions
                </h3>
                <ul className="space-y-4">
                  {activeSlide.personalizedBullets.map((bullet, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-3 text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-100"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                      <span className="leading-relaxed">{bullet}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Key Insights */}
              <div className="space-y-6">
                <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-indigo-700">
                    <Sparkles className="w-5 h-5" />
                    Key Insights
                  </h3>
                  <div className="space-y-4">
                    {activeSlide.keyInsights.map((insight, i) => (
                      <div key={i} className="flex gap-3 text-sm text-indigo-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                        {insight}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Navigation Buttons */}
                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setCurrentSlide(prev => Math.max(0, prev - 1))}
                    disabled={currentSlide === 0}
                    className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-transparent transition-all flex items-center justify-center gap-2 font-medium"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    Previous
                  </button>
                  <button
                    onClick={() => {
                      if (currentSlide < slides.length - 1) {
                        setCurrentSlide(prev => prev + 1);
                      } else {
                        router.push('/diagnostic/jee-12th/results');
                      }
                    }}
                    className="flex-[2] py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
                  >
                    {currentSlide === slides.length - 1 ? "Finish Simulation" : "Next Phase"}
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}


