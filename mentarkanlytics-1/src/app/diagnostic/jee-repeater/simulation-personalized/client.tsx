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
import { PersonalizedDiagnosticSimulation } from "@/lib/utils/jeeRepeaterPersonalizedSimulation";
import SmartLoader from "@/components/ui/SmartLoader";
import ProgressStepper from "@/components/ui/ProgressStepper";
import { logger } from "@/lib/utils/logger";

export default function JEERepeaterPersonalizedSimulationClient() {
  const router = useRouter();
  const [simulation, setSimulation] = useState<PersonalizedDiagnosticSimulation | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    async function loadSimulation() {
      const storedSignals = sessionStorage.getItem('jee-repeater-diagnostic-signals');
      const userId = sessionStorage.getItem('jee-diagnostic-user-id');
      
      if (!storedSignals) {
        router.push("/diagnostic/jee-repeater");
        return;
      }

      // Check if we already have simulation data
      const storedSim = sessionStorage.getItem('jee-repeater-personalized-sim');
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

        const response = await fetch('/api/diagnostics/jee-repeater/personalized-simulation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ signals, studentName })
        });

        if (response.ok) {
          const data = await response.json();
          if (data.success && data.simulation) {
            setSimulation(data.simulation);
            sessionStorage.setItem('jee-repeater-personalized-sim', JSON.stringify(data.simulation));
          } else {
            logger.error("Simulation API returned invalid data", { data });
            router.push("/diagnostic/jee-repeater/results");
          }
        } else {
          const errorData = await response.json().catch(() => ({}));
          logger.error("Failed to generate simulation", { 
            status: response.status, 
            error: errorData 
          });
          router.push("/diagnostic/jee-repeater/results");
        }
      } catch (error) {
        logger.error("Failed to load simulation", { error });
        router.push("/diagnostic/jee-repeater/results");
      } finally {
        setLoading(false);
      }
    }

    loadSimulation();
  }, [router]);

  if (loading) {
    return (
      <SmartLoader
        message="Designing Your Comeback..."
        description="AI is simulating your drop year strategy to maximize your rank improvement potential."
        theme="violet"
      />
    );
  }

  if (!simulation) return null;

  const slides = simulation.slides;
  const activeSlide = slides[currentSlide];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <div className="sticky top-0 left-0 right-0 p-6 z-20 flex justify-between items-center bg-white/90 backdrop-blur-md border-b border-violet-100 shadow-sm">
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-600 hover:text-violet-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Exit Simulation</span>
        </button>
        <div className="flex gap-2">
          <ProgressStepper
            currentStep={currentSlide}
            totalSteps={slides.length}
            theme="violet"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 h-screen flex flex-col items-center justify-center max-w-5xl mx-auto px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            {/* Phase Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-100 border border-violet-200 text-violet-600 text-sm font-medium mb-4">
                <Calendar className="w-4 h-4" />
                {activeSlide.timeframe}
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-slate-800">
                {activeSlide.title}
              </h1>
              <p className="text-xl text-violet-600 flex items-center justify-center gap-2">
                <Target className="w-5 h-5" />
                Focus: {activeSlide.focusArea}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Strategic Actions */}
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-slate-100">
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-violet-600">
                  <Zap className="w-5 h-5" />
                  Strategic Priorities
                </h3>
                <ul className="space-y-4">
                  {activeSlide.personalizedBullets.map((bullet, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-3 text-slate-700"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2.5 shrink-0" />
                      <span className="leading-relaxed">{bullet}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Key Insights */}
              <div className="space-y-6">
                <div className="bg-violet-50 border border-violet-200 rounded-2xl p-6">
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-indigo-600">
                    <Sparkles className="w-5 h-5" />
                    Success Factors
                  </h3>
                  <div className="space-y-4">
                    {activeSlide.keyInsights.map((insight, i) => (
                      <div key={i} className="flex gap-3 text-sm text-indigo-700">
                        <CheckCircle2 className="w-4 h-4 text-indigo-400 mt-1 shrink-0" />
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
                    className="flex-1 py-4 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent transition-all flex items-center justify-center gap-2"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    Previous
                  </button>
                  <button
                    onClick={() => {
                      if (currentSlide < slides.length - 1) {
                        setCurrentSlide(prev => prev + 1);
                      } else {
                        router.push('/diagnostic/jee-repeater/results');
                      }
                    }}
                    className="flex-[2] py-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-violet-900/20"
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
